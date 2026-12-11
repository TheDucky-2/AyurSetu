'use client';
import Link from 'next/link';
import React, { FormEvent, useMemo, useState } from 'react';
import "./partner-registration.css"
import Image from 'next/image';
type FormData = {
  centreName: string;
  category: string;
  contactName: string;
  mobile: string;
  email: string;
  city: string;
  state: string;
  address: string;
  website: string;
  services: string;
  description: string;
  facilities: string;
  serviceMode: string;
  registrations: string;
  consent: boolean;
};

const initial: FormData = {
  centreName: '', category: '', contactName: '', mobile: '', email: '',
  city: '', state: '', address: '', website: '', services: '',
  description: '', facilities: '', serviceMode: '', registrations: '', consent: false,
};

const steps = ['Centre details', 'Contact & location', 'Services & facilities', 'Professional details'];
const states = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan',
  'Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
  'Andaman and Nicobar Islands','Chandigarh','Dadra and Nagar Haveli and Daman and Diu',
  'Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry',
];

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';

export default function PartnerRegistration() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState('');

  const progress = useMemo(() => ((step + 1) / steps.length) * 100, [step]);
  const set = (key: keyof FormData, value: string | boolean) =>
    setData(current => ({ ...current, [key]: value }));

  function validateStep(currentStep: number) {
    const next: Record<string, string> = {};
    const required = (key: keyof FormData, label: string) => {
      if (!String(data[key]).trim()) next[key] = `${label} is required`;
    };

    if (currentStep === 0) {
      required('centreName', 'Centre name');
      required('category', 'Centre category');
    }
    if (currentStep === 1) {
      required('contactName', 'Contact person');
      required('mobile', 'Mobile number');
      required('email', 'Business email');
      required('city', 'City');
      required('state', 'State');
      required('address', 'Full address');
      if (data.mobile && !/^[6-9]\d{9}$/.test(data.mobile.replace(/\D/g, '').slice(-10))) {
        next.mobile = 'Enter a valid 10-digit Indian mobile number';
      }
      if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        next.email = 'Enter a valid email address';
      }
    }
    if (currentStep === 2) {
      required('services', 'Services offered');
      required('description', 'Business description');
      required('facilities', 'Available facilities');
      required('serviceMode', 'Service type');
    }
    if (currentStep === 3) {
      required('registrations', 'Professional and business registration details');
      if (!data.consent) next.consent = 'Please provide consent to be contacted';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function changeStep(direction: number) {
    if (direction > 0 && !validateStep(step)) return;
    setErrors({});
    setStep(current => Math.max(0, Math.min(steps.length - 1, current + direction)));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!validateStep(3)) return;
    setSubmitting(true);
    setApiError('');
    try {
      const response = await fetch(`${API_BASE}/api/partners/applications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || 'Unable to submit your application. Please try again.');
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setApiError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const fieldError = (name: keyof FormData) =>
    errors[name] ? <small className="partner-error">{errors[name]}</small> : null;

  if (submitted) {
    return (
      <main className="partner-app-shell">
        <div className="partner-page">
          <PartnerHeader />
          <section className="partner-success">
            <div className="partner-success-icon" aria-hidden="true">✓</div>
            <p className="partner-eyebrow">APPLICATION RECEIVED</p>
            <h1>Thank you. Your application has been received.</h1>
            <p className="partner-muted">Our team will review the information and contact you if any additional details are needed.</p>
            <div className="partner-status-card">
              <span className="partner-status-pill">Pending review</span>
              <strong>{data.centreName}</strong>
              <span>{data.category} · {data.city}, {data.state}</span>
              <p>Submission does not mean automatic approval, verification or marketplace publication.</p>
            </div>
            <div className="partner-next">
              <h2>What happens next?</h2>
              <ol>
                <li>Application received</li>
                <li>AyurSetu reviews your information and credentials</li>
                <li>Our team communicates the review outcome</li>
                <li>Only approved centres are published on the marketplace</li>
              </ol>
            </div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="partner-app-shell">
      <div className="partner-page">
        <PartnerHeader />
        <section className="partner-intro">
          <p className="partner-eyebrow">AYURSETU PARTNER NETWORK</p>
          <h1>Grow Your Reach. <br/><em>Join the AyurSetu Network.</em></h1>
                  <section className="relative my-4 w-full aspect-video">
          <Image
            src="/ayurveda-bg.avif"
            alt="partner-page-img"
            fill
            sizes="(max-width: 768px) 100vw, 80vw"
            quality={75}
            className="object-cover rounded-2xl"
          />
        </section>
          <p>Connect with people discovering Ayurveda and wellness experiences across India.</p>
          <div className="partner-hero-note"><span aria-hidden="true">✳</span> For Ayurveda clinics, Panchakarma centres, therapy centres and wellness retreats.</div>
        </section>


        <section className="partner-form-card">
          <div className="partner-form-heading">
            <div>
              <p className="partner-eyebrow">PARTNER APPLICATION</p>
              <h2>{steps[step]}</h2>
            </div>
            <span className="partner-step-count">0{step + 1} / 04</span>
          </div>
          <div className="partner-progress" aria-label={`Step ${step + 1} of 4`}>
            <div style={{ width: `${progress}%` }} />
          </div>
          <div className="partner-step-labels">
            {steps.map((label, index) => <span key={label} className={index <= step ? 'active' : ''}>{label}</span>)}
          </div>

          <form onSubmit={submit} noValidate>
            {step === 0 && <div className="partner-fields">
              <Field label="Centre or business name" required error={fieldError('centreName')}>
                <input value={data.centreName} onChange={e => set('centreName', e.target.value)} placeholder="e.g. Ananda Ayurveda Centre" />
              </Field>
              <Field label="Centre category" required error={fieldError('category')}>
                <select value={data.category} onChange={e => set('category', e.target.value)}>
                  <option value="">Select centre category</option>
                  {['Ayurveda Clinic','Panchakarma Centre','Ayurveda Hospital','Therapy Centre','Wellness Retreat','Yoga & Wellness Centre','Other'].map(x => <option key={x}>{x}</option>)}
                </select>
              </Field>
              <Field label="Website" hint="Optional">
                <input type="url" value={data.website} onChange={e => set('website', e.target.value)} placeholder="https://www.example.com" />
              </Field>
            </div>}

            {step === 1 && <div className="partner-fields">
              <Field label="Owner or authorised contact person's name" required error={fieldError('contactName')}>
                <input value={data.contactName} onChange={e => set('contactName', e.target.value)} placeholder="Full name" autoComplete="name" />
              </Field>
              <Field label="Mobile number" required hint="India" error={fieldError('mobile')}>
                <div className="partner-phone"><span>+91</span><input type="tel" inputMode="numeric" maxLength={10} value={data.mobile} onChange={e => set('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="98765 43210" autoComplete="tel-national" /></div>
              </Field>
              <Field label="Business email" required error={fieldError('email')}>
                <input type="email" value={data.email} onChange={e => set('email', e.target.value)} placeholder="contact@example.com" autoComplete="email" />
              </Field>
              <div className="partner-two-col">
                <Field label="City" required error={fieldError('city')}>
                  <input value={data.city} onChange={e => set('city', e.target.value)} placeholder="City" autoComplete="address-level2" />
                </Field>
                <Field label="State" required error={fieldError('state')}>
                  <select value={data.state} onChange={e => set('state', e.target.value)}>
                    <option value="">Select state</option>{states.map(x => <option key={x}>{x}</option>)}
                  </select>
                </Field>
              </div>
              <Field label="Full address" required error={fieldError('address')}>
                <textarea rows={3} value={data.address} onChange={e => set('address', e.target.value)} placeholder="Building, street, locality, landmark and PIN code" autoComplete="street-address" />
              </Field>
            </div>}

            {step === 2 && <div className="partner-fields">
              <Field label="Services offered" required hint="List treatments, therapies and programmes" error={fieldError('services')}>
                <textarea rows={4} value={data.services} onChange={e => set('services', e.target.value)} placeholder="e.g. Panchakarma, Abhyanga, Shirodhara, Ayurvedic consultations..." />
              </Field>
              <Field label="Short business description" required error={fieldError('description')}>
                <textarea rows={4} value={data.description} onChange={e => set('description', e.target.value)} placeholder="Describe your centre, approach, experience and specialities..." />
              </Field>
              <Field label="Available facilities" required error={fieldError('facilities')}>
                <textarea rows={3} value={data.facilities} onChange={e => set('facilities', e.target.value)} placeholder="e.g. Treatment rooms, accommodation, dining, yoga hall..." />
              </Field>
              <fieldset className="partner-fieldset">
                <legend>Residential or outpatient services <b>*</b></legend>
                {[
                  ['Residential','Residential services (with accommodation)'],
                  ['Outpatient','Outpatient services (without accommodation)'],
                  ['Both','Both residential and outpatient'],
                ].map(([value, label]) => <label className="partner-radio" key={value}>
                  <input type="radio" name="serviceMode" value={value} checked={data.serviceMode === value} onChange={e => set('serviceMode', e.target.value)} />
                  <span>{label}</span>
                </label>)}
                {fieldError('serviceMode')}
              </fieldset>
            </div>}

            {step === 3 && <div className="partner-fields">
              <Field label="Relevant professional and business registration details" required hint="Include registration numbers and issuing authorities" error={fieldError('registrations')}>
                <textarea rows={6} value={data.registrations} onChange={e => set('registrations', e.target.value)} placeholder={'Business registration / legal entity\nAYUSH or clinical establishment registration, if applicable\nPractitioner qualifications and registration details\nOther relevant licences or certifications'} />
              </Field>
              <div className="partner-review-note">
                <span aria-hidden="true">ⓘ</span>
                <p>AyurSetu may request supporting documents during the review process. Please provide accurate and relevant details.</p>
              </div>
              <label className="partner-consent">
                <input type="checkbox" checked={data.consent} onChange={e => set('consent', e.target.checked)} />
                <span>I consent to AyurSetu contacting me regarding this application, verification and partnership opportunities. <b>*</b></span>
              </label>
              {fieldError('consent')}
              <div className="partner-approval-note"><strong>Review before publication</strong><span>All applications are reviewed. Submission does not automatically verify or approve a centre.</span></div>
            </div>}

            {apiError && <div className="partner-api-error" role="alert">{apiError}</div>}
            <div className="partner-actions">
              {step > 0 && <button className="partner-back" type="button" onClick={() => changeStep(-1)}>Back</button>}
              {step < 3
                ? <button className="partner-primary" type="button" onClick={() => changeStep(1)}>Continue <span>→</span></button>
                : <button className="partner-primary" type="submit" disabled={submitting || !data.consent}>{submitting ? 'Submitting…' : 'Submit application'} <span>→</span></button>}
            </div>
          </form>
        </section>
        <p className="partner-footnote">Your information will be used to review your partner application. Required fields are marked <b>*</b>.</p>
      </div>
    </main>
  );
}

function PartnerHeader() {
  return <header className="partner-topbar">
    <Link className="brand " href="/" aria-label="AyurSetu home">
        <Image
        src={"/ayursetu-logo.png"}
        alt="logo"
        height={60}
        width={140}
        />
    </Link>
    <span className="partner-header-label">PARTNER REGISTRATION</span>
  </header>;
}

function Field({ label, required, hint, error, children }: {
  label: string; required?: boolean; hint?: string; error?: React.ReactNode; children: React.ReactNode;
}) {
  return <div className="partner-field">
    <label className="partner-label">{label}{required && <b> *</b>}{hint && <small>{hint}</small>}</label>
    {children}
    {error}
  </div>;
}
