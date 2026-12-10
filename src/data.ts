// All copy and data for the Elbtonwerk site lives here.
// Image slots are described by a code + caption so they can be swapped for real photos later.

export type Tint = [string, string]
export const T: Record<string, Tint> = {
  brick: ['#A15E4A', '#3B2622'],
  harbor: ['#7F8C95', '#2C3338'],
  oak: ['#B28C63', '#4A3524'],
  amber: ['#CC9C55', '#4D3418'],
  night: ['#454A5A', '#16171C'],
  sand: ['#CDBFA9', '#6E6152'],
  moss: ['#68775F', '#232A22'],
  steel: ['#A0A7AC', '#454A4F'],
  rust: ['#B86A40', '#4A2413'],
  fog: ['#C4C7C5', '#6F7574'],
  plum: ['#7D5A63', '#2A1C21'],
  sky: ['#8FA9C4', '#34465A'],
}

export const studio = {
  name: 'Elbtonwerk',
  street: 'Kehrwieder 12, Block P',
  city: '20457 Hamburg',
  district: 'Speicherstadt',
  phone: '+49 40 3861 2209',
  email: 'hallo@elbtonwerk.de',
  since: 2009,
  hours: [
    ['Mon-Fri', '09:00', '23:00'],
    ['Sat', '10:00', '22:00'],
    ['Sun', '12:00', '20:00'],
  ] as [string, string, string][],
  rentalHours: 'Verleih desk: Mon-Sat 10:00-19:00',
}

export const nav = [
  { href: '#/leistungen', label: 'Services', de: 'Leistungen' },
  { href: '#/raeume', label: 'Rooms', de: 'Räume' },
  { href: '#/verleih', label: 'Rental', de: 'Verleih' },
  { href: '#/geschichten', label: 'Stories', de: 'Geschichten' },
  { href: '#/erzaehlungen', label: 'Tales', de: 'Erzählungen' },
  { href: '#/ueber-uns', label: 'About', de: 'Über uns' },
  { href: '#/preise', label: 'Prices', de: 'Preise' },
  { href: '#/kontakt', label: 'Contact', de: 'Kontakt' },
]

/* ---------------- Services ---------------- */
export interface Service {
  slug: string; de: string; en: string; pill: string; tint: Tint
  short: string; lead: string; body: string[]
  includes: string[]; price: string; priceNote: string
  facts: [string, string][]; steps: [string, string][]
  imgs: string[]; chart: { title: string; note: string; labels: string[]; values: number[]; unit: string }
}

