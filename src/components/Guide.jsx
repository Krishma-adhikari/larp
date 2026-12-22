import {t} from '../i18n'
import React,{useState,useEffect} from 'react'
import {Backpack,Store,Flower2,Compass,Pause,Play,ArrowRight,Wallet} from 'lucide-react'
import {local} from '../game/play'

export const tools=[['bag',Backpack],['shop',Store],['rest',Flower2],['explore',Compass]]
const steps=[...tools,['money',Wallet]]
const budget={
 en:['How money grows','You start with ₹40. Talk to Maa on Day 1 for ₹10 more. On Day 3, tell Dadi and Maa how tight the budget is for another ₹15. Mini-games earn stars only.'],
 hi:['पैसे कैसे बढ़ें','शुरुआत में ₹40 हैं। पहले दिन माँ से बात करने पर ₹10 मिलते हैं। तीसरे दिन दादी और माँ को पैसों की तंगी बताएँ तो ₹15 और मिलते हैं। खेलों से सिर्फ़ सितारे मिलते हैं।'],
 ne:['पैसा कसरी बढ्छ','सुरुमा ₹40 छ। पहिलो दिन आमासँग कुरा गर्दा ₹10 थपिन्छ। तेस्रो दिन हजुरआमा र आमालाई पैसा अपुग भएको बताउँदा थप ₹15 पाइन्छ। खेलबाट तारा मात्र पाइन्छ।']
}
const instructions={
 en:[
  'Open your bag to see what you have. Choose a snack to enjoy it and gain energy.',
  'Check prices before you buy. You start with ₹40, and school supplies come from the same budget.',
  'Take a quiet break or play a game for stars. Your score stays separate from your money.',
  'Pick an object or tap a glowing eye in the scene. A check mark means you’ve already looked.',
  'Skip','Next','Play','Pause','Resume','How to play'
 ],
 hi:[
  'अपने बैग में रखी चीज़ें देखें। नाश्ता चुनकर खाएँ और ऊर्जा पाएँ।',
  'खरीदने से पहले दाम देखें। शुरुआत में ₹40 हैं। स्कूल की चीज़ें भी इसी पैसे से लेनी हैं।',
  'आराम करें या खेलकर सितारे कमाएँ। खेल के अंक और पैसे अलग हैं।',
  'कोई चीज़ चुनें या दृश्य में चमकती आँख दबाएँ। सही का निशान बताता है कि आप इसे देख चुके हैं।',
  'छोड़ें','आगे','खेलें','रोकें','जारी रखें','कैसे खेलें'
 ],
 ne:[
  'झोलामा के छ हेर्नुहोस्। खाजा छान्नुहोस् र खाएर ऊर्जा बढाउनुहोस्।',
  'किन्नुअघि भाउ हेर्नुहोस्। सुरुमा ₹40 छ। स्कुलका सामान पनि यही पैसाले किन्नुपर्छ।',
  'आराम गर्नुहोस् वा खेल खेलेर तारा कमाउनुहोस्। खेलको अङ्क र पैसा छुट्टाछुट्टै हुन्।',
  'कुनै वस्तु छान्नुहोस् वा दृश्यमा चम्किरहेको आँखामा थिच्नुहोस्। ठीक चिन्हले हेरिसकेको जनाउँछ।',
  'छोड्नुहोस्','अर्को','खेल्नुहोस्','रोक्नुहोस्','जारी राख्नुहोस्','कसरी खेल्ने'
 ]
}
export const guideTitle=lang=>instructions[lang][9]

export default function Guide({lang,finish}){
 const [step,set]=useState(0)
 const [paused,pause]=useState(false)
 const copy=instructions[lang],l=local(lang)
 const last=step===steps.length-1
 const [id,Icon]=steps[step]
 const label=key=>key==='money'?budget[lang][0]:l(key)
 useEffect(()=>{
   if(paused||last)return
   const timer=setTimeout(()=>set(step+1),6200)
   return ()=>clearTimeout(timer)
 },[step,paused,last])
 return <>
  <div className="guide-grid">
   <div className="guide-list">
    {steps.map(([key,Symbol],i)=><button key={key} aria-pressed={i===step} onClick={()=>set(i)}>
     <Symbol size={17}/>{label(key)}
    </button>)}
   </div>
   <section key={step} aria-live="polite">
    <Icon size={32}/><h3>{label(id)}</h3>
    <p>{id==='money'?budget[lang][1]:id==='explore'?t(lang,'walkHelp'):copy[step]}</p>
    <small>{step+1} / {steps.length}</small>
    {!last&&<div className="guide-clock" style={{animationPlayState:paused?'paused':'running'}}/>}
   </section>
  </div>
  <footer>
   <button onClick={finish}>{copy[4]}</button>
   {!last&&<button aria-label={copy[paused?8:7]} onClick={()=>pause(!paused)}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>}
   <button className="honey" onClick={()=>last?finish():set(step+1)}>{copy[last?6:5]} <ArrowRight size={14}/></button>
  </footer>
 </>
}
