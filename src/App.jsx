import {cloudEnabled,currentUser,sync,signOutCloud} from './services/cloud'
import {branchScene} from './game/branches'
import {createShowcase,shortcuts,highlights} from './game/showcase'
import DayPicker from './components/DayPicker'
import {loadDaySave,saveDayProgress} from './services/progressService'
import {newJourney,extraLines,eventChoices,recordEvent} from './game/journey'
import Pocket from './components/Pocket'
import {play,local} from './game/play'
import { t } from './i18n';
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { SCENES } from './game/storyData';
import { SCENES_META } from './game/scenesMeta';
import {
  createInitialGameState,
  applyDelta,
  evaluateEnding,
} from './game/gameState';
import {
  loadPreferences,
  savePreferences,
  getLocalSession,
  logoutLocal,
  loadGuestSave,
  saveGuestProgress,
  loadAccountSave,
  saveAccountProgress,
} from './services/progressService';
import { audioEngine } from './services/audioEngine';

import OpeningScreen from './components/OpeningScreen';
import SceneViewport from './components/SceneViewport';
import GameHUD from './components/GameHUD';
import DialogueStage from './components/DialogueStage';
import TutorCompanion from './components/TutorCompanion';
import ChapterCard from './components/ChapterCard';
import AuthModal from './components/AuthModal';
import SettingsModal from './components/SettingsModal';
import DemoCompleteOverlay from './components/DemoCompleteOverlay';
import EndingScreen from './components/EndingScreen';