export const services: Service[] = [
  {
    slug: 'aufnahme', de: 'Aufnahme', en: 'Recording', pill: 'Live rooms and booths', tint: T.oak,
    short: 'Bands, choirs, solo voices and spoken word, recorded in a brick warehouse that has held coffee, carpets and now drums.',
    lead: 'Five rooms, one console, and an engineer who has heard your genre before. Bring the songs, we handle the cables.',
    body: [
      'Every Aufnahme session starts with a 20 minute walk through the rooms. We listen to you play in the Saal, the Keller and the Kammer, then pick the space that flatters the song instead of the one that looks best on Instagram.',
      'Sessions run on our 32 channel analogue desk into a tape machine or straight to disk. Most bands track live together with a few overdubs after lunch. Singers usually get the Kammer, which is dry enough to hear a breath change.',
      'You leave with rough mixes on the same evening and all raw files on a drive you can keep.',
    ],
    includes: ['Engineer for the full booking', 'Choice of room, swapped free mid-session', 'Microphone locker of 64 mics', 'Rough mixes the same night', 'Coffee from the roaster two doors down'],
    price: '€75 / hour', priceNote: 'Day rate €520 for 10 hours. Weekend days €580.',
    facts: [['Rooms', '5'], ['Mic locker', '64'], ['Desk channels', '32'], ['Tape machines', '2']],
    steps: [['Vorgespräch', 'A 30 minute call about songs, line-up and references.'], ['Raumprobe', 'Walk the rooms and choose the sound.'], ['Aufnahme', 'Track live, then overdubs.'], ['Rohmix', 'Rough mixes leave with you that night.']],
    imgs: ['Drummer in the Keller under the brick vault, seen from behind', 'Ribbon microphone in front of a string quartet', 'Engineer hands on faders, close crop'],
    chart: { title: 'What gets recorded here', note: 'Share of Aufnahme bookings, 2025', labels: ['Bands', 'Singers', 'Choirs', 'Podcasts', 'Audiobooks', 'Jazz'], values: [34, 22, 12, 14, 9, 9], unit: '%' },
  },
  {
    slug: 'klangdesign', de: 'Klangdesign', en: 'Sound design', pill: 'Film, games, theatre', tint: T.night,
    short: 'Foley, atmospheres and designed sound for short films, indie games and stage, built from harbour noise and a Foley pit full of junk.',
    lead: 'We record the city as raw material: ship horns, crane chains, wet cobbles, the U3 braking into Baumwall. Then we bend it into whatever your picture needs.',
    body: [
      'Our Foley pit in the Keller has six surfaces (cobble, oak, gravel, sand, steel plate and a shallow water tray) and a cupboard of shoes, coats and kitchen tools that sound nothing like what they are.',
      'For games we deliver loopable stems and variations named to your engine. For theatre we build cue sheets and run playback tests in the Saal at show volume.',
      'Projects are quoted per minute of picture or per sound list, with two revision rounds included.',
    ],
    includes: ['Spotting session with director', 'Foley recorded to picture', 'Atmos beds from our Hamburg library', 'Engine-ready naming for games', 'Two revision rounds'],
    price: 'from €640 / day', priceNote: 'Short films usually quoted per finished minute, from €190.',
    facts: [['Library sounds', '18,400'], ['Foley surfaces', '6'], ['Films since 2015', '73'], ['Game titles', '11']],
    steps: [['Spotting', 'Watch the cut together and list every sound.'], ['Feldaufnahme', 'Record what the city gives us.'], ['Gestaltung', 'Design, layer, sync.'], ['Abgabe', 'Stems, mix and cue sheet delivered.']],
    imgs: ['Foley artist stepping in the gravel pit, legs and shoes only', 'Shotgun mic aimed at a harbour crane at dawn', 'Hands shaking a sheet of steel in a dark room'],
    chart: { title: 'Where the sound goes', note: 'Klangdesign minutes delivered, 2025', labels: ['Short film', 'Games', 'Theatre', 'Ads', 'Installations'], values: [41, 26, 15, 10, 8], unit: '%' },
  },
  {
    slug: 'feinschliff', de: 'Feinschliff', en: 'Audio tuning', pill: 'Mix, master, repair', tint: T.amber,
    short: 'Mixing, mastering, pitch and timing edits, and restoration of tapes that spent forty years in a cellar.',
    lead: 'Feinschliff is the quiet part of the job. We make the snare sit, the vocal float and the master hold up on a phone speaker and in a club.',
    body: [
      'Send stems or bring a drive. Hauke mixes in the Brücke on speakers he has known for twelve years, then checks every mix on a kitchen radio we keep for honesty.',
      'Pitch and timing edits are done by ear first and by grid second. We leave the human bits a song needs and fix the ones that pull focus.',
      'Restoration covers tape, cassette and vinyl transfers, with hum, click and dropout repair. Family recordings are welcome and handled with care.',
    ],
    includes: ['Mix with two revision rounds', 'Stem masters on request', 'Streaming and vinyl masters', 'Pitch and timing edit', 'Tape baking and transfer'],
    price: 'Mix €180 / track', priceNote: 'Master €45 per track. Album packages from €1,450.',
    facts: [['Tracks mixed', '2,900+'], ['Loudness target', '-14 LUFS'], ['Kitchen radio', '1'], ['Average turnaround', '6 days']],
    steps: [['Anhören', 'We listen to your references with you.'], ['Mischung', 'First mix within four days.'], ['Korrektur', 'Two rounds of notes.'], ['Mastering', 'Masters for every format.']],
    imgs: ['Close crop of a tape reel spinning, warm lamp light', 'Mixing desk at night with the Elbe through the window', 'Hands holding an old cassette to the light'],
    chart: { title: 'How long a mix takes', note: 'Hours per track, median 2025', labels: ['Edit', 'Balance', 'Colour', 'Space', 'Automation', 'Checks'], values: [1.2, 1.8, 1.1, 0.9, 1.6, 0.6], unit: 'h' },
  },
  {
    slug: 'musikwerkstatt', de: 'Musikwerkstatt', en: 'Music-making', pill: 'Production and courses', tint: T.brick,
    short: 'Songwriting sessions, beat production and evening courses for people who have never touched a fader.',
    lead: 'Bring a voice memo, a riff or nothing at all. Fenja and the Werkstatt team build songs with you from the first chord to a finished track.',
    body: [
      'Production sessions pair you with a producer and the instrument wall: two pianos, a Hammond-style organ, synths from four decades and a drawer of percussion from the Fischmarkt.',
      'The Werkstatt evening course runs four Tuesdays from 19:00. Week one is listening, week two is rhythm, week three is recording yourself, and week four you leave with a song.',
      'Teenagers from Wilhelmsburg and Veddel get free Saturday places through our Nachwuchs programme.',
    ],
    includes: ['Producer and instrument wall', 'Session files to take home', 'Course: four evenings, max 8 people', 'Free Nachwuchs places on Saturdays', 'Release help on request'],
    price: '€60 / hour', priceNote: 'Werkstatt course €240 for four evenings, materials included.',
    facts: [['Course graduates', '1,140'], ['Songs finished', '860'], ['Nachwuchs places', '24 / month'], ['Synths on the wall', '19']],
    steps: [['Idee', 'Play us the scrap of an idea.'], ['Gerüst', 'Chords, tempo and structure.'], ['Spuren', 'Record parts on the instrument wall.'], ['Fertig', 'Mix and leave with a song.']],
    imgs: ['Teenager at an upright piano, hands only, afternoon light', 'Synth wall with patch cables, slight angle', 'Course group around a table of laptops, seen from behind'],
    chart: { title: 'Who joins the Werkstatt', note: 'Course participants by age, 2025', labels: ['13-17', '18-25', '26-35', '36-50', '51+'], values: [24, 29, 21, 16, 10], unit: '%' },
  },
]

/* ---------------- Rooms ---------------- */
export const FREQS = ['20', '31', '63', '125', '250', '500', '1k', '2k', '4k', '8k', '16k', '20k']
export const RADAR_AXES = ['Size', 'Warmth', 'Reverb', 'Isolation', 'Daylight']

export interface Room {
  slug: string; de: string; en: string; kind: string; tint: Tint
  size: number; ceiling: number; rt60: number; capacity: number; rate: string
  lead: string; body: string[]; gear: string[]; fits: string[]
  curve: number[]; radar: number[]; plan: [number, number]; imgs: string[]
}

