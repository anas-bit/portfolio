import { useState } from 'react'
import { ArrowUpRight, Copy, Check } from 'lucide-react'
import { Reveal, Title } from '../components/Motion'

export default function Contact() {
  const [status, setStatus] = useState('')
  async function copyEmail() {
    try { await navigator.clipboard.writeText('anas.abid800@gmail.com'); setStatus('Email copied.') }
    catch { setStatus('Please select and copy the email address above.') }
  }
  return <section className="wrap page-section contact-page"><span className="eyebrow">Start a conversation</span><Title>Something good|starts with hello.</Title><Reveal className="contact-content"><p>Have a project, a technical challenge, or a role in mind?<br />Tell me what you’re working on.</p><a className="contact-email" href="mailto:anas.abid800@gmail.com">anas.abid800@gmail.com<ArrowUpRight /></a><button className="text-link copy-button" onClick={copyEmail}>{status === 'Email copied.' ? <Check size={16} /> : <Copy size={16} />}Copy email address</button><p className="copy-status" role="status">{status}</p><div className="contact-links"><div><span className="eyebrow">Elsewhere</span><a href="https://github.com/anas-bit" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={18} /></a><a href="https://www.linkedin.com/in/anasabid-tm" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={18} /></a></div><div><span className="eyebrow">Based in</span><p>Pakistan<br />Working across time zones.</p></div></div></Reveal></section>
}
