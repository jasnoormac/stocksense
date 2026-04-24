export function parseJSON(text) {
  const cleaned = text
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/g, '')
    .trim()

  const match = cleaned.match(/\{[\s\S]*\}/)
  if (!match) throw new Error('No JSON object found in response')

  try {
    return JSON.parse(match[0])
  } catch {
    // Fix common issues: trailing commas, unquoted values
    const fixed = match[0]
      .replace(/,(\s*[}\]])/g, '$1')
      .replace(/([{,]\s*)(\w+)(\s*:)/g, '$1"$2"$3')
    return JSON.parse(fixed)
  }
}
