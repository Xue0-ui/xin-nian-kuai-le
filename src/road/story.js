// What a story from before has none of. An empty text means: not shown.
export const DEFAULTS = { question: '准备好新的一年了吗？', producer: 'jingluoyun', welcome: '欢迎来到' }, PRODUCED = '出品'

// The film is signed "name 出品". Without a name there is no credit; who writes 出品 into the name does not get it twice.
export function creditOf(producer) {
  const name = (producer ?? '').replace(/\s+/g, ' ').trim().replace(/\s*出品$/, '')
  return name && `${name} ${PRODUCED}`
}

export function readStory(data, folder = '') {
  const events = data.events
    .filter(event => event.photo && event.note)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(event => ({ ...event, photo: folder + event.photo }))
  // Older stories carry a title, a line below it, a click line and hint lines: none of them is shown any more.
  const { title, titleLine, titleOpen, ...rest } = { ...DEFAULTS, ...data }
  return { closingLine: '', leftCard: [], rightCard: [], ...rest, question: rest.question.trim(), welcome: rest.welcome.trim(), credit: rest.signature?.trim() ?? creditOf(rest.producer), texts: { next: '继续往前走', ...data.texts }, events, blankLights: data.blankLights ?? 8 }
}

export function formatDate(date) {
  const [year, month, day] = date.split('-').map(Number)
  return `${year}年${month}月${day}日`
}