export const rooms: Room[] = [
  {
    slug: 'saal', de: 'Der Saal', en: 'Live room', kind: 'Live room', tint: T.oak,
    size: 86, ceiling: 6.2, rt60: 1.4, capacity: 14, rate: '€95 / hour',
    lead: 'Oak floor, cast iron columns and 6.2 metres of air above the drummer. Strings and choirs sound like they paid for a church.',
    body: ['The Saal was the coffee sorting floor until 1974. We kept the columns and the winch, added movable jute panels made from 212 old coffee sacks, and tuned the room to decay evenly down to 80 Hz.', 'Twelve tie lines run to the Brücke, so the band can see the engineer through a window cut into the brick.'],
    gear: ['Concert grand, 1978, tuned weekly', '12 jute baffles on wheels', 'Headphone mixers for 10 players', 'Drum riser with oak top'],
    fits: ['Full bands', 'Strings and choirs', 'Live video sessions'],
    curve: [-6, -3, 1, 2, 1.5, 0.5, 0, -0.5, -1, -2, -4, -6], radar: [9, 7, 8, 6, 8], plan: [12, 7.2],
    imgs: ['Wide view of the Saal with oak floor and iron columns', 'String quartet seen from the back of the room', 'Jute baffles stacked against brick'],
  },
  {
    slug: 'kammer', de: 'Die Kammer', en: 'Vocal booth', kind: 'Booth', tint: T.plum,
    size: 14, ceiling: 3.1, rt60: 0.3, capacity: 2, rate: '€55 / hour',
    lead: 'A dry, warm box for voices. You hear every breath change, and so does the microphone.',
    body: ['The Kammer sits on its own floating floor so trains and tourists never reach it. Walls are lined with wool and walnut slats that keep the room from feeling dead.', 'A small window looks into the Brücke. Most singers draw the curtain after the first take.'],
    gear: ['Valve condenser and ribbon pair', 'Dimmable warm lamps', 'Lyric stand with tablet', 'Tea kettle, honey, ginger'],
    fits: ['Vocals', 'Podcasts', 'Audiobooks', 'Voice-over'],
    curve: [-12, -8, -3, 0, 0.5, 0.5, 0, 0, -0.5, -1, -2, -3], radar: [2, 9, 1, 10, 3], plan: [4.2, 3.4],
    imgs: ['Singer in the Kammer, back to camera, warm lamps', 'Walnut slats and a microphone, close crop', 'Curtained window into the control room'],
  },
  {
    slug: 'bruecke', de: 'Die Brücke', en: 'Control room', kind: 'Control room', tint: T.night,
    size: 32, ceiling: 3.8, rt60: 0.25, capacity: 6, rate: 'included',
    lead: 'The ship’s bridge of the building. A 32 channel analogue desk, three pairs of speakers and a view of the Kehrwieder canal.',
    body: ['Named by a tug captain who recorded here in 2011 and said it felt like steering. Every booking includes the Brücke and an engineer.', 'The room is symmetrical to the millimetre and treated so mixes translate: what you hear here is what you hear at home.'],
    gear: ['32 channel analogue console', 'Two tape machines, 1/2 and 2 inch', 'Three speaker pairs and a kitchen radio', 'Outboard rack of 40 units'],
    fits: ['Mixing', 'Mastering', 'Overdubs from the desk'],
    curve: [-4, -2, 0, 0.5, 0, 0, 0, 0, 0, -0.5, -1, -2], radar: [4, 6, 1, 9, 6], plan: [6.4, 5],
    imgs: ['Console at dusk with canal light on the faders', 'Tape machine reels, macro crop', 'Engineer silhouette against the window'],
  },
  {
    slug: 'keller', de: 'Der Keller', en: 'Drum room', kind: 'Drum room', tint: T.brick,
    size: 38, ceiling: 2.9, rt60: 0.9, capacity: 6, rate: '€70 / hour',
    lead: 'Brick vaults, 1888. Drums sound enormous and a little dangerous down here.',
    body: ['The Keller sits just above the tide line. Every February the canal reminds us, so all gear rides on oak pallets and the Foley pit has a drain.', 'Room mics in the far vault give a slap that engineers come from Berlin to borrow.'],
    gear: ['Two drum kits, 1968 and 2019', 'Foley pit with six surfaces', 'Room mics in the far vault', 'Rehearsal PA'],
    fits: ['Drums', 'Foley', 'Loud rehearsals'],
    curve: [-3, 1, 4, 3, 1, -1, -1.5, -1, 0, -1, -3, -5], radar: [5, 8, 6, 7, 1], plan: [7.6, 5],
    imgs: ['Drum kit under the brick vault, low angle', 'Foley pit surfaces from above', 'Oak pallets and cables along a damp brick wall'],
  },
  {
    slug: 'dachboden', de: 'Der Dachboden', en: 'Production suite', kind: 'Production suite', tint: T.sky,
    size: 24, ceiling: 4.4, rt60: 0.45, capacity: 4, rate: '€48 / hour',
    lead: 'Under the roof beams, with the Elbphilharmonie in the window. Writers and producers book it for weeks at a time.',
    body: ['The Dachboden is where the Musikwerkstatt lives. The synth wall, two keyboards and a sofa that has heard more first drafts than any producer.', 'Daylight from three skylights. Blackout blinds for those who write at night.'],
    gear: ['Synth wall of 19 instruments', 'Upright piano, 1961', 'Nearfield speakers', 'Sofa, blankets, a view'],
    fits: ['Songwriting', 'Production', 'Werkstatt courses'],
    curve: [-9, -5, -1, 1, 1, 0, 0, 0.5, 0, -0.5, -2, -4], radar: [3, 7, 3, 5, 10], plan: [6, 4],
    imgs: ['Attic studio with skylights and roof beams', 'Synth wall with afternoon light', 'Window view over the harbour to a concert hall roof'],
  },
]

