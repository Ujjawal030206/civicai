import { useState } from 'react'
import Header from '../components/Header'
import ChatShell from '../components/ChatShell'
import { useChat } from '../lib/useChat'
import { SCHEME_ELIGIBILITY_PROMPT } from '../lib/systemPrompts'

const INITIAL_FORM = {
  age: '',
  gender: '',
  annualIncome: '',
  occupation: '',
  ownsLand: '',
  ownsPuccaHouse: '',
  belowPovertyLine: '',
  hasBankAccount: '',
  hasDaughterUnder10: '',
  state: '',
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-slate-700 mb-1">{label}</span>
      {children}
    </label>
  )
}

const inputClass =
  'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500'

const selectOptions = ['', 'Yes', 'No', "Not sure"]

export default function SchemeEligibility({ apiKey, setApiKey, onBack }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)
  const { messages, loading, error, send } = useChat({
    apiKey,
    system: SCHEME_ELIGIBILITY_PROMPT,
  })

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    const summary = `Here is my situation:
- Age: ${form.age || 'not specified'}
- Gender: ${form.gender || 'not specified'}
- Approximate annual family income: ${form.annualIncome || 'not specified'}
- Occupation: ${form.occupation || 'not specified'}
- Owns agricultural land: ${form.ownsLand || 'not specified'}
- Owns a pucca (permanent) house already: ${form.ownsPuccaHouse || 'not specified'}
- Household is Below Poverty Line (BPL) or in a similarly deprived category: ${form.belowPovertyLine || 'not specified'}
- Has an existing bank account: ${form.hasBankAccount || 'not specified'}
- Has a daughter below 10 years old: ${form.hasDaughterUnder10 || 'not specified'}
- State: ${form.state || 'not specified'}

Please check which of the schemes in your knowledge base I likely qualify for.`
    send(summary)
  }

  return (
    <div className="flex flex-col h-screen">
      <Header
        title="Scheme Eligibility Reader"
        subtitle="Central government welfare schemes"
        onBack={onBack}
        apiKey={apiKey}
        setApiKey={setApiKey}
      />

      {!submitted ? (
        <div className="flex-1 overflow-y-auto">
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto px-4 py-6 space-y-4">
            <p className="text-sm text-slate-500">
              Answer what you can &mdash; you can leave anything blank if you're not sure.
            </p>
            <Field label="Age">
              <input
                type="number"
                min="0"
                value={form.age}
                onChange={(e) => update('age', e.target.value)}
                className={inputClass}
                placeholder="e.g. 62"
              />
            </Field>
            <Field label="Gender">
              <select value={form.gender} onChange={(e) => update('gender', e.target.value)} className={inputClass}>
                <option value="">Prefer not to say / skip</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </Field>
            <Field label="Approximate annual family income (INR)">
              <input
                type="text"
                value={form.annualIncome}
                onChange={(e) => update('annualIncome', e.target.value)}
                className={inputClass}
                placeholder="e.g. 2,50,000"
              />
            </Field>
            <Field label="Occupation">
              <input
                type="text"
                value={form.occupation}
                onChange={(e) => update('occupation', e.target.value)}
                className={inputClass}
                placeholder="e.g. farmer, street vendor, salaried employee"
              />
            </Field>
            <Field label="Do you own agricultural land?">
              <select value={form.ownsLand} onChange={(e) => update('ownsLand', e.target.value)} className={inputClass}>
                {selectOptions.map((o) => (
                  <option key={o} value={o}>
                    {o || 'Select'}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Do you already own a pucca (permanent) house?">
              <select
                value={form.ownsPuccaHouse}
                onChange={(e) => update('ownsPuccaHouse', e.target.value)}
                className={inputClass}
              >
                {selectOptions.map((o) => (
                  <option key={o} value={o}>
                    {o || 'Select'}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Is your household Below Poverty Line (BPL) or similarly categorised?">
              <select
                value={form.belowPovertyLine}
                onChange={(e) => update('belowPovertyLine', e.target.value)}
                className={inputClass}
              >
                {selectOptions.map((o) => (
                  <option key={o} value={o}>
                    {o || 'Select'}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Do you have an existing bank account?">
              <select
                value={form.hasBankAccount}
                onChange={(e) => update('hasBankAccount', e.target.value)}
                className={inputClass}
              >
                {selectOptions.map((o) => (
                  <option key={o} value={o}>
                    {o || 'Select'}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Do you have a daughter below 10 years old?">
              <select
                value={form.hasDaughterUnder10}
                onChange={(e) => update('hasDaughterUnder10', e.target.value)}
                className={inputClass}
              >
                {selectOptions.map((o) => (
                  <option key={o} value={o}>
                    {o || 'Select'}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="State">
              <input
                type="text"
                value={form.state}
                onChange={(e) => update('state', e.target.value)}
                className={inputClass}
                placeholder="e.g. Maharashtra"
              />
            </Field>
            <button
              type="submit"
              className="w-full rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
            >
              Check my eligibility
            </button>
          </form>
        </div>
      ) : (
        <div className="flex-1 min-h-0 max-w-3xl w-full mx-auto flex flex-col">
          <div className="px-4 pt-3">
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-xs font-medium rounded-full border border-slate-300 px-3 py-1.5 text-slate-600 hover:bg-slate-50"
            >
              &larr; Edit my answers
            </button>
          </div>
          <ChatShell
            messages={messages}
            onSend={send}
            loading={loading}
            error={error}
            placeholder="Ask a follow-up, e.g. 'How do I apply for PM-KISAN?'"
          />
        </div>
      )}
    </div>
  )
}
