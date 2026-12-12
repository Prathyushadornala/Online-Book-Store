// Real books. Cover photos load from Open Library by ISBN (internet needed).
// If a cover fails to load, a generated cover is shown instead.
export const GENRES = ['Fantasy', 'Sci-Fi', 'Classics', 'Fiction', 'Thriller', 'Romance', 'Self-Help', 'Business', 'History', 'Young Adult']

const RAW = [
  { id: 1, title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Help', price: 499, rating: 4.8, pages: 320, year: 2018, isbn: '9780735211292', c: ['#f4a261', '#264653'], badge: 'Bestseller', desc: 'A practical guide to building tiny routines that compound into big change, and breaking the ones that hold you back.' },
  { id: 2, title: 'The Alchemist', author: 'Paulo Coelho', genre: 'Fiction', price: 299, rating: 4.5, pages: 208, year: 1988, isbn: '9780062315007', c: ['#e9c46a', '#9b2226'], desc: 'A shepherd boy follows a recurring dream across the desert in search of treasure, and of himself.' },
  { id: 3, title: "Harry Potter and the Sorcerer's Stone", author: 'J.K. Rowling', genre: 'Fantasy', price: 399, rating: 4.9, pages: 309, year: 1997, isbn: '9780590353427', c: ['#7b2cbf', '#240046'], badge: 'Fan favourite', desc: 'An orphan discovers on his eleventh birthday that he is a wizard, and that Hogwarts is waiting.' },
  { id: 4, title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy', price: 449, rating: 4.8, pages: 310, year: 1937, isbn: '9780547928227', c: ['#52b788', '#1b4332'], desc: 'Bilbo Baggins leaves his cosy hole in the ground to join thirteen dwarves and a wizard on a dragon quest.' },
  { id: 5, title: '1984', author: 'George Orwell', genre: 'Classics', price: 249, rating: 4.7, pages: 328, year: 1949, isbn: '9780451524935', c: ['#d62828', '#000814'], desc: 'In a world of constant surveillance, one clerk dares to think for himself. A chilling classic about truth and power.' },
  { id: 6, title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Classics', price: 229, rating: 4.6, pages: 279, year: 1813, isbn: '9780141439518', c: ['#ffafcc', '#7209b7'], desc: 'Elizabeth Bennet and the proud Mr Darcy trade wit, misjudgements and slow-burning romance.' },
  { id: 7, title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'History', price: 549, rating: 4.6, pages: 443, year: 2011, isbn: '9780062316110', c: ['#e76f51', '#264653'], badge: 'Top pick', desc: 'A sweeping history of humankind, from the first stone tools to the age of algorithms.' },
  { id: 8, title: 'The Psychology of Money', author: 'Morgan Housel', genre: 'Business', price: 399, rating: 4.7, pages: 256, year: 2020, isbn: '9780857197689', c: ['#2a9d8f', '#073b4c'], badge: 'Staff pick', desc: 'Nineteen short stories showing that how you behave with money matters more than how much you know.' },
  { id: 9, title: 'Dune', author: 'Frank Herbert', genre: 'Sci-Fi', price: 479, rating: 4.7, pages: 688, year: 1965, isbn: '9780441172719', c: ['#f77f00', '#3d2c8d'], badge: 'Classic', desc: 'On the desert planet Arrakis, a young heir is pulled into a war over the universe’s most precious resource.' },
  { id: 10, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Classics', price: 199, rating: 4.4, pages: 180, year: 1925, isbn: '9780743273565', c: ['#00b4d8', '#03045e'], desc: 'Jazz, glitter and longing on Long Island, as a mysterious millionaire chases a dream that keeps moving.' },
  { id: 11, title: 'To Kill a Mockingbird', author: 'Harper Lee', genre: 'Classics', price: 299, rating: 4.8, pages: 336, year: 1960, isbn: '9780061120084', c: ['#8ecae6', '#023047'], desc: 'Seen through a child’s eyes, a small Alabama town faces prejudice, courage and conscience.' },
  { id: 12, title: 'Rich Dad Poor Dad', author: 'Robert T. Kiyosaki', genre: 'Business', price: 349, rating: 4.5, pages: 336, year: 1997, isbn: '9781612680194', c: ['#6a994e', '#386641'], desc: 'Two father figures, two views of money. A popular primer on assets, income and financial mindset.' },
  { id: 13, title: 'The Da Vinci Code', author: 'Dan Brown', genre: 'Thriller', price: 349, rating: 4.2, pages: 489, year: 2003, isbn: '9780307474278', c: ['#b08968', '#1d1d1d'], desc: 'A murder in the Louvre sets a symbologist racing through Europe after a secret hidden in famous art.' },
  { id: 14, title: 'Deep Work', author: 'Cal Newport', genre: 'Self-Help', price: 429, rating: 4.6, pages: 304, year: 2016, isbn: '9781455586691', c: ['#4361ee', '#10002b'], desc: 'Why focused, distraction-free effort is becoming rare and valuable, and how to train for it.' },
  { id: 15, title: 'Ikigai', author: 'Héctor García & Francesc Miralles', genre: 'Self-Help', price: 299, rating: 4.3, pages: 208, year: 2016, isbn: '9780143130727', c: ['#ff758f', '#590d22'], desc: 'The Japanese idea of a reason for being, explored through the long, happy lives of Okinawa’s residents.' },
  { id: 16, title: 'The White Tiger', author: 'Aravind Adiga', genre: 'Fiction', price: 329, rating: 4.4, pages: 321, year: 2008, isbn: '9781416562603', c: ['#ffb703', '#000000'], desc: 'A darkly funny, sharp-edged tale of a village boy who climbs to the top of modern India by any means.' },
  { id: 17, title: 'It Ends with Us', author: 'Colleen Hoover', genre: 'Romance', price: 349, rating: 4.4, pages: 384, year: 2016, isbn: '9781501110368', c: ['#f4a6c0', '#6a1b4d'], badge: 'Trending', desc: 'A florist falls for a charming surgeon, and must face hard truths about love and the cycles we inherit.' },
  { id: 18, title: 'The Subtle Art of Not Giving a F*ck', author: 'Mark Manson', genre: 'Self-Help', price: 399, rating: 4.3, pages: 224, year: 2016, isbn: '9780062457714', c: ['#ff9f1c', '#2b2d42'], desc: 'A blunt, funny argument for choosing what you care about and letting the rest go.' },
  { id: 19, title: "Man's Search for Meaning", author: 'Viktor E. Frankl', genre: 'Self-Help', price: 279, rating: 4.7, pages: 165, year: 1946, isbn: '9780807014295', c: ['#8d99ae', '#2b2d42'], desc: 'A psychiatrist’s memoir of survival and the idea that purpose can carry us through anything.' },
  { id: 20, title: 'The Little Prince', author: 'Antoine de Saint-Exupéry', genre: 'Classics', price: 199, rating: 4.7, pages: 96, year: 1943, isbn: '9780156012195', c: ['#4cc9f0', '#3a0ca3'], desc: 'A pilot stranded in the desert meets a small traveller with big questions about love and grown-ups.' },
  { id: 21, title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', genre: 'Business', price: 499, rating: 4.2, pages: 499, year: 2011, isbn: '9780374533557', c: ['#ffd166', '#073b4c'], desc: 'A Nobel laureate maps the two systems of thought that drive our decisions, and where they go wrong.' },
  { id: 22, title: 'The Kite Runner', author: 'Khaled Hosseini', genre: 'Fiction', price: 349, rating: 4.6, pages: 371, year: 2003, isbn: '9781594631931', c: ['#e76f51', '#1d3557'], desc: 'A story of friendship, betrayal and redemption that stretches from Kabul to California.' },
  { id: 23, title: 'Where the Crawdads Sing', author: 'Delia Owens', genre: 'Fiction', price: 379, rating: 4.5, pages: 384, year: 2018, isbn: '9780735219090', c: ['#2a9d8f', '#0b3d2e'], desc: 'A girl raised alone in the marshes becomes the centre of a small-town mystery.' },
  { id: 24, title: 'Percy Jackson: The Lightning Thief', author: 'Rick Riordan', genre: 'Young Adult', price: 349, rating: 4.6, pages: 377, year: 2005, isbn: '9780786838653', c: ['#00b4d8', '#023e8a'], desc: 'A twelve-year-old discovers he is the son of a Greek god and is accused of stealing Zeus’s lightning bolt.' },
  { id: 25, title: 'The Hunger Games', author: 'Suzanne Collins', genre: 'Young Adult', price: 329, rating: 4.5, pages: 374, year: 2008, isbn: '9780439023528', c: ['#f77f00', '#161a1d'], desc: 'In a nation that stages a deadly annual contest, a teenager volunteers to take her sister’s place.' },
  { id: 26, title: 'Gone Girl', author: 'Gillian Flynn', genre: 'Thriller', price: 389, rating: 4.1, pages: 432, year: 2012, isbn: '9780307588371', c: ['#adb5bd', '#212529'], desc: 'On their fifth anniversary, a wife vanishes, and her husband becomes the prime suspect.' },
  { id: 27, title: 'Murder on the Orient Express', author: 'Agatha Christie', genre: 'Thriller', price: 299, rating: 4.4, pages: 288, year: 1934, isbn: '9780062693662', c: ['#9b2226', '#3d0e0f'], desc: 'Snowed in on a luxury train, detective Poirot must unmask a killer among the passengers.' },
  { id: 28, title: 'The Midnight Library', author: 'Matt Haig', genre: 'Fiction', price: 379, rating: 4.3, pages: 304, year: 2020, isbn: '9780525559474', c: ['#7209b7', '#10002b'], desc: 'Between life and death sits a library of every life you could have lived. Which one will you choose?' },
  { id: 29, title: 'Project Hail Mary', author: 'Andy Weir', genre: 'Sci-Fi', price: 499, rating: 4.8, pages: 496, year: 2021, isbn: '9780593135204', c: ['#00f5d4', '#001219'], badge: 'Must read', desc: 'A lone astronaut wakes with no memory and a mission that could save Earth.' },
  { id: 30, title: 'Zero to One', author: 'Peter Thiel', genre: 'Business', price: 399, rating: 4.2, pages: 224, year: 2014, isbn: '9780804139298', c: ['#f4f1de', '#3d405b'], desc: 'Notes on startups and how to build companies that create something genuinely new.' },
  { id: 31, title: 'The Silent Patient', author: 'Alex Michaelides', genre: 'Thriller', price: 349, rating: 4.2, pages: 336, year: 2019, isbn: '9781250301697', c: ['#6c757d', '#0d1b2a'], desc: 'A famous painter shoots her husband and then never speaks again. A therapist is determined to find out why.' },
  { id: 32, title: 'Me Before You', author: 'Jojo Moyes', genre: 'Romance', price: 379, rating: 4.3, pages: 369, year: 2012, isbn: '9780143124542', c: ['#ffc8dd', '#bc4b6c'], desc: 'A cheerful carer and a man who has given up on life change each other in unexpected ways.' },
]

export const GENRE_ICONS = { Fantasy: 'bi-magic', 'Sci-Fi': 'bi-rocket-takeoff', Classics: 'bi-bank', Fiction: 'bi-book', Thriller: 'bi-incognito', Romance: 'bi-balloon-heart', 'Self-Help': 'bi-lightbulb', Business: 'bi-briefcase', History: 'bi-hourglass-split', 'Young Adult': 'bi-stars' }

// 68 more real books so every category has exactly 10.
// [title, author, genre, price, rating, pages, year, isbn, description]
const MORE = [
  ['The Fellowship of the Ring', 'J.R.R. Tolkien', 'Fantasy', 449, 4.8, 432, 1954, '9780547928210', 'A quiet hobbit inherits a ring of terrible power and sets out with eight companions to destroy it.'],
  ['A Game of Thrones', 'George R.R. Martin', 'Fantasy', 499, 4.7, 694, 1996, '9780553593716', 'Noble families scheme for the Iron Throne while an ancient threat stirs beyond the Wall.'],
  ['The Name of the Wind', 'Patrick Rothfuss', 'Fantasy', 479, 4.6, 662, 2007, '9780756404741', 'A legend recounts how an orphan became a gifted magician and a notorious name.'],
  ['Harry Potter and the Chamber of Secrets', 'J.K. Rowling', 'Fantasy', 399, 4.7, 341, 1998, '9780439064873', 'Harry’s second year at Hogwarts brings whispers, warnings and a hidden chamber.'],
  ['The Lion, the Witch and the Wardrobe', 'C.S. Lewis', 'Fantasy', 299, 4.6, 208, 1950, '9780064404990', 'Four siblings step through a wardrobe into Narnia, a land locked in endless winter.'],
  ['The Way of Kings', 'Brandon Sanderson', 'Fantasy', 549, 4.8, 1007, 2010, '9780765326355', 'On a storm-lashed world, a soldier, a scholar and a prince are drawn into an ancient war.'],
  ['Mistborn: The Final Empire', 'Brandon Sanderson', 'Fantasy', 449, 4.7, 541, 2006, '9780765350381', 'A street thief with a secret gift joins a crew plotting to topple an immortal emperor.'],
  ['Harry Potter and the Prisoner of Azkaban', 'J.K. Rowling', 'Fantasy', 399, 4.8, 435, 1999, '9780439136365', 'A notorious prisoner escapes and Harry learns a darker truth about his family’s past.'],
  ["Ender's Game", 'Orson Scott Card', 'Sci-Fi', 349, 4.5, 324, 1985, '9780812550702', 'A gifted child is trained at a space battle school to command humanity’s fleet.'],
  ["The Hitchhiker's Guide to the Galaxy", 'Douglas Adams', 'Sci-Fi', 299, 4.4, 224, 1979, '9780345391803', 'Moments before Earth is demolished, an ordinary man hitches a ride across a very silly universe.'],
  ['Foundation', 'Isaac Asimov', 'Sci-Fi', 349, 4.3, 255, 1951, '9780553293357', 'A mathematician predicts the fall of the galactic empire and plans to shorten the dark age after it.'],
  ['Fahrenheit 451', 'Ray Bradbury', 'Sci-Fi', 279, 4.3, 249, 1953, '9781451673319', 'In a future where books are burned, a fireman begins to question his work.'],
  ['Brave New World', 'Aldous Huxley', 'Sci-Fi', 299, 4.3, 268, 1932, '9780060850524', 'A polished, engineered society hides the cost of its comfort and conformity.'],
  ['The Martian', 'Andy Weir', 'Sci-Fi', 399, 4.7, 369, 2011, '9780553418026', 'Stranded alone on Mars, an astronaut must science his way to survival.'],
  ['Ready Player One', 'Ernest Cline', 'Sci-Fi', 399, 4.3, 374, 2011, '9780307887436', 'In a bleak future, a teenager hunts for an Easter egg hidden inside a vast virtual world.'],
  ['The Three-Body Problem', 'Cixin Liu', 'Sci-Fi', 449, 4.1, 400, 2008, '9780765382030', 'A secret military project and a strange online game point to contact with an alien civilisation.'],
  ['Jane Eyre', 'Charlotte Brontë', 'Classics', 249, 4.5, 532, 1847, '9780141441146', 'An orphaned governess finds love and a dark secret at Thornfield Hall.'],
  ['Wuthering Heights', 'Emily Brontë', 'Classics', 229, 4.1, 416, 1847, '9780141439556', 'A wild passion on the Yorkshire moors turns into a generations-long feud.'],
  ['Frankenstein', 'Mary Shelley', 'Classics', 199, 4.2, 166, 1818, '9780486282114', 'A young scientist creates life, then has to face what he has made.'],
  ['Animal Farm', 'George Orwell', 'Classics', 199, 4.5, 112, 1945, '9780451526342', 'The animals overthrow their farmer, but the revolution soon bends toward tyranny.'],
  ['The Catcher in the Rye', 'J.D. Salinger', 'Classics', 279, 4.0, 277, 1951, '9780316769488', 'A restless teenager wanders New York after being expelled from school.'],
  ['Life of Pi', 'Yann Martel', 'Fiction', 349, 4.2, 326, 2001, '9780156027328', 'A boy survives a shipwreck on a lifeboat with a Bengal tiger, and tells a story hard to believe.'],
  ['The Book Thief', 'Markus Zusak', 'Fiction', 379, 4.7, 552, 2005, '9780375842207', 'Narrated by Death, a young girl in Nazi Germany finds comfort in stolen books.'],
  ['A Thousand Splendid Suns', 'Khaled Hosseini', 'Fiction', 379, 4.6, 372, 2007, '9781594483851', 'Two Afghan women, bound by war and circumstance, forge an unlikely bond.'],
  ['The God of Small Things', 'Arundhati Roy', 'Fiction', 399, 4.0, 321, 1997, '9780812979657', 'Twins in Kerala carry the weight of a family secret and a forbidden love.'],
  ['Normal People', 'Sally Rooney', 'Fiction', 349, 3.9, 266, 2018, '9781984822185', 'Two classmates drift in and out of each other’s lives through school and university.'],
  ['The Girl with the Dragon Tattoo', 'Stieg Larsson', 'Thriller', 399, 4.1, 672, 2005, '9780307454546', 'A journalist and a brilliant hacker investigate a decades-old disappearance.'],
  ['And Then There Were None', 'Agatha Christie', 'Thriller', 299, 4.7, 272, 1939, '9780062073488', 'Ten strangers on an island are accused of past crimes, then picked off one by one.'],
  ['Angels & Demons', 'Dan Brown', 'Thriller', 379, 4.0, 616, 2000, '9781416524793', 'A symbologist races across Rome to stop a secret society’s threat to the Vatican.'],
  ['The Girl on the Train', 'Paula Hawkins', 'Thriller', 349, 3.9, 395, 2015, '9781594634024', 'A daily commuter becomes entangled in a missing-person case she thinks she witnessed.'],
  ['Big Little Lies', 'Liane Moriarty', 'Thriller', 379, 4.3, 460, 2014, '9780425274866', 'Playground politics, secrets and one shocking night at a school trivia event.'],
  ['Sharp Objects', 'Gillian Flynn', 'Thriller', 329, 4.0, 254, 2006, '9780307341556', 'A reporter returns to her hometown to cover a murder and confronts her own past.'],
  ['The Notebook', 'Nicholas Sparks', 'Romance', 299, 4.1, 214, 1996, '9780446605236', 'A tender story of a couple who fall in love across class lines and across a lifetime.'],
  ['Outlander', 'Diana Gabaldon', 'Romance', 499, 4.3, 850, 1991, '9780440212560', 'A nurse is swept back to 1743 Scotland and into a dangerous, passionate new life.'],
  ['Red, White & Royal Blue', 'Casey McQuiston', 'Romance', 399, 4.3, 421, 2019, '9781250316776', 'The First Son and a British prince go from rivals to something much more.'],
  ['The Love Hypothesis', 'Ali Hazelwood', 'Romance', 379, 4.2, 384, 2021, '9780593336823', 'A PhD student fake-dates a famous professor, and the experiment gets complicated.'],
  ['Beach Read', 'Emily Henry', 'Romance', 379, 4.1, 384, 2020, '9781984806734', 'Two rival writers swap genres for a summer and discover unexpected chemistry.'],
  ['Book Lovers', 'Emily Henry', 'Romance', 379, 4.2, 377, 2022, '9780593334836', 'A sharp literary agent and a brooding editor keep meeting in a small mountain town.'],
  ['Ugly Love', 'Colleen Hoover', 'Romance', 349, 4.3, 335, 2014, '9781476753188', 'A nurse and a pilot agree to no strings, until feelings refuse to follow the rules.'],
  ["The Time Traveler's Wife", 'Audrey Niffenegger', 'Romance', 399, 4.0, 536, 2003, '9780156029438', 'A librarian marries a man who involuntarily slips through time.'],
  ['The 7 Habits of Highly Effective People', 'Stephen R. Covey', 'Self-Help', 449, 4.4, 372, 1989, '9781982137274', 'Seven principles for building personal and professional effectiveness from the inside out.'],
  ['How to Win Friends and Influence People', 'Dale Carnegie', 'Self-Help', 299, 4.4, 288, 1936, '9780671027032', 'Timeless advice on connecting with people, handling disagreements and earning goodwill.'],
  ['The Power of Now', 'Eckhart Tolle', 'Self-Help', 349, 4.2, 236, 1997, '9781577314806', 'A guide to living in the present moment and loosening the grip of anxious thinking.'],
  ['Mindset', 'Carol S. Dweck', 'Self-Help', 399, 4.3, 276, 2006, '9780345472328', 'How believing that abilities can grow shapes learning, relationships and success.'],
  ['Think and Grow Rich', 'Napoleon Hill', 'Self-Help', 249, 4.2, 238, 1937, '9781585424337', 'A classic on goals, persistence and the mindset behind financial success.'],
  ['The Lean Startup', 'Eric Ries', 'Business', 449, 4.1, 336, 2011, '9780307887894', 'Build, measure, learn: a method for launching products with less waste.'],
  ['Good to Great', 'Jim Collins', 'Business', 499, 4.1, 320, 2001, '9780066620992', 'A research-driven look at why some companies make the leap and sustain it.'],
  ['The Intelligent Investor', 'Benjamin Graham', 'Business', 549, 4.3, 640, 1949, '9780060555665', 'The foundational guide to value investing and keeping emotion out of money decisions.'],
  ['Never Split the Difference', 'Chris Voss', 'Business', 449, 4.6, 288, 2016, '9780062407801', 'A former FBI negotiator shares tactics that work in business and everyday life.'],
  ['Start with Why', 'Simon Sinek', 'Business', 399, 4.1, 256, 2009, '9781591846444', 'Why great leaders and organisations inspire others by starting with purpose.'],
  ['Rework', 'Jason Fried', 'Business', 349, 4.0, 288, 2010, '9780307463746', 'A short, contrarian playbook for running a leaner, calmer business.'],
  ['Guns, Germs, and Steel', 'Jared Diamond', 'History', 499, 4.0, 528, 1997, '9780393317558', 'Why some civilisations rose to dominate others, traced through geography and biology.'],
  ["A People's History of the United States", 'Howard Zinn', 'History', 549, 4.1, 729, 1980, '9780062397348', 'American history told from the point of view of workers, women and the marginalised.'],
  ['The Diary of a Young Girl', 'Anne Frank', 'History', 249, 4.6, 283, 1947, '9780553296983', 'A teenager’s intimate diary, written while hiding from persecution in Amsterdam.'],
  ['Homo Deus', 'Yuval Noah Harari', 'History', 499, 4.2, 450, 2015, '9780062464316', 'A look at where humanity might go next as technology rewrites what it means to be human.'],
  ['The Silk Roads', 'Peter Frankopan', 'History', 549, 4.3, 636, 2015, '9781101912379', 'World history reimagined with the trade routes of Central Asia at its heart.'],
  ['SPQR', 'Mary Beard', 'History', 499, 4.1, 608, 2015, '9781631491252', 'A fresh, lively history of ancient Rome and the people who built it.'],
  ['The Discovery of India', 'Jawaharlal Nehru', 'History', 399, 4.3, 584, 1946, '9780143031031', 'Nehru’s reflections on India’s past, culture and the idea of the nation.'],
  ['India After Gandhi', 'Ramachandra Guha', 'History', 599, 4.5, 900, 2007, '9780060958589', 'The history of the world’s largest democracy since independence.'],
  ['The Guns of August', 'Barbara W. Tuchman', 'History', 499, 4.4, 511, 1962, '9780345476098', 'The gripping story of the first month of the First World War.'],
  ['The Fault in Our Stars', 'John Green', 'Young Adult', 349, 4.2, 313, 2012, '9780142424179', 'Two teenagers meet in a cancer support group and fall into a witty, heartbreaking love story.'],
  ['Twilight', 'Stephenie Meyer', 'Young Adult', 349, 3.7, 498, 2005, '9780316015844', 'A teenager moves to a rainy town and falls for a mysterious classmate.'],
  ['Divergent', 'Veronica Roth', 'Young Adult', 329, 4.2, 487, 2011, '9780062024039', 'In a society split into factions, a girl discovers she doesn’t fit into just one.'],
  ['The Giver', 'Lois Lowry', 'Young Adult', 299, 4.1, 240, 1993, '9780544336261', 'A boy in a seemingly perfect community is chosen to carry its memories.'],
  ['Wonder', 'R.J. Palacio', 'Young Adult', 349, 4.6, 315, 2012, '9780375869020', 'A boy with a facial difference starts school and changes everyone around him.'],
  ['The Maze Runner', 'James Dashner', 'Young Adult', 329, 4.0, 375, 2009, '9780385737951', 'A boy wakes in a giant maze with no memory and a group who cannot escape.'],
  ['Holes', 'Louis Sachar', 'Young Adult', 299, 4.1, 233, 1998, '9780440414803', 'Sent to a camp where boys dig holes all day, Stanley uncovers a buried history.'],
  ['Catching Fire', 'Suzanne Collins', 'Young Adult', 329, 4.4, 391, 2009, '9780439023498', 'After winning, Katniss finds the Capitol is not finished with her.'],
]
const PAL = [['#e76f51', '#264653'], ['#2a9d8f', '#073b4c'], ['#f4a261', '#3d405b'], ['#8338ec', '#240046'], ['#ff6b6b', '#4a1942'], ['#4cc9f0', '#3a0ca3'], ['#ffd166', '#6a040f'], ['#06d6a0', '#073b4c'], ['#f72585', '#3a0ca3'], ['#90be6d', '#1b4332'], ['#ff9f1c', '#2b2d42'], ['#a8dadc', '#1d3557']]
MORE.forEach((t, i) => RAW.push({ id: 33 + i, title: t[0], author: t[1], genre: t[2], price: t[3], rating: t[4], pages: t[5], year: t[6], isbn: t[7], c: PAL[i % PAL.length], desc: t[8] }))


const PUBS = ['Penguin', 'HarperCollins', 'Hachette', 'Bloomsbury', 'Scholastic', 'Simon & Schuster']
// Flash-sale multipliers (price is lowered while the sale runs)
export const FLASH = { 9: 0.85, 29: 0.88, 21: 0.8, 1: 0.9 }
export const BOOKS = RAW.map((b) => ({ ...b, stock: b.id === 13 ? 0 : b.id % 9 === 3 ? 4 : 6 + ((b.id * 7) % 30), sold: 180 + ((b.id * 137) % 1900), publisher: PUBS[b.id % PUBS.length], formats: ['Paperback', 'Hardcover'] }))
export const FORMATS = ['Paperback', 'Hardcover']
const base = (b, f) => (f === 'Hardcover' ? Math.round((b.price * 1.4) / 10) * 10 : b.price)
export const priceOf = (b, f = 'Paperback') => Math.round(base(b, f) * (FLASH[b.id] || 1))
export const mrpOf = (b, f = 'Paperback') => Math.round((base(b, f) * 1.25) / 10) * 10
export const mrp = (b) => mrpOf(b)
export const offPct = (b, f) => Math.round((1 - priceOf(b, f) / mrpOf(b, f)) * 100)

export const AUTHORS = Object.values(BOOKS.reduce((m, b) => { (m[b.author] ||= { name: b.author, books: [] }).books.push(b); return m }, {}))
  .map((a) => ({ ...a, avg: a.books.reduce((s, b) => s + b.rating, 0) / a.books.length })).sort((a, b) => b.avg - a.avg)

export const inr = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)