/* ---------------- Rental ---------------- */
export const rentalCats = ['Tasten', 'Saiten', 'Schlagwerk', 'Elektronik', 'Bläser', 'Mikrofone']
export const rentalCatsEn: Record<string, string> = { Tasten: 'Keys', Saiten: 'Strings', Schlagwerk: 'Drums', Elektronik: 'Electronics', 'Bläser': 'Winds', Mikrofone: 'Microphones' }

export interface Item {
  slug: string; name: string; en: string; cat: string; year: number
  day: number; week: number; deposit: number; cond: string; note: string; tint: Tint; img: string; popularity: number
}

export const items: Item[] = [
  { slug: 'hafenklavier', name: 'Das Hafenklavier', en: 'Upright piano', cat: 'Tasten', year: 1961, day: 45, week: 190, deposit: 600, cond: 'Restored 2023', note: 'Came to us by barge in 2014. Delivery in Hamburg with two movers included.', tint: T.oak, img: 'Upright piano with worn keys, side light', popularity: 72 },
  { slug: 'orgel', name: 'Die Kirchenmaus', en: 'Drawbar organ', cat: 'Tasten', year: 1972, day: 38, week: 160, deposit: 500, cond: 'Rotary speaker serviced', note: 'Comes with its rotary speaker cabinet and a ramp.', tint: T.amber, img: 'Drawbar organ top with wooden cheeks', popularity: 58 },
  { slug: 'kesselpauken', name: 'Kesselpauken', en: 'Timpani pair', cat: 'Schlagwerk', year: 1985, day: 60, week: 250, deposit: 800, cond: 'New heads 2025', note: 'Pair of 26 and 29 inch. Van rental can be added.', tint: T.rust, img: 'Two copper timpani bowls under stage light', popularity: 31 },
  { slug: 'backstein-kit', name: 'Backstein Kit', en: 'Drum kit, 1968', cat: 'Schlagwerk', year: 1968, day: 32, week: 140, deposit: 400, cond: 'Original shells', note: 'Our Keller kit. Brings the room with it, almost.', tint: T.brick, img: 'Vintage drum kit with sparkle wrap, low angle', popularity: 88 },
  { slug: 'hohlkoerper', name: 'Der Hohlkörper', en: 'Hollow-body guitar', cat: 'Saiten', year: 1974, day: 22, week: 90, deposit: 300, cond: 'Refretted 2022', note: 'Warm, a little thin on top. Jazz players fight over it.', tint: T.amber, img: 'Hollow-body guitar on a stand against brick', popularity: 76 },
  { slug: 'kontrabass', name: 'Kontrabass', en: 'Double bass', cat: 'Saiten', year: 1952, day: 35, week: 150, deposit: 700, cond: 'New bridge 2024', note: 'Soft case and bow included. Ask Ole about the crack in the back.', tint: T.oak, img: 'Double bass scroll close-up', popularity: 44 },
  { slug: 'bandoneon', name: 'Bandoneon', en: 'Bandoneon', cat: 'Bläser', year: 1938, day: 28, week: 120, deposit: 650, cond: 'Rebellowed 2021', note: 'Built in Saxony, played in Hamburg tango bars since the fifties.', tint: T.plum, img: 'Bandoneon half open on a table, folds in light', popularity: 39 },
  { slug: 'fluegelhorn', name: 'Flügelhorn', en: 'Flugelhorn', cat: 'Bläser', year: 1990, day: 16, week: 65, deposit: 250, cond: 'Valves overhauled', note: 'Comes with two mouthpieces and a cleaning kit.', tint: T.amber, img: 'Brass flugelhorn bell, reflections of windows', popularity: 27 },
  { slug: 'bandecho', name: 'Das Bandecho', en: 'Tape echo', cat: 'Elektronik', year: 1977, day: 18, week: 75, deposit: 350, cond: 'Fresh tape loop', note: 'Three heads, one spring, endless trouble in the good way.', tint: T.moss, img: 'Tape echo unit with green panel and knobs', popularity: 81 },
  { slug: 'modular', name: 'Modularschrank', en: 'Modular synth', cat: 'Elektronik', year: 2020, day: 40, week: 170, deposit: 900, cond: 'Patch book included', note: '84 HP case, patch cables and our patch book of 40 sounds.', tint: T.night, img: 'Modular synth case with patch cables, angled', popularity: 64 },
  { slug: 'baendchen', name: 'Bändchen-Paar', en: 'Ribbon mic pair', cat: 'Mikrofone', year: 1966, day: 30, week: 120, deposit: 600, cond: 'Re-ribboned 2024', note: 'Matched pair with stereo bar and shock mounts.', tint: T.steel, img: 'Two ribbon microphones on a stereo bar', popularity: 53 },
  { slug: 'roehre', name: 'Die Röhre', en: 'Valve condenser', cat: 'Mikrofone', year: 1959, day: 55, week: 220, deposit: 1200, cond: 'Valve replaced 2025', note: 'The Kammer’s favourite. Comes with its power supply and a nervous engineer.', tint: T.steel, img: 'Valve condenser mic in a wooden box', popularity: 69 },
]

