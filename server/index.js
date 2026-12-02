import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 5001

app.use(cors())
app.use(express.json())

const unsplash = (id, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`

const images = {
  hero: unsplash('photo-1470225620780-dba8ba36b745', 1920),
  studio: unsplash('photo-1598488035139-bdbb2231ce04'),
  studioAlt: unsplash('photo-1590602847861-f357a9332bbc'),
  mic: unsplash('photo-1478737270239-2f02b77fc618'),
  concert: unsplash('photo-1501386761578-eac5c94b800a'),
  concertAlt: unsplash('photo-1493225457124-a3eb161ffa5f'),
  headphones: unsplash('photo-1505740420928-5e560c06d30e'),
  vinyl: unsplash('photo-1461360228754-6e81c478b882'),
  coffee: unsplash('photo-1442512595331-e89e73853f31'),
  art: unsplash('photo-1513364776144-60967b0f800f'),
  books: unsplash('photo-1512820790803-83ca734da794'),
  campus: unsplash('photo-1541339907198-e08756dedf3f'),
  students: unsplash('photo-1523240795612-9a054b0db644'),
  thrift: unsplash('photo-1441986300917-64674bd600d8'),
  food: unsplash('photo-1504674900247-0877df9cc836'),
  night: unsplash('photo-1470229722913-7c0e2dbbafd3'),
  crowd: unsplash('photo-1506157786151-b8491531f063'),
  team: unsplash('photo-1556761175-b413da4baf72'),
  podcastStudio: unsplash('photo-1598387993441-a364f854c3e1'),
  podcastTalk: unsplash('photo-1589903308904-1010c2294adc'),
  podcastMic: unsplash('photo-1611339555312-e607c8352fd7'),
  podcastDesk: unsplash('photo-1593697821252-0c9137d9fc45'),
  podcastPeople: unsplash('photo-1623039405147-547794f92e9e'),
  podcastCrowd: unsplash('photo-1516280440614-37939bbacd81'),
}

const people = {
  alya: unsplash('photo-1494790108377-be9c29b29330', 400),
  rafi: unsplash('photo-1500648767791-00dcc994a43e', 400),
  nadia: unsplash('photo-1534528741775-53994a69daeb', 400),
  bima: unsplash('photo-1507003211169-0a1dd7228f2d', 400),
  citra: unsplash('photo-1517841905240-472988babdf9', 400),
  maya: unsplash('photo-1524504388940-b1c1722653e1', 400),
  dewi: unsplash('photo-1488426862026-3ee34a7d66df', 400),
  kevin: unsplash('photo-1519085360753-af0119f7cbe7', 400),
  sinta: unsplash('photo-1531123897727-8f129e1688ce', 400),
  fajar: unsplash('photo-1506794778202-cad84cf45f1d', 400),
  ivan: unsplash('photo-1535713875002-d1d0cf377fde', 400),
  dimas: unsplash('photo-1531427186611-ecfd6d936c79', 400),
  anisa: unsplash('photo-1544005313-94ddf0286df2', 400),
  yoga: unsplash('photo-1527980965255-d3b416303d12', 400),
  tika: unsplash('photo-1544725176-7c40e5a71c5e', 400),
  joko: unsplash('photo-1560250097-0b93528c311a', 400),
  bella: unsplash('photo-1529626455594-4ff0802cfb7e', 400),
  reza: unsplash('photo-1472099645785-5658abf4ff4e', 400),
  nina: unsplash('photo-1487412720507-e7ab37603c6f', 400),
  adi: unsplash('photo-1507003211169-0a1dd7228f2d', 400),
}

const STREAM_URL = 'https://ice1.somafm.com/groovesalad-128-mp3'
const SAMPLE_ONE = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
const SAMPLE_TWO = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

const station = {
  name: 'CampusWave 107.7 FM',
  shortName: 'CampusWave',
  frequency: '107.7 FM',
  tagline: "It's You, It's Music, It's Campus Culture",
  description:
    'A student-run radio station broadcasting live from the heart of campus. We play independent music, tell campus stories, and make room for every voice in the room.',
  streamUrl: STREAM_URL,
  heroImage: images.hero,
  aboutImage: images.campus,
  address:
    'Student Activity Center, 2nd Floor, CampusWave Studio, Jl. Kampus Raya No. 107, Jakarta 10110, Indonesia',
  phone: '+62 21 555 1077',
  email: 'hello@campuswave.fm',
  hours: '24/7',
  founded: 2019,
  city: 'Jakarta, Indonesia',
  socials: [
    { label: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com' },
    { label: 'X', icon: 'twitter', url: 'https://www.x.com' },
    { label: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com' },
    { label: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com' },
  ],
  stats: [
    { label: 'Years on air', value: '7' },
    { label: 'Weekly lineups', value: '5' },
    { label: 'Student voices', value: '20+' },
    { label: 'Monthly listeners', value: '10k+' },
  ],
  vision:
    'To be the heartbeat of campus culture — a station where every student can hear themselves, discover new music, and find community.',
  mission: [
    'Amplify student voices and stories with curiosity and care.',
    'Champion local and independent music.',
    'Create hands-on learning spaces for future media makers.',
    'Make campus culture accessible to everyone, everywhere.',
    'Keep the airwaves warm, welcoming, and a little unpredictable.',
  ],
  divisions: [
    { name: 'Partnership', email: 'partnerships@campuswave.fm' },
    { name: 'Media Affairs', email: 'media@campuswave.fm' },
    { name: 'Public Relations', email: 'pr@campuswave.fm' },
    { name: 'Music Inquiries', email: 'music@campuswave.fm' },
  ],
}

const overnightShow = (day) => ({
  id: `overnight-${day.toLowerCase()}`,
  day,
  start: '00:00',
  end: '06:00',
  title: 'Overnight Wave',
  host: 'CampusWave Automation',
  hostRole: 'Non-stop music',
  hostImage: images.studio,
  category: 'Automation',
  image: images.night,
  description:
    'A seamless blend of lo-fi, ambient, and slow-burning indie tracks to carry the campus through the night.',
})

const schedules = [
  {
    day: 'Monday',
    shows: [
      overnightShow('Monday'),
      {
        id: 'morning-wave',
        day: 'Monday',
        start: '06:00',
        end: '10:00',
        title: 'Morning Wave',
        host: 'Alya Pradita',
        hostRole: 'Program Director & Morning Host',
        hostImage: people.alya,
        category: 'Morning Show',
        image: images.studio,
        description:
          'Wake up gently with soft indie, campus headlines, and the small stories that start the week.',
      },
      {
        id: 'campus-buzz',
        day: 'Monday',
        start: '10:00',
        end: '14:00',
        title: 'Campus Buzz',
        host: 'Rafi Mahendra',
        hostRole: 'News & Talk Lead',
        hostImage: people.rafi,
        category: 'Talk & News',
        image: images.studioAlt,
        description:
          'The conversations everyone is having, plus student voices, quick interviews, and a mid-morning reset.',
      },
      {
        id: 'lunch-break-mix',
        day: 'Monday',
        start: '14:00',
        end: '18:00',
        title: 'Lunch Break Mix',
        host: 'Nadia Kusuma',
        hostRole: 'Music Curator',
        hostImage: people.nadia,
        category: 'Music',
        image: images.headphones,
        description:
          'A bright, easygoing mix of new releases and campus favourites curated for the long afternoon stretch.',
      },
      {
        id: 'drive-time',
        day: 'Monday',
        start: '18:00',
        end: '24:00',
        title: 'Drive Time 107.7',
        host: 'Bima Saputra',
        hostRole: 'Community Host',
        hostImage: people.bima,
        category: 'Drive',
        image: images.crowd,
        description:
          'Big choruses, local bands, and lively shoutouts to close out the day and send you home on a high.',
      },
    ],
  },
  {
    day: 'Tuesday',
    shows: [
      overnightShow('Tuesday'),
      {
        id: 'sunrise-sessions',
        day: 'Tuesday',
        start: '06:00',
        end: '10:00',
        title: 'Sunrise Sessions',
        host: 'Dewi Anjani',
        hostRole: 'Morning Host',
        hostImage: people.dewi,
        category: 'Morning Show',
        image: images.concert,
        description:
          'Acoustic guitars, warm harmonies, and a calm start for early classes and slower mornings.',
      },
      {
        id: 'the-study-room',
        day: 'Tuesday',
        start: '10:00',
        end: '14:00',
        title: 'The Study Room',
        host: 'Kevin Wijaya',
        hostRole: 'Talk Host',
        hostImage: people.kevin,
        category: 'Talk & News',
        image: images.books,
        description:
          'Focus-friendly soundtracks and honest conversations about study habits, deadlines, and student life.',
      },
      {
        id: 'midday-mosaic',
        day: 'Tuesday',
        start: '14:00',
        end: '18:00',
        title: 'Midday Mosaic',
        host: 'Sinta Maharani',
        hostRole: 'Music Curator',
        hostImage: people.sinta,
        category: 'Music',
        image: images.vinyl,
        description:
          'A patchwork of genres and eras, connected by the stories behind the songs you keep coming back to.',
      },
      {
        id: 'acoustic-after-dark',
        day: 'Tuesday',
        start: '18:00',
        end: '24:00',
        title: 'Acoustic After Dark',
        host: 'Maya Sari',
        hostRole: 'Podcast Producer & Evening Host',
        hostImage: people.maya,
        category: 'Late Night',
        image: images.mic,
        description:
          'Stripped-back performances, quiet favourites, and the kind of songs that sound better after sunset.',
      },
    ],
  },
  {
    day: 'Wednesday',
    shows: [
      overnightShow('Wednesday'),
      {
        id: 'wake-up-wave',
        day: 'Wednesday',
        start: '06:00',
        end: '10:00',
        title: 'Wake Up Wave',
        host: 'Rara Putri',
        hostRole: 'Morning Host',
        hostImage: people.citra,
        category: 'Morning Show',
        image: images.campus,
        description:
          'A sunny midweek lift with feel-good tracks, tiny pep talks, and everything you need before your first class.',
      },
      {
        id: 'campus-talks',
        day: 'Wednesday',
        start: '10:00',
        end: '14:00',
        title: 'Campus Talks',
        host: 'Fajar Nugraha',
        hostRole: 'Culture Editor & Talk Host',
        hostImage: people.fajar,
        category: 'Talk & News',
        image: images.art,
        description:
          'Long-form conversations about culture, creativity, and the people making campus a more interesting place.',
      },
      {
        id: 'global-groove',
        day: 'Wednesday',
        start: '14:00',
        end: '18:00',
        title: 'Global Groove',
        host: 'Ivan Susanto',
        hostRole: 'Music Curator',
        hostImage: people.ivan,
        category: 'Music',
        image: images.food,
        description:
          'Afrobeat, city pop, bossa nova, and beyond — a weekly passport for your ears with no layovers.',
      },
      {
        id: 'neon-nights',
        day: 'Wednesday',
        start: '18:00',
        end: '24:00',
        title: 'Neon Nights',
        host: 'Dimas Ardi',
        hostRole: 'Late-Night Host',
        hostImage: people.dimas,
        category: 'Late Night',
        image: images.concertAlt,
        description:
          'Synth-pop, electronic textures, and after-hours energy for the campus night owls.',
      },
    ],
  },
  {
    day: 'Thursday',
    shows: [
      overnightShow('Thursday'),
      {
        id: 'first-light',
        day: 'Thursday',
        start: '06:00',
        end: '10:00',
        title: 'First Light',
        host: 'Anisa Rahma',
        hostRole: 'Morning Host',
        hostImage: people.anisa,
        category: 'Morning Show',
        image: images.studioAlt,
        description:
          'A quiet, thoughtful start with ambient sounds, gentle news, and room to breathe before the day begins.',
      },
      {
        id: 'culture-club',
        day: 'Thursday',
        start: '10:00',
        end: '14:00',
        title: 'The Culture Club',
        host: 'Yoga Pratama',
        hostRole: 'Culture Host',
        hostImage: people.yoga,
        category: 'Talk & News',
        image: images.students,
        description:
          'Film, fashion, food, and campus trends — a playful look at what students are watching, wearing, and talking about.',
      },
      {
        id: 'throwback-noon',
        day: 'Thursday',
        start: '14:00',
        end: '18:00',
        title: 'Throwback Noon',
        host: 'Tika Sari',
        hostRole: 'Music Curator',
        hostImage: people.tika,
        category: 'Music',
        image: images.thrift,
        description:
          'One-hit wonders, forgotten favourites, and the songs that instantly take you back to a specific year.',
      },
      {
        id: 'vinyl-hour',
        day: 'Thursday',
        start: '18:00',
        end: '24:00',
        title: 'Vinyl Hour',
        host: 'Joko Santoso',
        hostRole: 'Vinyl Collector & Host',
        hostImage: people.joko,
        category: 'Late Night',
        image: images.vinyl,
        description:
          'Records played front to back, with the crackle left in. Bring a recommendation and join the listening room.',
      },
    ],
  },
  {
    day: 'Friday',
    shows: [
      overnightShow('Friday'),
      {
        id: 'friday-frequency',
        day: 'Friday',
        start: '06:00',
        end: '10:00',
        title: 'Friday Frequency',
        host: 'Bella Anjani',
        hostRole: 'Morning Host',
        hostImage: people.bella,
        category: 'Morning Show',
        image: images.crowd,
        description:
          'The week is almost done. Bright music, weekend recommendations, and a little extra energy in the studio.',
      },
      {
        id: 'campus-countdown',
        day: 'Friday',
        start: '10:00',
        end: '14:00',
        title: 'Campus Countdown',
        host: 'Reza Fahmi',
        hostRole: 'Chart Host',
        hostImage: people.reza,
        category: 'Music',
        image: images.concert,
        description:
          'The week’s most-requested tracks, student votes, and the songs that defined campus this week.',
      },
      {
        id: 'lunch-and-loud',
        day: 'Friday',
        start: '14:00',
        end: '18:00',
        title: 'Lunch & Loud',
        host: 'Nina Kartika',
        hostRole: 'Music Curator',
        hostImage: people.nina,
        category: 'Music',
        image: images.food,
        description:
          'High-energy lunchtime selections, new discoveries, and a standing invitation to turn the volume up.',
      },
      {
        id: 'weekend-kickoff',
        day: 'Friday',
        start: '18:00',
        end: '24:00',
        title: 'Weekend Kickoff',
        host: 'Adi Nugroho',
        hostRole: 'Weekend Host',
        hostImage: people.adi,
        category: 'Drive',
        image: images.team,
        description:
          'Party-starting favourites, shoutouts, and the official soundtrack to the beginning of the weekend.',
      },
    ],
  },
]

const articles = [
  {
    id: 'campus-art-week',
    title: 'Campus Art Week Turns the Student Center Into a Living Gallery',
    excerpt:
      'Paint, print, performance, and a little bit of beautiful chaos — here is what went down during five days of student-made art.',
    category: 'CULTURE',
    author: 'Nadia Kusuma',
    authorImage: people.nadia,
    date: '2026-11-24',
    readTime: '5 min read',
    image: images.art,
    content: [
      'For five days, the Student Center stopped being a place you walked through and became a place you wandered into. Campus Art Week covered every available wall with illustration, photography, textiles, and experimental printmaking from more than 80 student artists.',
      'The centrepiece was the Living Gallery: a rotating exhibition that changed every afternoon as students added new work, rearranged pieces, and invited visitors to leave handwritten notes beside their favourite pieces. By Friday, the notes had become an installation of their own.',
      'Workshops ran from cyanotype printing to zine-making, with queues stretching past the coffee stand. The radio team broadcast live from the lobby each afternoon, interviewing artists between sets and collecting audio postcards from visitors.',
      'If you missed it, the archive lives online and a smaller selection will travel to the library atrium next month. Keep an eye on CampusWave for dates, open calls, and the next wave of student work.',
    ],
  },
  {
    id: 'vinyl-revival',
    title: 'The Vinyl Revival Is Back on Campus — And It’s Loud',
    excerpt:
      'Record fairs, listening rooms, and a new generation of collectors are giving the campus a warm, crackly soundtrack.',
    category: 'ENTERTAINMENT',
    author: 'Rafi Mahendra',
    authorImage: people.rafi,
    date: '2026-11-21',
    readTime: '4 min read',
    image: images.vinyl,
    content: [
      'There is a particular sound that fills the student lounge on Thursday nights: the soft hiss before a needle drops, followed by a room full of people leaning in. The campus vinyl club has grown from six members to more than 120 in a single semester.',
      'Their monthly record fair now spills out of the lounge and onto the terrace, with students trading everything from city pop and jazz fusion to local punk and shoegaze. The rule is simple: bring something you love, leave with something you have never heard.',
      'The club also hosts listening sessions where albums are played front to back, phones face down. “It changes the way you listen,” says club organiser Laras Ayu. “You stop skipping. You sit with the record and let it surprise you.”',
      'CampusWave is partnering with the club for a monthly Vinyl Hour broadcast, featuring student picks and stories behind the records. Tune in, or better yet, bring a record and join the queue.',
    ],
  },
  {
    id: 'slow-mornings',
    title: 'A Student’s Guide to Slow Mornings (Without Missing Class)',
    excerpt:
      'You do not need a five-step routine or a sunrise hike. Sometimes a slow morning is just ten minutes of doing one thing at a time.',
    category: 'LIFESTYLE',
    author: 'Alya Pradita',
    authorImage: people.alya,
    date: '2026-11-18',
    readTime: '3 min read',
    image: images.coffee,
    content: [
      'The internet has made the slow morning look expensive: linen sheets, matcha, a journal with perfect handwriting. Real life is usually a little messier. The good news is that a calmer start does not require a complete lifestyle overhaul.',
      'Start with one small anchor. Make coffee without scrolling, eat breakfast at an actual table, or walk the long way to class. Ten minutes of undivided attention can change the tone of an entire day.',
      'Try a low-stakes morning soundtrack too. CampusWave’s Morning Wave runs from 6 to 10 a.m. with soft indie, campus news, and no shouting. It is designed to be background company, not another thing to keep up with.',
      'The goal is not productivity. The goal is arriving at your first class feeling like a person instead of a notification. Start small, repeat what works, and let the rest be optional.',
    ],
  },
  {
    id: 'behind-the-booth',
    title: 'Behind the Booth: How CampusWave Builds a Live Show',
    excerpt:
      'From the 6 a.m. run sheet to the final mic check, here is what it takes to put a student-run radio show on air.',
    category: 'CULTURE',
    author: 'Bima Saputra',
    authorImage: people.bima,
    date: '2026-11-15',
    readTime: '6 min read',
    image: images.studio,
    content: [
      'A live radio show looks effortless for exactly as long as you are listening. Behind the glass, there is a run sheet, a clock, a backup playlist, and at least three people quietly solving problems you will never hear.',
      'The morning team arrives before sunrise. The producer checks the stream, the host reviews the stories, and the social team queues clips for later. By the time the on-air light turns red, everyone knows what happens next — and what to do if it does not.',
      'Student hosts are trained on everything from mic technique to interview pacing, but the most important lesson is listening. “The best moments are not scripted,” says program director Alya Pradita. “They happen when you notice the room and follow it.”',
      'CampusWave is always looking for new voices. If you have a show idea, a story, or a playlist that deserves a slot, send it to the programming team. The booth is small, but the door is open.',
    ],
  },
  {
    id: 'local-bands-playlist',
    title: 'Five Local Bands You Need on Your Study Playlist',
    excerpt:
      'Gentle guitars, late-night synths, and one very good drum machine — meet the campus-adjacent acts on repeat in the studio.',
    category: 'ENTERTAINMENT',
    author: 'Citra Lestari',
    authorImage: people.citra,
    date: '2026-11-12',
    readTime: '4 min read',
    image: images.concertAlt,
    content: [
      'The local scene is having a moment. Between house shows, campus open mics, and a steady stream of bedroom recordings, there has never been a better time to build a playlist that sounds like your own city.',
      'Start with Paper Lanterns, whose warm, loop-based indie folk is perfect for long library sessions. Then try Soft Static, a three-piece that trades in dreamy guitar lines and unhurried drums.',
      'If you need a little momentum, queue Night Bus Radio for synth-pop with a pulse, or Low Tide Club for bass-forward instrumentals that make a walk across campus feel cinematic. For the final stretch, Rooftop Cinema offers hazy, slow-burning songs that fade out just when you need them to.',
      'All five acts have tracks in the CampusWave rotation, and several will appear on upcoming live sessions. Send us your own recommendations — the study playlist is always growing.',
    ],
  },
  {
    id: 'campus-clothing-swap',
    title: 'Thrift, Swap, Repeat: The Campus Sustainable Style Scene',
    excerpt:
      'A student-run clothing swap is proving that the most sustainable wardrobe is the one that already exists.',
    category: 'LIFESTYLE',
    author: 'Maya Sari',
    authorImage: people.maya,
    date: '2026-11-09',
    readTime: '4 min read',
    image: images.thrift,
    content: [
      'On the last Saturday of every month, the multipurpose room turns into a very organised kind of chaos: racks of jackets, piles of denim, and students carrying bags of clothes they no longer wear.',
      'The swap works on a simple points system. Bring clean, wearable pieces, receive points, and spend them on something new to you. Leftover items are donated to local shelters, and anything beyond repair goes to a textile recycling partner.',
      'The project started as a one-off event and now draws more than 200 students each month. Organisers say the best part is watching someone find a piece they would never have bought new. “Style is already here,” says volunteer Tika Sari. “We are just helping it move around.”',
      'The next swap is open to all students, staff, and alumni. Bring a friend, bring your old favourites, and leave with a story. Check the CampusWave community board for dates and donation guidelines.',
    ],
  },
]

const podcasts = [
  {
    id: 'podcast-ep-01',
    episode: '01',
    title: 'The First Wave: Welcome to CampusWave',
    description:
      'A quick tour of the station, the people behind the mics, and the music that keeps the studio moving. Start here if you are new to the wave.',
    host: 'Alya Pradita & Rafi Mahendra',
    hostImage: people.alya,
    date: '2026-11-20',
    duration: '34 min',
    image: images.podcastStudio,
    audioUrl: SAMPLE_ONE,
  },
  {
    id: 'podcast-ep-02',
    episode: '02',
    title: 'Navigating Freshman Year Like a Pro',
    description:
      'Upperclassmen share the small habits, big mistakes, and unexpected friendships that shaped their first year on campus.',
    host: 'Nadia Kusuma',
    hostImage: people.nadia,
    date: '2026-11-13',
    duration: '41 min',
    image: images.podcastTalk,
    audioUrl: SAMPLE_TWO,
  },
  {
    id: 'podcast-ep-03',
    episode: '03',
    title: 'Culture Shock: Finding Your People on Campus',
    description:
      'Clubs, communities, and quiet corners — a conversation about belonging, identity, and making a new place feel like home.',
    host: 'Citra Lestari',
    hostImage: people.citra,
    date: '2026-11-06',
    duration: '28 min',
    image: images.podcastPeople,
    audioUrl: SAMPLE_ONE,
  },
  {
    id: 'podcast-ep-04',
    episode: '04',
    title: 'The Sound of the City: Local Music Deep Dive',
    description:
      'We follow the trail from bedroom demos to packed house shows with three local artists and the people who book them.',
    host: 'Bima Saputra',
    hostImage: people.bima,
    date: '2026-10-30',
    duration: '46 min',
    image: images.podcastMic,
    audioUrl: SAMPLE_TWO,
  },
  {
    id: 'podcast-ep-05',
    episode: '05',
    title: 'Late Night Thoughts: Mental Health & Student Life',
    description:
      'A gentle, honest conversation about burnout, rest, and asking for help, with the campus counselling team.',
    host: 'Maya Sari',
    hostImage: people.maya,
    date: '2026-10-23',
    duration: '38 min',
    image: images.podcastDesk,
    audioUrl: SAMPLE_ONE,
  },
  {
    id: 'podcast-ep-06',
    episode: '06',
    title: 'Graduation Diaries: What We Wish We Knew',
    description:
      'Recent graduates look back on the lessons they learned too late, and the advice they would give their first-year selves.',
    host: 'Rafi Mahendra',
    hostImage: people.rafi,
    date: '2026-10-16',
    duration: '44 min',
    image: images.podcastCrowd,
    audioUrl: SAMPLE_TWO,
  },
]

const partners = [
  {
    id: 'kopi-kampus',
    name: 'Kopi Kampus',
    category: 'Food & Beverage',
    description: 'Fuel for early shows and late-night study sessions.',
    icon: 'coffee',
  },
  {
    id: 'nusantara-books',
    name: 'Nusantara Books',
    category: 'Bookstore',
    description: 'Independent books, zines, and quiet reading corners.',
    icon: 'book-open',
  },
  {
    id: 'loop-studio',
    name: 'Loop Studio',
    category: 'Creative Media',
    description: 'A student-friendly recording and content studio.',
    icon: 'headphones',
  },
  {
    id: 'green-ride',
    name: 'Green Ride',
    category: 'Campus Mobility',
    description: 'Shared bikes and low-emission campus commutes.',
    icon: 'bike',
  },
  {
    id: 'soundprint',
    name: 'Soundprint',
    category: 'Audio Gear',
    description: 'Headphones, cables, and gear for student creators.',
    icon: 'mic',
  },
  {
    id: 'the-study-spot',
    name: 'The Study Spot',
    category: 'Co-working',
    description: 'A calm space to focus, meet, and make things.',
    icon: 'laptop',
  },
]

const announcers = [
  {
    id: 'alya-pradita',
    name: 'Alya Pradita',
    role: 'Program Director & Morning Host',
    show: 'Morning Wave',
    image: people.alya,
    bio: 'Alya has been with CampusWave since the first broadcast. She built the station’s morning sound around soft indie, honest conversations, and the belief that a good show should feel like a friend in the room.',
  },
  {
    id: 'rafi-mahendra',
    name: 'Rafi Mahendra',
    role: 'News & Talk Lead',
    show: 'Campus Buzz',
    image: people.rafi,
    bio: 'Rafi turns campus headlines into conversations you actually want to stay for. He is usually carrying three notebooks and a very strong opinion about breakfast.',
  },
  {
    id: 'nadia-kusuma',
    name: 'Nadia Kusuma',
    role: 'Music Curator',
    show: 'Lunch Break Mix',
    image: people.nadia,
    bio: 'Nadia curates the station’s daytime sound and is responsible for most of the songs stuck in your head. Her rule: every playlist needs one song you have never heard before.',
  },
  {
    id: 'bima-saputra',
    name: 'Bima Saputra',
    role: 'Community & Drive Host',
    show: 'Drive Time 107.7',
    image: people.bima,
    bio: 'Bima is the voice of the afternoon commute and the person to call when you need a shoutout to land just right. He collects local band flyers and very long bike routes.',
  },
  {
    id: 'maya-sari',
    name: 'Maya Sari',
    role: 'Podcast Producer & Evening Host',
    show: 'Acoustic After Dark',
    image: people.maya,
    bio: 'Maya produces the U-Podcast series and hosts the station’s quietest hours. She believes the best interviews leave room for the pause.',
  },
  {
    id: 'fajar-nugraha',
    name: 'Fajar Nugraha',
    role: 'Culture Editor & Talk Host',
    show: 'Campus Talks',
    image: people.fajar,
    bio: 'Fajar covers the people and projects making campus more interesting. He is always looking for the story behind the poster on the noticeboard.',
  },
]

const requests = []

const toMinutes = (value) => {
  const [hours, minutes] = value.split(':').map(Number)
  return hours * 60 + minutes
}

const getNowPlaying = () => {
  const now = new Date()
  const weekday = now.toLocaleDateString('en-US', { weekday: 'long' })
  const activeDay = DAYS.includes(weekday) ? weekday : DAYS[0]
  const dayIndex = DAYS.indexOf(activeDay)
  const daySchedule = schedules[dayIndex]
  const shows = daySchedule.shows
  const minutes = now.getHours() * 60 + now.getMinutes()

  const currentIndex = shows.findIndex(
    (show) => minutes >= toMinutes(show.start) && minutes < toMinutes(show.end),
  )

  const currentShow = currentIndex >= 0 ? shows[currentIndex] : shows[shows.length - 1]
  const upcomingShow =
    currentIndex >= 0
      ? shows[currentIndex + 1] || schedules[(dayIndex + 1) % schedules.length].shows[0]
      : shows[0]

  return { activeDay, currentShow, upcomingShow }
}

app.get('/api/home', (req, res) => {
  const nowPlaying = getNowPlaying()
  res.json({
    station,
    ...nowPlaying,
    schedules,
    articles,
    podcasts,
    partners,
    announcers,
  })
})

app.get('/api/schedules', (req, res) => {
  res.json(schedules)
})

app.get('/api/articles', (req, res) => {
  res.json(articles)
})

app.get('/api/podcasts', (req, res) => {
  res.json(podcasts)
})

app.post('/api/requests', (req, res) => {
  const { sender, song, message } = req.body || {}

  if (!sender || !song) {
    return res.status(400).json({
      error: 'Please include your name and the song you want to hear.',
    })
  }

  const request = {
    id: requests.length + 1,
    sender: String(sender).trim(),
    song: String(song).trim(),
    message: message ? String(message).trim() : '',
    createdAt: new Date().toISOString(),
    status: 'received',
  }

  requests.push(request)

  res.status(201).json({
    success: true,
    message: 'Your request has landed at the studio. Keep listening!',
    request,
  })
})

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`CampusWave API running on http://localhost:${PORT}`)
  })
}

export default app
