import {authenticate,cloudEnabled} from '../services/cloud'
import React, { useState } from 'react';
import { X, Info } from 'lucide-react';
import { loginLocal, signUpLocal } from '../services/progressService';
import { t } from '../i18n';


export default function AuthModal({ initialTab = 'login', lang, onClose, onAuthSuccess }) {
  const [tab, setTab] = useState(initialTab);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const [busy,setBusy]=useState(false)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if(busy)return
    if(cloudEnabled){
      setBusy(true)
      try{
        const result=await authenticate(tab,{name,email,password})
        if(result.confirm){setError(t(lang,'checkEmail'));setPassword('');setTab('login')}
        else onAuthSuccess(result.user)
      }catch(e){setError(e.message)}
      finally{setBusy(false)}
      return
    }
    const result =
      tab === 'signup'
        ? signUpLocal({ name, email, password })
        : loginLocal({ email, password });

    if (result.error) {
      setError(result.error);
      return;
    }
    onAuthSuccess(result.user);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
      <div className="modal-card">
        <button type="button" className="modal-close" disabled={busy} onClick={onClose} aria-label="Close">
          <X size={17} />
        </button>

        <h2 id="auth-modal-title" className="modal-title">
          {tab === 'login' ? t(lang, 'auth.title_login') : t(lang, 'auth.title_signup')}
        </h2>
        <p className="modal-subtitle">{t(lang, cloudEnabled?'cloudNote':'auth.subtitle')}</p>

        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            role="tab" disabled={busy}
            aria-selected={tab === 'login'}
            className={`auth-tab ${tab === 'login' ? 'active' : ''}`}
            onClick={() => { setTab('login'); setError(''); }}
          >
            {t(lang, 'auth.tab_login')}
          </button>
          <button
            type="button"
            role="tab" disabled={busy}
            aria-selected={tab === 'signup'}
            className={`auth-tab ${tab === 'signup' ? 'active' : ''}`}
            onClick={() => { setTab('signup'); setError(''); }}
          >
            {t(lang, 'auth.tab_signup')}
          </button>
        </div>

        <form className="form-stack" onSubmit={handleSubmit}>
          {tab === 'signup' && (
            <label className="form-field">
              <span className="form-label">{t(lang, 'auth.name')}</span>
              <input
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                required
              />
            </label>
          )}

          <label className="form-field">
            <span className="form-label">{t(lang, 'auth.email')}</span>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <label className="form-field">
            <span className="form-label">{t(lang, 'auth.password')}</span>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
              required
            />
          </label>

          {error && <div className="form-alert error" role="alert">{error}</div>}

          <div className="form-alert info">
            <Info size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            {t(lang, cloudEnabled?'cloudInfo':'auth.local_info')}
          </div>

          <button type="submit" disabled={busy} className="btn-story-primary" style={{ justifyContent: 'center', marginTop: 4 }}>
            {busy?'…':tab === 'login' ? t(lang, 'auth.submit_login') : t(lang, 'auth.submit_signup')}
          </button>
        </form>
      </div>
    </div>
  );
}
