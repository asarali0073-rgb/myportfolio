'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

const types = ['AI assistant', 'Document Q&A', 'Web application', 'Machine learning', 'Data analysis', 'Other'];

export default function TalkForm({ number }: { number: string }) {
  const [name, setName] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const toggle = (type: string) => setSelected(items =>
    items.includes(type) ? items.filter(x => x !== type) : [...items, type]
  );

  const text = [
    name.trim() ? 'Hi Usman, I’m ' + name.trim() + '.' : 'Hi Usman!',
    selected.length ? 'Project type: ' + selected.join(', ') + '.' : '',
    message.trim()
  ].filter(Boolean).join('\n');

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Select the preview text to copy it manually.');
    }
  }

  return (
    <section className="talk-form" id="message" aria-label="Project enquiry" onChange={() => setCopyStatus('')}>
      <label className="field">
        Your name
        <input autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" maxLength={60} />
      </label>
      <fieldset>
        <legend>What do you need?</legend>
        <div className="filters">
          {types.map(t => (
            <button type="button" key={t} aria-pressed={selected.includes(t)}
              onClick={() => { toggle(t); setCopyStatus(''); }}>{t}</button>
          ))}
        </div>
      </fieldset>
      <label className="field">
        Project details
        <textarea value={message} onChange={e => setMessage(e.target.value)}
          placeholder="What would you like to build? Any deadlines?" rows={4} maxLength={600} />
      </label>
      <div className="wa-preview">
        <div><strong>Message preview</strong>
          <button type="button" onClick={copy} aria-label="Copy message">
            {copyStatus === 'Copied' ? <Check size={15} /> : <Copy size={15} />}
            {copyStatus === 'Copied' ? 'Copied' : 'Copy'}
          </button>
        </div>
        <p>{text}</p>
        <span role="status" className={copyStatus === 'Copied' ? 'sr-only' : undefined}>{copyStatus}</span>
      </div>
      <div>
        <a className="button primary" href={'https://wa.me/' + number + '?text=' + encodeURIComponent(text)}
          target="_blank" rel="noreferrer">Continue to WhatsApp <ArrowUpRight size={17} /></a>
        <small>You can edit your message in WhatsApp before sending it.</small>
      </div>
    </section>
  );
}
