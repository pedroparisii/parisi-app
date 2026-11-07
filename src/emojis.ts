// Subconjunto de react-apple-emojis/src/data.json — só os emojis usados,
// para não embarcar o catálogo inteiro (~3,7 mil entradas) no bundle.
// Para adicionar um novo, copie a entrada correspondente do data.json.
const emojis = {
  dress: 'dress_1f457.png',
  parrot: 'parrot_1f99c.png',
  books: 'books_1f4da.png',
  'high-voltage': 'high-voltage_26a1.png',
  'magic-wand': 'magic-wand_1fa84.png',
  'couch-and-lamp': 'couch-and-lamp_1f6cb-fe0f.png',
  'chart-increasing': 'chart-increasing_1f4c8.png',
  gear: 'gear_2699-fe0f.png',
  rocket: 'rocket_1f680.png',
} as const

export type EmojiName = keyof typeof emojis

export const emojiData = {
  baseUrl: 'https://em-content.zobj.net/source/apple/419/',
  emojis,
}