/* ---------------- Stories ---------------- */
export interface Story {
  slug: string; title: string; client: string; kind: string; year: number; tint: Tint
  lead: string; body: string[]; stats: [string, string][]; quote: string; who: string
  split: [string, number][]; rooms: string[]; imgs: string[]
}

export const stories: Story[] = [
  {
    slug: 'fischmarkt-sessions', title: 'Fischmarkt Sessions', client: 'Die Kaltmamsells', kind: 'Album', year: 2025, tint: T.harbor,
    lead: 'A five piece folk band recorded an album in nine days, live in the Saal, with the market crowd as the closing chorus.',
    body: ['The band wanted the album to sound like Sunday morning at the Fischmarkt. We tracked live in the Saal with bleed left in on purpose, then took two portable rigs to the Altonaer Fischauktionshalle at 5:30 am to record the crowd singing the last chorus.', 'The crowd take is slightly flat and nobody wanted it fixed. Feinschliff kept it, tuned the band to it instead, and the record went to number 12 in the German folk chart.'],
    stats: [['Days', '9'], ['Songs', '11'], ['Mics', '31'], ['Crowd singers', '400+']],
    quote: 'They let the room play with us. You can hear the iron columns on every song.', who: 'Hanna Dierks, Die Kaltmamsells',
    split: [['Tracking', 48], ['Overdubs', 14], ['Field rec', 8], ['Mixing', 22], ['Mastering', 8]], rooms: ['saal', 'bruecke'],
    imgs: ['Folk band in a circle in the Saal, seen from above', 'Crowd at a fish market hall at dawn, backs to camera', 'Accordion and mandolin resting on a chair'],
  },
  {
    slug: 'nebelhorn', title: 'Nebelhorn', client: 'Lene Voss, director', kind: 'Short film', year: 2024, tint: T.night,
    lead: 'A 19 minute film set on a pilot boat. Every sound was recorded on the Elbe or in our Foley pit, none from a library.',
    body: ['Jannik spent four nights on a pilot boat out of Övelgönne with two recorders strapped inside a bucket. The fog horn in the final scene is a real one, recorded 200 metres away at 3:40 am.', 'Back in the Keller, the Foley team built the boat interior from a steel sheet, a wet rope and a pair of fishermen’s boots bought at a flea market in Wilhelmsburg.'],
    stats: [['Minutes', '19'], ['Foley cues', '412'], ['Nights at sea', '4'], ['Festivals', '14']],
    quote: 'I closed my eyes in the mix and was seasick. That was the brief.', who: 'Lene Voss, director',
    split: [['Field rec', 30], ['Foley', 28], ['Design', 22], ['Mix', 20]], rooms: ['keller', 'bruecke'],
    imgs: ['Pilot boat in fog on the Elbe', 'Boots stepping on a wet steel sheet, close crop', 'Recorder in a bucket on a boat deck'],
  },
  {
    slug: 'kiezchor', title: 'Kiezchor St. Pauli', client: 'Kiezchor St. Pauli', kind: 'Live record', year: 2023, tint: T.brick,
    lead: '62 singers aged 16 to 84, recorded in one afternoon. The first record most of them had ever made.',
    body: ['The choir rehearses in a church hall on Davidstraße. We moved the whole choir into the Saal on a Sunday, set up a single stereo pair and four spot mics, and recorded eight songs in four hours with a coffee break between every two.', 'The record sold out its first pressing of 500 copies at the St. Pauli Christmas market.'],
    stats: [['Singers', '62'], ['Hours', '4'], ['Takes', '23'], ['Copies sold', '500']],
    quote: 'Our oldest singer cried at the playback. So did the engineer.', who: 'Ute Rahlfs, choir director',
    split: [['Tracking', 40], ['Editing', 20], ['Mixing', 28], ['Mastering', 12]], rooms: ['saal'],
    imgs: ['Choir in rows from behind, warm light', 'Sheet music on a stand, soft focus', 'Coffee cups on a piano lid'],
  },
  {
    slug: 'hafenfunk', title: 'Hafenfunk', client: 'Hafenfunk podcast', kind: 'Podcast', year: 2025, tint: T.amber,
    lead: 'A weekly podcast about the port, recorded in the Kammer and mixed by Thursday. 120 episodes and counting.',
    body: ['Two hosts, one guest, three microphones and a rule that nobody looks at a screen. The Kammer’s warmth makes even a phone guest sound present.', 'Feinschliff delivers the mix by Thursday at noon with chapter marks and a 30 second clip for social media.'],
    stats: [['Episodes', '120'], ['Listeners / week', '38k'], ['Turnaround', '48 h'], ['Guests', '96']],
    quote: 'We sound like we know what we are doing. We mostly do.', who: 'Kai Ohlsen, host',
    split: [['Recording', 46], ['Edit', 30], ['Mix', 16], ['Clips', 8]], rooms: ['kammer'],
    imgs: ['Two hosts at a table with mics, seen from behind', 'Headphones hanging on a hook', 'Container ship passing at night, long exposure'],
  },
  {
    slug: 'tidewater', title: 'Tidewater', client: 'Möwe Games', kind: 'Game audio', year: 2024, tint: T.moss,
    lead: 'An indie game about a lighthouse keeper. 1,900 sound files, all named for the engine and all from the North Sea coast.',
    body: ['Möwe Games asked for a world that breathes. We built twelve weather states from recordings on Neuwerk island, then layered them with Foley of a real lighthouse stair in Cuxhaven.', 'Every asset shipped with three variations and a loop point, named to the studio’s own convention, so the developers never had to rename a file.'],
    stats: [['Assets', '1,900'], ['Weather states', '12'], ['Variations', '3 each'], ['Reviews', '94%']],
    quote: 'Players write to us about the wind. Not the story, the wind.', who: 'Jonas Peeck, Möwe Games',
    split: [['Field rec', 26], ['Foley', 24], ['Design', 34], ['Implementation', 16]], rooms: ['keller', 'dachboden'],
    imgs: ['Lighthouse stair spiral seen from below', 'Wind-blown grass on a dyke, grey sky', 'Laptop with a waveform on a windowsill, rain outside'],
  },
  {
    slug: 'lotsenlieder', title: 'Lotsenlieder', client: 'Mira Hansen', kind: 'EP', year: 2026, tint: T.sky,
    lead: 'A singer-songwriter wrote and recorded a four song EP in the Dachboden over three weekends, starting from voice memos.',
    body: ['Mira came to the Musikwerkstatt course in 2024 and booked the Dachboden the week after. Fenja produced, Mira played the upright piano and sang in the Kammer.', 'The EP was released on her own label with mastering by Hauke and a cover photo taken from our roof.'],
    stats: [['Weekends', '3'], ['Songs', '4'], ['Voice memos', '37'], ['Streams', '210k']],
    quote: 'I walked in with a phone full of humming and walked out with a record.', who: 'Mira Hansen',
    split: [['Writing', 34], ['Recording', 30], ['Production', 24], ['Mastering', 12]], rooms: ['dachboden', 'kammer'],
    imgs: ['Singer at an upright piano under skylights, from behind', 'Phone with a voice memo list on a piano lid, screen dark', 'Roof view over the Speicherstadt at golden hour'],
  },
]

