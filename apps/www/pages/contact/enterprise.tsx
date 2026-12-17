import { NextSeo } from 'next-seo'
import Image from 'next/image'
import Link from 'next/link'
import { FormEvent, useState } from 'react'

const input = 'w-full h-11 rounded-md border border-[#444] bg-[#242424] px-3 text-sm text-white outline-none focus:border-[#3ecf8e]'
const label = 'mb-2 block text-sm text-[#e5e5e5]'

export default function EnterpriseContact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (data.get('website')) return
    setStatus('sending')
    const value = (key: string) => String(data.get(key) || '').trim()
    const message = [
      `Company: ${value('company')}`,
      `Company size: ${value('companySize') || 'Not specified'}`,
      `Phone: ${value('phone') || 'Not specified'}`,
      `Country / timezone: ${value('country') || 'Not specified'}`,
      `How they heard about Openstead: ${value('source') || 'Not specified'}`,
      '',
      value('details') || 'Enterprise plan inquiry',
    ].join('\n')
    try {
      const response = await fetch('/api-v2/submit-form-contact-sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: value('firstName'),
          secondName: value('lastName'),
          companyEmail: value('email'),
          message,
          privacyConsent: data.get('privacyConsent') === 'on',
          honeypot: value('website'),
        }),
      })
      setStatus(response.ok ? 'sent' : 'error')
      if (response.ok) form.reset()
    } catch {
      setStatus('error')
    }
  }

  return <>
    <NextSeo title="Contact Enterprise Sales | Openstead" description="Talk to Openstead about your enterprise requirements." />
    <main className="min-h-screen bg-[#1c1c1c] px-4 pb-20 pt-14 text-[#ededed]">
      <div className="mx-auto max-w-[610px]">
        <Link href="/" className="mb-24 flex justify-center" aria-label="Openstead home">
          <Image src="/brand-assets/openstead-wordmark-white.png" width={175} height={40} alt="Openstead" priority className="h-auto w-[175px] object-contain" />
        </Link>
        <h1 className="mb-4 text-[34px] font-semibold tracking-tight">Contact Enterprise Sales</h1>
        <p className="mb-12 text-base leading-7 text-[#b5b5b5]">This form is for enterprise plan enquiries. For product or account support, please <Link href="/support" className="text-[#3ecf8e] underline underline-offset-2">contact support</Link>.</p>
        {status === 'sent' ? <p role="status" className="rounded-md border border-[#3ecf8e] p-5">Thank you. Our team will be in touch soon.</p> :
          <form onSubmit={submit} className="space-y-6">
            <div><label htmlFor="company" className={label}>Company Name <span className="text-[#3ecf8e]">*</span></label><input className={input} id="company" name="company" required maxLength={150} /></div>
            <div><label htmlFor="firstName" className={label}>Your First Name <span className="text-[#3ecf8e]">*</span></label><input className={input} id="firstName" name="firstName" required maxLength={100} /></div>
            <div><label htmlFor="lastName" className={label}>Your Last Name <span className="text-[#3ecf8e]">*</span></label><input className={input} id="lastName" name="lastName" required maxLength={100} /></div>
            <div><label htmlFor="email" className={label}>Your Business Email <span className="text-[#3ecf8e]">*</span></label><input className={input} id="email" name="email" type="email" required maxLength={254} /></div>
            <div><label htmlFor="companySize" className={label}>Company Size</label><select className={input} id="companySize" name="companySize"><option value="">Please Select</option>{['1–10','11–50','51–200','201–500','501–1,000','1,001+'].map(x => <option key={x}>{x}</option>)}</select></div>
            <div><label htmlFor="phone" className={label}>Your Phone Number</label><input className={input} id="phone" name="phone" type="tel" maxLength={50} /></div>
            <div><label htmlFor="country" className={label}>Country / Main Timezone</label><input className={input} id="country" name="country" maxLength={100} placeholder="Country or timezone" /></div>
            <div><label htmlFor="source" className={label}>How did you hear about Openstead?</label><select className={input} id="source" name="source"><option value="">Please Select</option>{['Search engine','Social media','GitHub','A colleague','Event','Other'].map(x => <option key={x}>{x}</option>)}</select></div>
            <div><label htmlFor="details" className={label}>Additional Details</label><textarea className={`${input} min-h-28 py-3`} id="details" name="details" maxLength={4000} /></div>
            <div className="hidden" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} /></div>
            <label className="flex items-start gap-3 text-sm text-[#b5b5b5]"><input type="checkbox" name="privacyConsent" required className="mt-1" /><span>I agree to the processing of my enquiry as described in the <Link href="/privacy" className="text-[#3ecf8e] underline">Privacy Policy</Link>.</span></label>
            {status === 'error' && <p role="alert" className="text-sm text-red-400">We couldn’t send your request. Please try again.</p>}
            <button type="submit" tabIndex={0} disabled={status === 'sending'} className="h-11 rounded-md bg-[#3ecf8e] px-5 text-sm font-medium text-[#111] disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Submit'}</button>
          </form>}
      </div>
    </main>
  </>
}