export default function App() {
  const [prefs, setPrefs] = useState(() => loadPreferences());
  const [user, setUser] = useState(() => cloudEnabled ? currentUser() : getLocalSession());
  const [screen, setScreen] = useState('opening'); // 'opening' | 'playing' | 'ending'
  const [gameState, setGameState] = useState(() => createInitialGameState('full'));
  const [transitioning, setTransitioning] = useState(false);

  const [authModal, setAuthModal] = useState(null); // null | 'login' | 'signup'
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [picker,setPicker]=useState(false)
  const [no3d,setNo3d]=useState(false)
  const spatial=!no3d && prefs.spatial!==false
  const [panel,setPanel] = useState(null);
  const [reaction,reactTo] = useState(null);
  useEffect(()=>{
    if(!reaction)return;
    const timer=setTimeout(()=>reactTo(null),1850);
    return ()=>clearTimeout(timer);
  },[reaction]);
  const lang = prefs.language || 'en';

  // Apply accessibility & language attributes on root
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dataset.lang = lang;
    root.dataset.contrast = prefs.highContrast ? 'high' : 'normal';
    root.dataset.reducedMotion = prefs.reducedMotion ? 'true' : 'false';
    root.style.setProperty('--font-scale', String(prefs.fontScale || 1));
    savePreferences(prefs);
    audioEngine.configure({
      musicVolume: prefs.musicVolume,
      sfxVolume: prefs.sfxVolume,
      musicMuted: prefs.musicMuted,
      sfxMuted: prefs.sfxMuted,
    });
  }, [prefs, lang]);

  const [cloudStatus,setCloudStatus]=useState('pending')
  useEffect(()=>{
    if(!cloudEnabled)return
    const update=e=>setCloudStatus(e.detail)
    const retry=()=>{if(user?.cloud)sync(user,screen==='opening')}
    window.addEventListener('fd-sync',update)
    window.addEventListener('online',retry)
    if(screen==='opening')retry()
    return ()=>{
      window.removeEventListener('fd-sync',update)
      window.removeEventListener('online',retry)
    }
  },[user,screen])

  // Strict guest vs account save separation
  const persistGame = useCallback(
    (nextState) => {
      if (nextState.showcase || nextState.mode === 'demo') return; // demo never overwrites real saves
      if(nextState.startDay){saveDayProgress(user,nextState);return}
      if (user) {
        saveAccountProgress(user, nextState);
      } else {
        saveGuestProgress(nextState);
      }
    },
    [user]
  );

  useEffect(()=>{
    if(screen==='playing' || screen==='ending')persistGame(gameState);
  },[gameState,screen,persistGame]);

  // Check if a resumable full-story save exists for the current scope
  const hasSavedGame = useMemo(() => {
    const saved = user ? loadAccountSave(user) : loadGuestSave();
    return Boolean(saved && saved.sceneId && SCENES[saved.sceneId] && !saved.endingId);
  }, [user, screen, cloudStatus]);

  const activeScene = branchScene(SCENES[gameState.sceneId] || SCENES.d1_bedroom,gameState);
  const daySceneIds = useMemo(
    () => Object.values(SCENES).filter((scene) => scene.day === gameState.day).map((scene) => scene.id),
    [gameState.day]
  );
  const dayProgress = daySceneIds.length
    ? Math.min(100, ((daySceneIds.indexOf(gameState.sceneId) + 1) / daySceneIds.length) * 100)
    : 100;
  const timeKey =
    activeScene.env === 'veranda' ? 'hud.dusk'
      : ['shop', 'courtyard', 'classroom', 'washroom', 'lane'].includes(activeScene.env)
        ? 'hud.afternoon'
        : 'hud.morning';

  // Filter conditional dialogue lines based on accumulated flags
  const visibleLines = useMemo(() => {
    return [...extraLines(gameState),...(gameState.showcase?highlights(activeScene):activeScene.lines)].filter((line) =>
      line.condition ? line.condition(gameState.flags) : true
    );
  }, [activeScene, gameState]);

  const currentLine = visibleLines[gameState.lineIndex] || visibleLines[visibleLines.length - 1] || null;
  // Unmarked lines keep the last destination, including after a save is restored.
  const yuktaX = visibleLines.slice(0,gameState.lineIndex+1)
    .reduce((x,line)=>line.yuktaX ?? x,activeScene.yukta.x);
  const isAtChoices = !!currentLine?.activity || !!currentLine?.event || visibleLines.length === 0 || gameState.lineIndex >= visibleLines.length - 1;
  const choices = currentLine?.activity ? [
    {id:'play',textKey:currentLine.activity,activity:true},
    {id:'skip',textKey:'hud.continue',activity:true}
  ] : currentLine?.event ? eventChoices(currentLine.event,gameState) : activeScene.choices;

  // Sync background music mood with screen & scene
  useEffect(() => {
    if (screen === 'opening') audioEngine.setMood('title');
    else if (screen === 'ending') audioEngine.setMood('ending');
    else {
      const meta = SCENES_META[activeScene.env];
      audioEngine.setMood(meta?.mood || 'morning');
    }
  }, [screen, activeScene.env]);

  useEffect(() => () => audioEngine.stopAll(), []);
  const updatePrefs = patch => setPrefs(prev => ({ ...prev, ...patch }));

  const mutedAll = prefs.musicMuted && prefs.sfxMuted;
  const toggleMuteAll = () => {
    audioEngine.start();
    const nextMute = !mutedAll;

    setPrefs((prev) => ({
      ...prev,
      musicMuted: nextMute,
      sfxMuted: nextMute,
    }));
  };

  const transitionScene = (updater, sfx = 'transition') => {

    if (sfx === 'bell') audioEngine.playBell();
    else if (sfx === 'coin') audioEngine.playCoin();
    else audioEngine.playTransition();

    reactTo(null);
    setTransitioning(true);
    setTimeout(() => {
      setGameState((prev) => {
        const next = updater(prev);

        return next;
      });
      setTimeout(() => setTransitioning(false), 180);
    }, 280);
  };

  /* Opening Screen Actions */
  const startShowcase=()=>{
    audioEngine.start()
    audioEngine.playBell()
    setGameState(createShowcase())
    setScreen('playing')
  }

  const startDemo = () => {
    audioEngine.start();
    audioEngine.playClick();

    setGameState(createInitialGameState('demo'));
    setScreen('playing');
  };

  const startFullStory = () => {
    audioEngine.start();
    audioEngine.playClick();

    const previous = user ? loadAccountSave(user) : loadGuestSave();
    const fresh = {...createInitialGameState('full'),storyVersion:2,...newJourney(previous?.route)};
    setGameState(fresh);

    setScreen('playing');
  };

  const jumpDay=(day,resume)=>{
    if(!user||![1,2,3,4].includes(day))return
    const sceneId=['','d1_bedroom','d2_classroom','d3_classroom','d4_courtyard'][day]
    const saved=loadDaySave(user,day)
    const fresh={...createInitialGameState(),storyVersion:2,...newJourney(saved?.route),startDay:day,day,sceneId,
      tutorTipKey:SCENES[sceneId].tutorTip||null}
    const valid=resume && saved?.startDay===day && !saved.endingId && SCENES[saved.sceneId]
    audioEngine.start()
    audioEngine.playClick()
    setPicker(false)
    setGameState(valid?{...saved,activeHotspotLine:null,lastDelta:null}:fresh)
    setScreen('playing')
  }

  const continueSavedStory = () => {
    audioEngine.start();
    audioEngine.playClick();

    const saved = user ? loadAccountSave(user) : loadGuestSave();
    if (saved && saved.sceneId && SCENES[saved.sceneId]) {
      setGameState({
        ...createInitialGameState('full'),
        ...saved,
        chapterCardShown: false,
        activeHotspotLine: null,
        lastDelta: null,
      });
      setScreen('playing');
    } else {
      startFullStory();
    }
  };

  const goHome = () => {

    audioEngine.playClick();
    reactTo(null); setPanel(null); setScreen('opening');
  };

  /* Gameplay Handlers */
  const handleInspectHotspot = (hs) => {
    audioEngine.start();

    if(hs.speaker)reactTo({expression:"warm"})
    else if(!gameState.inspectedHotspots.includes(hs.id)){
      reactTo({expression:'thoughtful',text:hs.id==='d1_desk'?'✎ '+local(lang)('note'):local(lang)('found')+' · '+t(lang,hs.labelKey)});
    }
    if (hs.sfx === 'coin') audioEngine.playCoin();
    else if (hs.sfx === 'bell') audioEngine.playBell();
    else audioEngine.playInspect();

    setGameState((prev) => {
      const inspected = prev.inspectedHotspots.includes(hs.id)
        ? prev.inspectedHotspots
        : [...prev.inspectedHotspots, hs.id];
      const next = { ...prev, inspectedHotspots: inspected, activeHotspotLine: hs };

      return next;
    });
  };

  const handleDismissHotspot = () => {
    audioEngine.playClick();

    setGameState((prev) => ({ ...prev, activeHotspotLine: null }));
  };

  const handleContinueLine = () => {
    audioEngine.start();
    audioEngine.playClick();

    setGameState((prev) => ({
      ...prev,
      lineIndex: Math.min(prev.lineIndex + 1, Math.max(0, visibleLines.length - 1)),
    }));
  };

  const handleSelectChoice = (choice) => {
    audioEngine.start();
    if (transitioning || gameState.resources.money < (choice.requireMoney||0)) return;
    if (choice.sfx === 'coin') audioEngine.playCoin();
    else if (choice.sfx === 'bell') audioEngine.playBell();
    else audioEngine.playChoice();

    if(choice.activity){
      if(choice.id==='play')setPanel('rest');
      else handleContinueLine();
      return;
    }
    if(choice.event){
      setGameState(prev=>recordEvent(prev,choice));
      return;
    }

    if (choice.triggerDemoComplete) {

      setGameState((prev) => ({ ...prev, demoComplete: true }));
      return;
    }

    if (choice.triggerEnding) {

      setGameState((prev) => {
        const previousResources = prev.resources;
        const updatedRes = applyDelta(prev.resources, choice.delta);
        const updatedFlags = { ...prev.flags, ...(choice.setFlags || {}) };
        const endingId = prev.flags.needsRevision && !prev.flags.caughtUp ? 'empty_desk' :
          evaluateEnding({ ...prev, resources: updatedRes, flags: updatedFlags });
        const finished = {
          ...prev,
          resources: updatedRes,
          flags: updatedFlags,
          endingId,
          lastDelta: choice.delta && Object.values(choice.delta).some((v) => v !== 0)
            ? { deltas: choice.delta, previous: previousResources, next: updatedRes, explanationKey: choice.subKey }
            : null,
          deltaNonce: prev.deltaNonce + 1,
        };

        return finished;
      });
      setScreen('ending');
      return;
    }

    transitionScene((prev) => {
      const previousResources = prev.resources;
      const nextRes = applyDelta(prev.resources, choice.delta);
      const nextFlags = { ...prev.flags, ...(choice.setFlags || {}) };
      const nextSceneId = (prev.showcase && shortcuts[prev.sceneId]) || choice.nextScene || prev.sceneId;
      const nextDay = choice.nextDay ?? SCENES[nextSceneId]?.day ?? prev.day;
      const showCard = nextDay !== prev.day;
      const hasDelta = choice.delta && Object.values(choice.delta).some((v) => v !== 0);

      return {
        ...prev,
        day: nextDay,
        energy: showCard ? Math.min(100,prev.energy+24) : Math.max(0,prev.energy-9),
        sceneId: nextSceneId,
        lineIndex: 0,
        resources: nextRes,
        flags: nextFlags,
        choiceHistory: [...prev.choiceHistory, { sceneId: prev.sceneId, choiceId: choice.id, textKey:choice.textKey, beforeMoney:prev.resources.money, afterMoney:nextRes.money }],
        activeHotspotLine: null,
        tutorTipKey: SCENES[nextSceneId]?.tutorTip || null,
        chapterCardShown: showCard,
        lastDelta: hasDelta
          ? { deltas: choice.delta, previous: previousResources, next: nextRes, explanationKey: choice.subKey }
          : null,
        deltaNonce: hasDelta ? prev.deltaNonce + 1 : prev.deltaNonce,
      };
    }, choice.sfx);
  };

  const handleAuthSuccess = (signedUser) => {
    setUser(signedUser);
    setAuthModal(null);
    // If transitioning out of demo completion into a profile, start clean full story
    if (gameState.demoComplete) {
      setScreen("opening");
    }
  };

  const handleLogout = async () => {
    if(user?.cloud)await signOutCloud();else logoutLocal();
    setUser(null);
    goHome();
  };

  return (
    <div className="app-root">
      <div className="paper-grain-overlay" aria-hidden="true" />

      {screen === 'opening' && (
        <OpeningScreen
          lang={lang}
          onChangeLang={(code) => updatePrefs({ language: code })}
          cloudStatus={cloudStatus}
          user={user}
          hasSavedGame={hasSavedGame}
          mutedAll={mutedAll}
          onToggleMute={toggleMuteAll}
          onPickDay={()=>setPicker(true)}
          onShowcase={startShowcase}
          onPlayDemo={startDemo}
          onPlayFull={startFullStory}
          onContinueSaved={continueSavedStory}
          onOpenAuth={(tab) => setAuthModal(tab)}
          onLogout={handleLogout}
          onOpenSettings={() => {setSettingsOpen(true)}}
        />
      )}

      {screen === 'playing' && (
        <main className="game-shell" inert={transitioning || settingsOpen || authModal ? "" : undefined}>
          <SceneViewport
            key={activeScene.id}
            spatial={spatial} onFailure={()=>setNo3d(true)}
            playable={!panel && !settingsOpen && !authModal && !gameState.chapterCardShown && !gameState.demoComplete && !transitioning}
            flags={gameState.flags}
            inspection={gameState.activeHotspotLine}
            targetX={yuktaX}
            reaction={reaction?.expression}
            leaving={transitioning}
            scene={activeScene}
            activeLine={gameState.activeHotspotLine || currentLine}
            inspectedIds={gameState.inspectedHotspots}
            lang={lang}
            onInspect={handleInspectHotspot}
          />

          <GameHUD spatial={spatial} unavailable={no3d} onDimension={()=>updatePrefs({spatial:!spatial})}
            day={gameState.day}
            mode={gameState.mode}
            locationKey={activeScene.locationKey}
            timeKey={timeKey}
            dayProgress={dayProgress}
            resources={gameState.resources}
            lastDelta={gameState.lastDelta}
            deltaNonce={gameState.deltaNonce}
            lang={lang}
            mutedAll={mutedAll}
            onToggleMute={toggleMuteAll}
            onOpenSettings={() => {setSettingsOpen(true)}}
            onOpenTutor={() => setPanel("guide")}
            onGoHome={goHome}
          />

          {!gameState.chapterCardShown && !gameState.demoComplete && (
            <>
              <Pocket key={activeScene.id} lang={lang} state={gameState} scene={activeScene} activity={currentLine?.activity}
                profile={user?.email || "guest"} panel={panel} choices={isAtChoices} inspect={handleInspectHotspot}
                open={setPanel}
                dispatch={action=>{
                  setGameState(prev=>play(prev,action));
                  if(action.action==='use')reactTo({expression:'smiling'});
                }}/>
              {reaction?.text&&<div className="discovery" role="status">{reaction.text}</div>}
              <TutorCompanion
                onGuide={() => setPanel("guide")}
                tipKey={gameState.tutorTipKey}
                lang={lang}
                visible={prefs.tutorVisible && (currentLine?.speaker !== 'meera' || Boolean(gameState.activeHotspotLine))}
              />

              <DialogueStage
                activeLine={currentLine}
                hotspotLine={gameState.activeHotspotLine}
                choices={choices || []}
                showChoices={isAtChoices}
                scene={activeScene}
                resources={gameState.resources}
                lang={lang}
                onContinue={handleContinueLine}
                onSelectChoice={handleSelectChoice}
                onDismissHotspot={handleDismissHotspot}
              />
            </>
          )}

          {gameState.chapterCardShown && (
            <ChapterCard
              day={gameState.day}
              lang={lang}
              onEnter={() => {
                audioEngine.start();
                audioEngine.playBell();
                setGameState((prev) => ({ ...prev, chapterCardShown: false }));
              }}
            />
          )}

          {gameState.demoComplete && (
            <DemoCompleteOverlay
              lang={lang}
              resources={gameState.resources}
              onPlayFull={startFullStory}
              onCreateAccount={() => setAuthModal('signup')}
              onGoHome={goHome}
            />
          )}

          <div
            className={`scene-transition-veil ${transitioning ? 'active' : ''}`}
            aria-hidden="true"
          />
        </main>
      )}

      {screen === 'ending' && (
        <EndingScreen
          state={gameState}
          spatial={spatial} onFailure={()=>setNo3d(true)}
          score={gameState.score}
          endingId={gameState.endingId}
          resources={gameState.resources}
          lang={lang}
          onReplay={gameState.showcase?startShowcase:startFullStory}
          onGoHome={goHome}
        />
      )}

      {picker&&user&&<DayPicker lang={lang} user={user} onClose={()=>setPicker(false)} onJump={jumpDay}/>}
      {authModal && (
        <AuthModal
          initialTab={authModal}
          lang={lang}
          onClose={() => setAuthModal(null)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {settingsOpen && (
        <SettingsModal
          prefs={prefs}
          onUpdate={updatePrefs}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </div>
  );
}