/* ---------------- Tales ---------------- */
export interface Tale { slug: string; title: string; date: string; read: string; tag: string; tint: Tint; lead: string; body: string[]; img: string }
export const tales: Tale[] = [
  { slug: 'klavier-per-schute', title: 'The piano that came by barge', date: '14 Mar 2014', read: '4 min', tag: 'Instruments', tint: T.oak,
    lead: 'The Hafenklavier could not fit through any door. So it came through the window, from the water.',
    body: ['We found the upright at a house clearance in Finkenwerder. The stairwell of Block P is 71 centimetres wide. The piano is 74.', 'Ole called a friend with a work barge. On a still March morning we floated it down the Kehrwiederfleet, hoisted it with the original coffee winch and pulled it in through the third floor loading door.', 'It has never left the building since, except for rentals, which go out the same way.'] , img: 'Upright piano hanging from a winch above a canal' },
  { slug: 'jutesaecke', title: '212 coffee sacks', date: '02 Sep 2016', read: '5 min', tag: 'Acoustics', tint: T.sand,
    lead: 'How we tuned the Saal with the building’s own history.',
    body: ['The Saal rang at 160 Hz. Foam panels made it sound like an office. A coffee roaster two doors down had sacks from Ethiopia, Brazil and Vietnam piling up in the yard.', 'We stitched 212 of them over rock wool frames, put them on wheels and moved them until the ring was gone. The panels still smell faintly of coffee on wet days.'], img: 'Stack of jute coffee sacks with stamped origins, no text readable' },
  { slug: 'sturmflut', title: 'The February water', date: '19 Feb 2022', read: '3 min', tag: 'Building', tint: T.harbor,
    lead: 'Every winter the canal pays the Keller a visit. We plan for it now.',
    body: ['Storm Zeynep pushed the Elbe to 3.75 metres above normal. By 4 am the Keller had eleven centimetres of brackish water and a floating cymbal.', 'Since then every piece of gear in the Keller lives on oak pallets 30 centimetres high, and the Foley pit has a pump. We kept the cymbal. It sounds better now.'], img: 'Flooded brick cellar floor with reflections' },
  { slug: 'nachtschicht', title: 'Night shift at 3:40 am', date: '07 Nov 2023', read: '6 min', tag: 'Field recording', tint: T.night,
    lead: 'Recording a fog horn means waiting for fog. We waited four nights.',
    body: ['The forecast said fog every night for a week. The fog arrived on the fourth, at 3:12 am, and the pilot boat sounded its horn at 3:40.', 'Jannik recorded it from a jetty at Övelgönne with a pair of omni mics inside a bucket to keep the wind off. The take is 41 seconds long. It is in a film that went to 14 festivals.'], img: 'Jetty in heavy fog with a single lamp' },
  { slug: 'vierzig-gitarren', title: 'Forty guitars in a week', date: '28 Jun 2024', read: '4 min', tag: 'Verleih', tint: T.amber,
    lead: 'A festival rented our whole string wall. Ole restrung it in five days.',
    body: ['A three day festival on the Elbe beach needed forty guitars for an open stage. Ole restrung, set up and labelled every one, with notes on which ones dislike humidity.', 'Thirty-nine came back. The fortieth came back two months later, with a postcard from Lisbon.'], img: 'Row of guitars on a wall, shallow focus' },
  { slug: 'faehre-612', title: 'A drummer and the 6:12 ferry', date: '11 Apr 2025', read: '3 min', tag: 'Sessions', tint: T.sky,
    lead: 'Some takes have a ship horn in them. We leave it.',
    body: ['The HADAG ferry passes the Speicherstadt edge at 6:12 every morning. A drummer tracking overnight kept stopping when it passed. On take nine he played through it.', 'The horn is on the record, in tune with the song by luck. It is the reason people ask to book that exact time slot.'], img: 'Harbour ferry passing at sunrise, seen from a window' },
]

