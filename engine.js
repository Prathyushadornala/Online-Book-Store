// Bloom AI: a small on-device assistant (no API key, no server).
// It understands intents with regex + catalog search. To use a real LLM, replace `respond`
// with a call to your own backend (see README).
import { BOOKS, GENRES, AUTHORS, priceOf, inr } from '../data/books.js'

const GENRE_WORDS = { fantasy: 'Fantasy', magic: 'Fantasy', wizard: 'Fantasy', dragon: 'Fantasy', 'sci-fi': 'Sci-Fi', scifi: 'Sci-Fi', space: 'Sci-Fi', 'science fiction': 'Sci-Fi', classic: 'Classics', classics: 'Classics', thriller: 'Thriller', mystery: 'Thriller', crime: 'Thriller', detective: 'Thriller', scary: 'Thriller', romance: 'Romance', love: 'Romance', romantic: 'Romance', motivation: 'Self-Help', motivational: 'Self-Help', habits: 'Self-Help', 'self help': 'Self-Help', 'self-help': 'Self-Help', productivity: 'Self-Help', mindset: 'Self-Help', money: 'Business', finance: 'Business', invest: 'Business', business: 'Business', startup: 'Business', history: 'History', kids: 'Young Adult', teen: 'Young Adult', ya: 'Young Adult', 'young adult': 'Young Adult', fiction: 'Fiction', novel: 'Fiction' }
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9₹\s-]/g, ' ')
const find = (t) => BOOKS.find((b) => t.includes(b.title.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim()) ) || BOOKS.find((b) => { const w = b.title.toLowerCase().split(/\s+/).filter((x) => x.length > 3); return w.length > 1 && w.filter((x) => t.includes(x)).length >= Math.min(2, w.length) })
const authorIn = (t) => AUTHORS.find((a) => a.name.toLowerCase().split(/\s+/).filter((x) => x.length > 3).some((p) => t.includes(p)))
const pick = (arr, n = 3) => arr.slice(0, n).map((b) => b.id)
const best = (arr) => [...arr].sort((a, b) => b.rating - a.rating)

