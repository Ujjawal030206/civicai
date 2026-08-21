export const RTI_FORM_SCHEMA = {
  title: 'RTI Application',
  fields: [
    ['applicantName', 'Applicant name'],
    ['address', 'Address'],
    ['contactNumber', 'Contact number'],
    ['publicAuthority', 'Public authority / department'],
    ['subject', 'Subject'],
    ['informationSought', 'Information sought'],
    ['periodOfInformation', 'Period of information'],
    ['date', 'Date'],
  ],
}

export const CONSUMER_FORM_SCHEMA = {
  title: 'Consumer Complaint',
  fields: [
    ['complainantName', 'Complainant name'],
    ['address', 'Address'],
    ['contactNumber', 'Contact number'],
    ['oppositePartyName', 'Business / seller name'],
    ['oppositePartyAddress', 'Business / seller address'],
    ['dateOfPurchaseOrService', 'Date of purchase / service'],
    ['productOrService', 'Product or service'],
    ['amountPaid', 'Amount paid'],
    ['natureOfComplaint', 'Nature of complaint'],
    ['reliefSought', 'Relief sought'],
  ],
}

export function parseFormReply(raw) {
  const marker = '---FORM---'
  const idx = raw.indexOf(marker)
  if (idx === -1) return { text: raw.trim(), fields: null }

  const text = raw.slice(0, idx).trim()
  const jsonPart = raw.slice(idx + marker.length).trim()

  let fields = null
  try {
    fields = JSON.parse(jsonPart)
  } catch {
    const match = jsonPart.match(/\{[\s\S]*\}/)
    if (match) {
      try {
        fields = JSON.parse(match[0])
      } catch {
        fields = null
      }
    }
  }
  return { text: text || '(form updated)', fields }
}

export function formToText(schema, values) {
  return schema.fields
    .map(([key, label]) => `${label}: ${values[key] || ''}`)
    .join('\n')
}