/* ---------------- Team ---------------- */
export const team = [
  { name: 'Merle Johannsen', role: 'Founder, head engineer', de: 'Toningenieurin', since: 2009, note: 'Has recorded in every room of the building, including the stairwell.', tint: T.oak },
  { name: 'Jannik Behrens', role: 'Sound designer', de: 'Klanggestalter', since: 2014, note: 'Owns 31 pairs of Foley shoes and one fog horn recording he will not stop talking about.', tint: T.night },
  { name: 'Hauke Tiedemann', role: 'Mix and mastering', de: 'Feinschliff', since: 2012, note: 'Checks every master on a kitchen radio from 1983.', tint: T.amber },
  { name: 'Fenja Albers', role: 'Producer, Werkstatt lead', de: 'Produzentin', since: 2017, note: 'Started as a course participant. Now runs the course.', tint: T.brick },
  { name: 'Ole Petersen', role: 'Instrument tech, Verleih', de: 'Instrumentenbauer', since: 2011, note: 'Brought the piano in by barge. Will tell you about it.', tint: T.moss },
  { name: 'Svea Lorenzen', role: 'Bookings and front desk', de: 'Disposition', since: 2019, note: 'Knows the ferry timetable and the tide table by heart.', tint: T.sky },
]

export const timeline = [
  { year: 2009, title: 'Two rooms and a lease', text: 'Merle rents the third floor of Block P with a desk bought from a closing radio studio.' },
  { year: 2011, title: 'Die Brücke opens', text: 'The control room gets its window and its name from a tug captain.' },
  { year: 2014, title: 'The barge piano', text: 'The Hafenklavier arrives by water. The Verleih starts with six instruments.' },
  { year: 2016, title: 'Saal tuned with coffee', text: '212 jute sacks become acoustic panels.' },
  { year: 2019, title: 'Musikwerkstatt', text: 'Evening courses start in the Dachboden. Nachwuchs places follow a year later.' },
  { year: 2022, title: 'The water', text: 'Storm surge floods the Keller. Everything moves onto oak pallets.' },
  { year: 2026, title: 'Seventeen years', text: '4,800 sessions, 140 rental instruments, one very patient building.' },
]

export const testimonials = [
  { quote: 'The Saal made our string section sound twice the size. We booked it again before we left.', who: 'Theresa Kaminski', role: 'Ensemble Nordlicht', tint: T.oak },
  { quote: 'Rented the Bandecho for a weekend, kept it for a month, wrote half an album through it.', who: 'Bent Carstens', role: 'Producer, Altona', tint: T.moss },
  { quote: 'Fenja got a song out of me in one evening. I had been stuck on it for two years.', who: 'Aylin Demir', role: 'Werkstatt course, spring 2025', tint: T.brick },
  { quote: 'Our game sounds like the North Sea. Players notice it before anything else.', who: 'Jonas Peeck', role: 'Möwe Games', tint: T.sky },
  { quote: 'They restored my grandfather’s 1961 tape of the harbour. I heard his voice again.', who: 'Kerstin Möller', role: 'Restoration client', tint: T.amber },
]

/* ---------------- Prices ---------------- */
export const plans = [
  { name: 'Stunde', en: 'Hourly', price: '€75', per: 'per hour', text: 'Any room with an engineer. Minimum two hours.', list: ['Engineer included', 'Room swaps free', 'Rough mix on request'], tone: 'mustard' },
  { name: 'Tag', en: 'Day', price: '€520', per: 'per 10 hours', text: 'The most booked option for bands and choirs.', list: ['All rooms on call', 'Rough mixes same night', 'Lunch from the Kantine'], tone: 'red' },
  { name: 'Woche', en: 'Week', price: '€2,300', per: 'per 5 days', text: 'Albums, film mixes and long writing blocks.', list: ['Lockout of your main room', 'Overnight storage', 'Two Verleih items free'], tone: 'blue' },
]

export const faqs = [
  ['Can I bring my own engineer?', 'Yes. Dry hire of the Saal or Keller costs €55 per hour, and our engineer stays on call for the first hour to show the patchbay.'],
  ['How does instrument rental work?', 'Reserve online or at the Verleih desk, leave the deposit by card, and pick up from the loading door on Kehrwieder. Delivery inside Hamburg costs €35 each way.'],
  ['Do you work with beginners?', 'Most of our Musikwerkstatt course participants have never recorded anything. The course is built for them.'],
  ['What if a session runs over?', 'We bill in 30 minute steps after the booked time and tell you before we pass the hour.'],
  ['Is the building accessible?', 'There is a goods lift to every floor and step-free access to the Saal, Brücke and Dachboden. The Keller has four steps.'],
  ['Can I cancel?', 'Free until 72 hours before. After that we charge half, unless we can fill the slot.'],
]