export function respond(raw, ctx) {
  const t = norm(raw).replace(/\s+/g, ' ').trim()
  const has = (re) => re.test(t)
  const chips = ['Recommend a book', 'Track my order', 'Show offers', 'Surprise me']

  if (has(/^(hi|hello|hey|hola|namaste|yo)\b/)) return { text: `Hi${ctx.user ? ' ' + ctx.user.name.split(' ')[0] : ''}! 👋 I'm Bloom AI. I can recommend books, compare options, track orders and find coupons. What are you in the mood for?`, chips }
  if (has(/thank|thanks|great|awesome|perfect/)) return { text: 'Happy to help! Anything else you’d like to find?', chips: ['Recommend a book', 'Show offers'] }

  if (has(/track|where.*order|order status|my order|delivery status/)) {
    const o = ctx.orders[0]
    if (!o) return { text: 'You have no orders yet. Place one and I can track it for you in real time.', chips: ['Recommend a book'] }
    return { text: `Your latest order ${o.id} (${inr(o.total)}) is on its way. Open the tracker to see each step live.`, actions: [{ label: 'Open order tracker', go: `/track/${o.id}` }], chips: ['Show offers'] }
  }
  if (has(/coupon|offer|discount|promo|deal|code|sale/)) return { text: 'Here are the live codes:\n• WELCOME5: 5% off your first order\n• BOOKS10: 10% off any order\n• READMORE20: 20% off above ₹799\nTip: spin the wheel for bonus codes like SPIN15 and FREESHIP!', actions: [{ label: '🎁 Spin & Win', ui: 'spin' }, { label: 'Open my cart', ui: 'cart' }], chips: ['Recommend a book'] }
  if (has(/ship|delivery|deliver|how long|arrive/)) return { text: `Delivery takes 2 to 4 working days to PIN ${ctx.pin}. Shipping is ₹49, and free on orders over ₹999 (or with code FREESHIP).`, actions: [{ label: 'Change PIN code', ui: 'pin' }], chips: ['Show offers', 'Track my order'] }
  if (has(/return|refund|exchange|cancel/)) return { text: 'You can return any book within 7 days of delivery in its original condition. Refunds go back to your original payment method in 3 to 5 working days.', chips: ['Track my order'] }
  if (has(/pay|upi|card|cod|cash on/)) return { text: 'We accept cards, UPI and cash on delivery. All payments in this demo are simulated, so nothing is charged.', chips: ['Show offers'] }
  if (has(/point|reward|wallet|club|tier/)) return { text: `You have ${ctx.wallet} reward points (${ctx.tier} tier). You earn 1 point per ₹10 spent, and can redeem points at checkout for up to 30% off.`, chips: ['Show offers'] }
  if (has(/(what|show).*(in my )?(cart|bag)|my cart/)) return ctx.cart.length ? { text: `Your cart has ${ctx.cart.length} item${ctx.cart.length > 1 ? 's' : ''} totalling ${inr(ctx.total)}.`, actions: [{ label: 'Open cart', ui: 'cart' }, { label: 'Checkout', go: '/checkout' }] } : { text: 'Your cart is empty. Want some suggestions?', chips: ['Recommend a book'] }
  if (has(/surprise|random|anything|you choose|pick for me/)) { const b = BOOKS[Math.floor(Math.random() * BOOKS.length)]; return { text: `How about “${b.title}” by ${b.author}? ${b.desc}`, books: [b.id], chips: ['Surprise me', 'Recommend a book'] } }

  // add to cart by title
  const addM = has(/\badd\b.*\b(cart|bag)\b|\bbuy\b/) && find(t)
  if (addM) return { text: `Added “${addM.title}” to your cart. 🛒`, add: addM.id, actions: [{ label: 'Open cart', ui: 'cart' }] }

  // similar to X
  if (has(/similar|like|more books like|if i liked|readers of/)) { const b = find(t); if (b) { const s = best(BOOKS.filter((x) => x.genre === b.genre && x.id !== b.id)); return { text: `If you liked “${b.title}”, try these ${b.genre} picks:`, books: pick(s, 3), chips: ['Surprise me'] } } }

  // a specific book
  const book = find(t)
  if (book && !has(/recommend|suggest/)) return { text: `“${book.title}” by ${book.author}: ${book.rating}★, ${book.pages} pages, ${inr(priceOf(book))}. ${book.stock === 0 ? 'Currently out of stock.' : book.stock < 6 ? `Only ${book.stock} left!` : 'In stock.'}`, books: [book.id], chips: ['Similar books', 'Show offers'] }

  // author
  const au = authorIn(t)
  if (au) return { text: `Books by ${au.name}:`, books: pick(au.books, 3) }

  // recommendation engine: genre + budget + length + recency
  let genres = [...new Set(Object.entries(GENRE_WORDS).filter(([w]) => t.includes(w)).map(([, g]) => g))]
  GENRES.forEach((g) => { if (t.includes(g.toLowerCase()) && !genres.includes(g)) genres.push(g) })
  const budget = t.match(/(?:under|below|less than|within|upto|up to|budget(?: of)?)\s*₹?\s*(\d{2,4})/) || t.match(/₹\s*(\d{2,4})/)
  const short = has(/short|quick|small|thin/), long = has(/long|epic|big|thick/), fresh = has(/new|latest|recent/), top = has(/best|top|popular|bestsell|highest/)
  if (genres.length || budget || short || long || fresh || top || has(/recommend|suggest|read|book|gift/)) {
    let pool = BOOKS.filter((b) => b.stock > 0)
    if (genres.length) pool = pool.filter((b) => genres.includes(b.genre))
    if (budget) pool = pool.filter((b) => priceOf(b) <= +budget[1])
    if (short) pool = pool.filter((b) => b.pages <= 300)
    if (long) pool = pool.filter((b) => b.pages >= 400)
    if (fresh) pool = [...pool].sort((a, b) => b.year - a.year)
    else pool = best(pool)
    if (!pool.length) return { text: 'I couldn’t find an exact match. Try a slightly higher budget or another genre.', chips: ['Recommend a book', 'Surprise me'] }
    const why = [genres.length && genres.join(' / '), budget && `under ₹${budget[1]}`, short && 'short reads', long && 'epic reads', has(/gift/) && 'great gifts'].filter(Boolean).join(', ')
    return { text: `Here ${pool.length > 1 ? 'are my top picks' : 'is my pick'}${why ? ' for ' + why : ''}:`, books: pick(pool, 3), chips: ['Under ₹300', 'Short reads', 'Surprise me'] }
  }
  return { text: 'I can help with recommendations (“fantasy under ₹400”), order tracking, coupons, shipping and returns. Try one of these:', chips }
}
