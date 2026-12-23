import { useState } from 'react';
import Section from '../components/ui/Section.jsx';
import { profile } from '../data/profile.js';
import { sendContactMessage } from '../services/email.js';

function ContactIcon({ type }) {
  const shapes = {
    email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>,
    x: <><path d="M4 3h4l12 18h-4L4 3Z" /><path d="m20 3-7 8M4 21l7-8" /></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" /></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 10v7M7 7v.1M11 17v-7M11 13c0-4 6-4 6 0v4" /></>,
    discord: <><path d="M7 5h10l4 13-5 2-1-2H9l-1 2-5-2Z" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><path d="M8 16c2 1 6 1 8 0" /></>,
    github: <><circle cx="12" cy="12" r="9" /><circle cx="9" cy="7" r="1.5" /><circle cx="15" cy="10" r="1.5" /><circle cx="9" cy="17" r="1.5" /><path d="M9 8.5v7m0-2.5c4 0 6-1 6-1.5" /></>,
  };
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{shapes[type]}</svg>;
}

const discordUsername = 'tahanzinhopvp';

function DiscordContact() {
  const [copyStatus, setCopyStatus] = useState('');
  const english = document.documentElement.lang === 'en';

  async function copyUsername(event) {
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(discordUsername);
      setCopyStatus(english ? 'Username copied!' : 'Usuário copiado!');
    } catch {
      setCopyStatus(english
        ? 'Could not copy automatically. Select and copy the username above.'
        : 'Não foi possível copiar automaticamente. Selecione e copie o usuário acima.');
    }
  }

  return <li>
    <a href="https://discord.com/channels/@me" target="_blank" rel="noopener noreferrer">
      <ContactIcon type="discord" />
      <span><small>Discord</small>{english ? 'Open Discord' : 'Abrir Discord'}</span>
      <span aria-hidden="true">↗</span>
    </a>
    <div style={{ padding: '0.25rem 0.75rem 1rem' }}>
      <p style={{ margin: '0 0 0.6rem', overflowWrap: 'anywhere' }}>
        <strong translate="no" style={{ userSelect: 'all' }}>{discordUsername}</strong>
      </p>
      <button className="button" type="button" onClick={copyUsername} style={{ minHeight: 44, maxWidth: '100%' }}>
        {english ? 'Copy username' : 'Copiar usuário'}
      </button>
      <p style={{ margin: '0.6rem 0 0', fontSize: '0.875rem', lineHeight: 1.5 }}>
        {english
          ? 'In Discord, go to Friends → Add Friend and paste this username. Once accepted, you can send me a message.'
          : 'No Discord, vá em Amigos → Adicionar amigo e cole este usuário. Após eu aceitar, você poderá me enviar uma mensagem.'}
      </p>
      <p role="status" aria-live="polite" style={{ margin: '0.4rem 0 0', fontSize: '0.875rem' }}>{copyStatus}</p>
    </div>
  </li>;
}

export default function Contact({ editing = false, onExit }) {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');
  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(['name', 'email', 'message', 'website'].map((key) => [key, String(data.get(key) || '').trim()]));
    if (!values.name || !values.email || !values.message) {
      setStatus('Preencha todos os campos, sem usar apenas espaços.');
      return;
    }
    setSending(true);
    setStatus('Enviando mensagem…');
    try {
      await sendContactMessage(editing ? { ...values, message: '[Edição de vídeo]\n\n' + values.message } : values);
      setStatus('Mensagem enviada com sucesso!');
      form.reset();
    } catch {
      setStatus('Não foi possível confirmar o envio. Tente novamente mais tarde ou use o e-mail direto.');
    } finally {
      setSending(false);
    }
  }
  return (
    <Section id={editing ? 'edicao-contato' : 'contato'} title="Contato" number="04" caption={editing ? 'Vamos criar seu próximo vídeo' : 'Abra um novo diálogo'}>
      <div className="contact-layout">
        <div className="contact-copy">
          <h3>Vamos conversar?</h3>
          <p>{editing ? 'Me conte sobre seu canal, o estilo que você procura e o formato do vídeo. Vamos pensar juntos em uma edição que combine com você.' : 'Tem uma oportunidade, uma ideia ou quer trocar experiências sobre desenvolvimento? Entre em contato.'}</p>
          <ul className="contact-links" onClick={onExit}>
            <li><a href={'mailto:' + profile.email}><ContactIcon type="email" /><span><small>E-mail</small>{profile.email}</span><span aria-hidden="true">↗</span></a></li>
            <DiscordContact />
            {editing && <>
              <li><a href={profile.x} target="_blank" rel="noopener noreferrer"><ContactIcon type="x" /><span><small>X</small>@sab_editar</span><span aria-hidden="true">↗</span></a></li>
              <li><a href={profile.instagram} target="_blank" rel="noopener noreferrer"><ContactIcon type="instagram" /><span><small>Instagram</small>@sab_editar</span><span aria-hidden="true">↗</span></a></li>
            </>}
            {!editing && <>
              <li><a href={profile.linkedin}><ContactIcon type="linkedin" /><span>LinkedIn</span><span aria-hidden="true">↗</span></a></li>
              <li><a href={profile.github}><ContactIcon type="github" /><span>GitHub</span><span aria-hidden="true">↗</span></a></li>
            </>}
          </ul>
          <p className="contact-note"><span aria-hidden="true">✦</span> {editing ? 'Edição com atenção à sua identidade e ao seu público.' : 'Aberto a aprender, colaborar e construir.'}</p>
        </div>
        <div className="contact-form-panel">
          <div className="panel-title"><h3>Envie uma mensagem</h3><span aria-hidden="true">✉</span></div>
          <form onSubmit={handleSubmit} aria-busy={sending}>
            <label htmlFor="contact-name">Nome</label>
            <input id="contact-name" name="name" autoComplete="name" placeholder="Como posso chamar você?" required maxLength={100} disabled={sending} />
            <label htmlFor="contact-email">E-mail</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="voce@exemplo.com" required maxLength={254} disabled={sending} />
            <label htmlFor="contact-message">Mensagem</label>
            <textarea id="contact-message" name="message" rows={5} placeholder={editing ? 'Conte sobre seu canal, formato, referências e prazo…' : 'Conte um pouco sobre sua ideia…'} required maxLength={editing ? 5000 - '[Edição de vídeo]\n\n'.length : 5000} disabled={sending} />
            <input className="contact-honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button className="button" type="submit" disabled={sending}>{sending ? 'Enviando…' : 'Enviar mensagem'}<span aria-hidden="true">↗</span></button>
            <p className="form-status" role="status" aria-live="polite">{status}</p>
          </form>
        </div>
      </div>
    </Section>
  );
}