/* ---------------- Map ---------------- */
// Points on a 1000 x 640 drawn map of central Hamburg (not to scale).
export const mapPoints = [
  { id: 'studio', name: 'Elbtonwerk', kind: 'studio', x: 520, y: 400, note: 'Kehrwieder 12, Block P' },
  { id: 'baumwall', name: 'U3 Baumwall', kind: 'stop', x: 440, y: 392, note: '4 min walk' },
  { id: 'meßberg', name: 'U1 Meßberg', kind: 'stop', x: 610, y: 352, note: '7 min walk' },
  { id: 'hbf', name: 'Hauptbahnhof', kind: 'stop', x: 690, y: 236, note: '15 min walk' },
  { id: 'landungsbruecken', name: 'Landungsbrücken', kind: 'stop', x: 330, y: 404, note: 'Ferry 62' },
  { id: 'elphi', name: 'Konzerthaus am Kai', kind: 'venue', x: 470, y: 452, note: 'Partner venue' },
  { id: 'molotow', name: 'Kellerbühne Kiez', kind: 'venue', x: 260, y: 300, note: 'Partner club, St. Pauli' },
  { id: 'fabrik', name: 'Alte Fabrik Ottensen', kind: 'venue', x: 110, y: 330, note: 'Partner venue, Altona' },
  { id: 'schanze', name: 'Schanzenhof', kind: 'venue', x: 330, y: 180, note: 'Rehearsal partner' },
]

export const availability = {
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  // booked share per room per month (0-1)
  rows: [
    ['Saal', [.62, .58, .71, .78, .84, .9, .74, .66, .88, .93, .95, .81]],
    ['Kammer', [.71, .69, .74, .7, .76, .8, .62, .58, .79, .85, .9, .88]],
    ['Keller', [.48, .52, .6, .66, .72, .7, .64, .6, .73, .78, .8, .62]],
    ['Dachboden', [.8, .82, .78, .74, .7, .66, .58, .55, .76, .82, .86, .9]],
  ] as [string, number[]][],
}

export const genres: [string, number][] = [['Indie', 812], ['Folk', 604], ['Jazz', 466], ['Hip-hop', 538], ['Classical', 392], ['Electronic', 571], ['Spoken word', 418], ['Punk', 287]]

export const sessionsPerYear: [number, number][] = [[2012, 118], [2014, 176], [2016, 244], [2018, 301], [2020, 212], [2022, 338], [2024, 402], [2026, 446]]

export const marqueeWords = ['Aufnahme', 'Klangdesign', 'Feinschliff', 'Musikwerkstatt', 'Verleih', 'Speicherstadt']

/* ---------------- Emphasis ----------------
   Key facts in bold, German names in the accent colour, and the line that lands
   (the end of a quote, the close of a story) set apart. Applied once to the copy. */
const TERMS = ['Musikwerkstatt', 'Elbphilharmonie', 'Speicherstadt', 'Hafenklavier', 'Klangdesign', 'Feinschliff', 'Dachboden', 'Fischmarkt', 'Foley pit', 'Werkstatt', 'Bandecho', 'Aufnahme', 'Verleih', 'Brücke', 'Kammer', 'Keller', 'Saal', 'Elbe']
const NUM = /(?<![\w€>])(€?\d[\d,.:]*(?:\s?(?:%|m²|metres|centimetres|minutes?|days?|nights?|hours?|weeks?|weekends|singers|sacks|songs|guitars|episodes|sound files|instruments|am|pm|Hz|inch))?)(?![\w<])/g
const SENT = /(?<=[.!?])\s+(?=[A-Z0-9“"])/
function term(t: string) {
  for (const w of TERMS) {
    const re = new RegExp(`(?<![\\wäöüÄÖÜß>])${w}(?![\\wäöüß])`)
    if (re.test(t)) return t.replace(re, `<b class="hl">${w}</b>`)
  }
  return t
}
const nums = (t: string) => t.replace(NUM, '<b>$1</b>')
function landing(t: string, cls: string) {
  const parts = t.split(SENT)
  if (parts.length > 1) { const last = parts.pop()!; return `${parts.join(' ')} <span class="${cls}">${last}</span>` }
  const k = t.lastIndexOf(', ')
  return k > 0 ? `${t.slice(0, k + 2)}<span class="${cls}">${t.slice(k + 2)}</span>` : `<span class="${cls}">${t}</span>`
}
const richLead = (t: string) => term(nums(t))
const richBody = (arr: string[]) => arr.map((p, i) => { let o = term(nums(p)); if (i === arr.length - 1) { const parts = o.split(SENT); if (parts.length > 1) { const last = parts.pop()!; o = `${parts.join(' ')} <b>${last}</b>` } } return o })
const richQuote = (t: string) => landing(nums(t), 'hl')
services.forEach((s) => { s.lead = richLead(s.lead); s.body = richBody(s.body) })
rooms.forEach((r) => { r.lead = richLead(r.lead); r.body = richBody(r.body) })
items.forEach((it) => { it.note = richLead(it.note) })
stories.forEach((s) => { s.lead = richLead(s.lead); s.body = richBody(s.body); s.quote = richQuote(s.quote) })
tales.forEach((t) => { t.lead = richLead(t.lead); t.body = richBody(t.body) })
testimonials.forEach((t) => { t.quote = richQuote(t.quote) })
team.forEach((p) => { p.note = nums(p.note) })
timeline.forEach((t) => { t.text = term(nums(t.text)) })
