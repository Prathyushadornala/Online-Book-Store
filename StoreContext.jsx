import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { BOOKS, priceOf } from '../data/books.js'
import { useLocalStorage } from '../hooks.js'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

export const COUPON_LIST = [
  { code: 'WELCOME5', pct: 5, label: '5% off', desc: 'On your first order' },
  { code: 'BOOKS10', pct: 10, label: '10% off', desc: 'On any order' },
  { code: 'READMORE20', pct: 20, label: '20% off', desc: 'On orders above ₹799', min: 799 },
  { code: 'SPIN15', pct: 15, label: '15% off', desc: 'Won on the Spin & Win wheel', hidden: true },
  { code: 'FREESHIP', ship: true, label: 'Free shipping', desc: 'Delivery on us', hidden: true },
]
export const FREE_SHIP_AT = 999
const SHIPPING = 49, GIFT = 29

// "Fly to cart" animation (Web Animations API)
function fly(fromEl, color) {
  const to = document.getElementById('cart-btn')
  if (!fromEl || !to) return
  const a = fromEl.getBoundingClientRect(), b = to.getBoundingClientRect()
  const el = document.createElement('div')
  el.className = 'fly'
  el.style.cssText = `left:${a.left + a.width / 2 - 14}px;top:${a.top + a.height / 2 - 20}px;background:${color}`
  document.body.append(el)
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2)
  el.animate(
    [
      { transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1 },
      { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 90}px) scale(1.2) rotate(120deg)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${dx}px,${dy}px) scale(.2) rotate(300deg)`, opacity: 0.3 }
    ],
    { duration: 800, easing: 'ease-in-out' }
  ).onfinish = () => { el.remove(); to.classList.add('bump'); setTimeout(() => to.classList.remove('bump'), 450) }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useLocalStorage('ink2-cart', [])
  const [saved, setSaved] = useLocalStorage('ink2-saved', [])
  const [wish, setWish] = useLocalStorage('ink2-wish', [])
  const [coupon, setCoupon] = useLocalStorage('ink2-coupon', null)
  const [unlocked, setUnlocked] = useLocalStorage('ink2-unlocked', [])
  const [gift, setGift] = useLocalStorage('ink2-gift', false)
  const [redeem, setRedeem] = useLocalStorage('ink2-redeem', false)
  const [wallet, setWallet] = useLocalStorage('ink2-wallet', 120)
  const [reviews, setReviews] = useLocalStorage('ink2-reviews', {})
  const [helpful, setHelpful] = useLocalStorage('ink2-helpful', {})
  const [qa, setQa] = useLocalStorage('ink2-qa', {})
  const [viewed, setViewed] = useLocalStorage('ink2-viewed', [])
  const [orders, setOrders] = useLocalStorage('ink2-orders', [])
  const [user, setUser] = useLocalStorage('ink2-user', null)
  const [pin, setPin] = useLocalStorage('ink2-pin', '500001')
  const [theme, setTheme] = useLocalStorage('ink2-theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  const [palette, setPalette] = useLocalStorage('ink2-palette', 'sunset')
  const [fx, setFx] = useLocalStorage('ink2-fx', true)
  const [compare, setCompare] = useState([])
  const [ui, setUi] = useState({ cart: false, fav: false, auth: false, orders: false, pin: false, spin: false, ai: false, compare: false })
  const open = useCallback((k, v = true) => setUi((u) => ({ ...u, [k]: v })), [])
  const close = useCallback(() => setUi((u) => ({ ...u, auth: false, orders: false })), [])
  const [toasts, setToasts] = useState([])

  useEffect(() => { document.documentElement.dataset.theme = theme; document.documentElement.dataset.bsTheme = theme }, [theme])
  useEffect(() => { document.documentElement.dataset.palette = palette }, [palette])

  const toast = useCallback((msg, icon = 'bi-check-circle-fill') => {
    const id = Math.random().toString(36).slice(2)
    setToasts((t) => [...t.slice(-2), { id, msg, icon }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }, [])

  const applyUserSession = useCallback((u, awardBonus = true) => {
    setUser(u)
    if (u) {
      localStorage.setItem('bookbloom_user', JSON.stringify(u))
      open('auth', false)
      toast(`Welcome, ${u.name.split(' ')[0]}!${awardBonus ? ' +50 bonus points' : ''}`, 'bi-person-check-fill')
      if (awardBonus) setWallet((w) => w + 50)
    } else {
      localStorage.removeItem('bookbloom_user')
    }
  }, [setUser, open, toast, setWallet])

  useEffect(() => {
    const onUserUpdated = (e) => {
      applyUserSession(e.detail ?? null, false)
    }
    window.addEventListener('bookbloom:user-updated', onUserUpdated)
    return () => window.removeEventListener('bookbloom:user-updated', onUserUpdated)
  }, [applyUserSession])

  const addToCart = (book, el, qty = 1, fmt = 'Paperback') => {
    if (book.stock === 0) { toast('Out of stock. Use “Notify me” on the book page.', 'bi-exclamation-circle-fill'); return }
    setCart((c) => c.some((i) => i.id === book.id && i.fmt === fmt) ? c.map((i) => i.id === book.id && i.fmt === fmt ? { ...i, qty: Math.min(i.qty + qty, 10) } : i) : [...c, { id: book.id, fmt, qty }])
    fly(el, book.c[0]); toast(`“${book.title}” added to cart`, 'bi-bag-check-fill')
  }
  const addMany = (ids) => { setCart((c) => { const n = c.map((i) => ({ ...i })); ids.forEach((id) => { const f = n.find((i) => i.id === id && i.fmt === 'Paperback'); f ? f.qty++ : n.push({ id, fmt: 'Paperback', qty: 1 }) }); return n }); toast(`${ids.length} books added to cart`, 'bi-bag-check-fill') }
  const keyOf = (i) => `${i.id}|${i.fmt}`
  const setQty = (key, qty) => setCart((c) => qty < 1 ? c.filter((i) => keyOf(i) !== key) : c.map((i) => keyOf(i) === key ? { ...i, qty: Math.min(qty, 10) } : i))
  const saveForLater = (key) => { const it = cart.find((i) => keyOf(i) === key); if (!it) return; setCart((c) => c.filter((i) => keyOf(i) !== key)); setSaved((s) => s.some((x) => keyOf(x) === key) ? s : [...s, it]); toast('Saved for later', 'bi-bookmark-heart-fill') }
  const moveToCart = (key) => { const it = saved.find((i) => keyOf(i) === key); if (!it) return; setSaved((s) => s.filter((i) => keyOf(i) !== key)); setCart((c) => [...c, it]) }
  const toggleWish = (book) => {
    const has = wish.includes(book.id)
    setWish((w) => has ? w.filter((x) => x !== book.id) : [...w, book.id])
    toast(has ? 'Removed from favourites' : `Saved “${book.title}” to favourites`, has ? 'bi-heartbreak-fill' : 'bi-heart-fill')
  }
  const moveAllToCart = () => { addMany(wish); open('fav', false); open('cart') }
  const toggleCompare = (id) => setCompare((c) => c.includes(id) ? c.filter((x) => x !== id) : c.length >= 3 ? (toast('You can compare up to 3 books', 'bi-exclamation-circle-fill'), c) : [...c, id])
  const pushViewed = useCallback((id) => setViewed((v) => [id, ...v.filter((x) => x !== id)].slice(0, 12)), [setViewed])

  const applyCoupon = (code) => {
    const c = COUPON_LIST.find((x) => x.code === code.trim().toUpperCase())
    if (!c || (c.hidden && !unlocked.includes(c.code))) { toast('Invalid code. Try WELCOME5, BOOKS10 or READMORE20.', 'bi-exclamation-triangle-fill'); return false }
    setCoupon(c); toast(`Coupon applied: ${c.label}`, 'bi-ticket-perforated-fill'); return true
  }
  const unlockCoupon = (code) => { setUnlocked((u) => u.includes(code) ? u : [...u, code]); const c = COUPON_LIST.find((x) => x.code === code); if (c) setCoupon(c) }
  const addReview = (id, r) => setReviews((all) => ({ ...all, [id]: [{ ...r, id: 'u' + Date.now(), date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }), verified: orders.some((o) => o.items.some((i) => i.id === id)), helpful: 0, city: 'You' }, ...(all[id] || [])] }))
  const markHelpful = (rid) => { if (helpful[rid]) return; setHelpful((h) => ({ ...h, [rid]: true })) }
  const addQuestion = (id, q) => setQa((all) => ({ ...all, [id]: [{ q, a: 'Thanks for asking! Our team will answer within 24 hours.', date: new Date().toLocaleDateString('en-IN') }, ...(all[id] || [])] }))

  const signIn = (u) => applyUserSession(u, true)
  const login = (u) => applyUserSession(u, true)
  const signOut = () => {
    setUser(null)
    localStorage.removeItem('bookbloom_user')
    window.dispatchEvent(new CustomEvent('bookbloom:user-updated', { detail: null }))
    toast('Signed out', 'bi-box-arrow-right')
  }

  const lines = useMemo(() => cart.map((i) => ({ ...i, key: keyOf(i), book: BOOKS.find((b) => b.id === i.id) })).filter((l) => l.book).map((l) => ({ ...l, unit: priceOf(l.book, l.fmt) })), [cart])
  const savedLines = useMemo(() => saved.map((i) => ({ ...i, key: keyOf(i), book: BOOKS.find((b) => b.id === i.id) })).filter((l) => l.book).map((l) => ({ ...l, unit: priceOf(l.book, l.fmt) })), [saved])
  const count = lines.reduce((s, l) => s + l.qty, 0)
  const subtotal = lines.reduce((s, l) => s + l.qty * l.unit, 0)
  const couponOk = coupon && (!coupon.min || subtotal >= coupon.min)
  const discount = couponOk && coupon.pct ? Math.round((subtotal * coupon.pct) / 100) : 0
  const afterDisc = subtotal - discount
  const pointsOff = redeem ? Math.min(Math.floor(wallet / 2), Math.floor(afterDisc * 0.3)) : 0
  const freeShip = !subtotal || afterDisc >= FREE_SHIP_AT || (couponOk && coupon.ship)
  const shipping = freeShip ? 0 : SHIPPING
  const giftFee = gift && subtotal ? GIFT : 0
  const total = afterDisc - pointsOff + shipping + giftFee
  const earn = Math.floor(total / 10)
  const tier = wallet >= 1500 ? 'Gold' : wallet >= 500 ? 'Silver' : 'Bronze'

  const placeOrder = (info) => {
    const order = { id: 'BLM' + Date.now().toString().slice(-7), placedAt: Date.now(), date: new Date().toLocaleString('en-IN'), items: lines.map((l) => ({ id: l.id, title: l.book.title, qty: l.qty, price: l.unit, fmt: l.fmt })), total, name: info.name, payment: info.payment, address: info.address, pin: info.pin, earned: earn }
    setOrders((o) => [order, ...o]); setWallet((w) => w - pointsOff * 2 + earn); setCart([]); setCoupon(null); setRedeem(false); setGift(false); return order
  }

  const value = {
    lines, savedLines, count, subtotal, discount, pointsOff, shipping, giftFee, total, earn, tier,
    coupon, couponOk, setCoupon, unlocked, gift, setGift, redeem, setRedeem, wallet,
    wish, theme, setTheme, palette, setPalette, fx, setFx, ui, open, close,
    pin, setPin, user, setUser, signIn, login, signOut, orders, placeOrder, toasts, toast,
    addToCart, addMany, setQty, saveForLater, moveToCart, toggleWish, moveAllToCart,
    compare, setCompare, toggleCompare, viewed, pushViewed,
    applyCoupon, unlockCoupon, reviews, addReview, helpful, markHelpful, qa, addQuestion
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}