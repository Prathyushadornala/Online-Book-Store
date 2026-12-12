// Sample (demo) reviews generated deterministically per book
const NAMES = ['Priya S.', 'Rahul M.', 'Ayesha K.', 'Karthik R.', 'Sneha P.', 'Arjun V.', 'Meera N.', 'Imran Q.', 'Divya T.', 'Rohit B.']
const CITIES = ['Hyderabad', 'Bengaluru', 'Mumbai', 'Pune', 'Chennai', 'Delhi', 'Kolkata', 'Jaipur']
const TITLES = ['Couldn’t put it down', 'Worth every rupee', 'A real page-turner', 'Great gift idea', 'Slow start, strong finish', 'Beautiful edition']
const TEXTS = [
  '“{t}” had me hooked from the first chapters. The print quality is lovely too.',
  'Arrived well packed and on time. I finished “{t}” in two sittings.',
  'Recommended by a friend and it did not disappoint. Will read it again.',
  'The story stays with you long after the last page. Great value at this price.',
  'I bought this as a gift and kept a copy for myself. Highly recommended.',
]
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const sampleReviews = (b) => Array.from({ length: 4 }, (_, i) => {
  const k = b.id * 7 + i * 13
  return { id: `s${b.id}-${i}`, name: NAMES[k % NAMES.length], city: CITIES[(k >> 1) % CITIES.length], rating: Math.max(3, Math.min(5, Math.round(b.rating + ((k % 3) - 1) * 0.7))), title: TITLES[k % TITLES.length], text: TEXTS[k % TEXTS.length].replace('{t}', b.title), date: `${(k % 27) + 1} ${MONTHS[k % 12]} 2026`, verified: k % 4 !== 0, helpful: k % 23 }
})
export const reviewCount = (b) => 80 + ((b.id * 53) % 900)
// distribution [5★,4★,3★,2★,1★] in counts
export const histogram = (b) => {
  const n = reviewCount(b), p5 = Math.min(0.75, Math.max(0.2, 0.25 + (b.rating - 3.5) * 0.4)), p4 = 0.26, p3 = 0.1, p2 = 0.04
  const p1 = Math.max(0.01, 1 - p5 - p4 - p3 - p2)
  return [p5, p4, p3, p2, p1].map((p) => Math.round(p * n))
}
