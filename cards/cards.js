// Louisiana Bayou Krewe e-card data and link helpers.
// To add a card: drop its images in img/ and add one entry to CARDS.
// To add a tune: drop its mp3 in audio/ and add one entry to TUNES.

// The music a sender can tuck into a card. The id rides in the card
// link as the "s" value. A link with no "s" value means No music.
const TUNES = {
  none: {
    id: 'none',
    name: 'No music',
    pickLabel: 'No music, just the card',
    videoLabel: 'no music',
    file: null,
    credit: null
  },
  bumbly: {
    id: 'bumbly',
    name: 'Bumbly March',
    pickLabel: 'Bumbly March, a cheerful little parade tune',
    videoLabel: 'Bumbly March',
    file: 'audio/bumbly.mp3',
    credit: 'Music: "Bumbly March" by Kevin MacLeod (incompetech.com)'
  },
  saints: {
    id: 'saints',
    name: 'When the Saints',
    pickLabel: 'When the Saints, bright brass band',
    videoLabel: 'When the Saints',
    file: 'audio/saints.mp3',
    credit: null
  },
  musicbox: {
    id: 'musicbox',
    name: 'Music Box Happy Birthday',
    pickLabel: 'Music Box Happy Birthday, soft and sweet',
    videoLabel: 'music box Happy Birthday',
    file: 'audio/musicbox.mp3',
    credit: null
  },
  gentle: {
    id: 'gentle',
    name: 'Gentle Music Box',
    pickLabel: 'Gentle Music Box, soft and simple, nice for any card',
    videoLabel: 'Gentle Music Box',
    file: 'audio/gentle.mp3',
    credit: null
  },
  auldlang: {
    id: 'auldlang',
    name: 'Auld Lang Syne',
    pickLabel: 'Auld Lang Syne, the U.S. Navy Band, warm and full',
    videoLabel: 'Auld Lang Syne',
    file: 'audio/auldlang.mp3',
    credit: 'Music: "Auld Lang Syne" performed by the U.S. Navy Band (public domain)'
  }
};

const CARDS = {
  birthday: {
    id: 'birthday',
    name: 'Snappy Birthday',
    viewPage: 'view.html',
    occasion: 'Birthday',
    blurb: 'Arceneaux and Boudreaux, a birthday cake, and a whole lot of snap.',
    front: 'img/birthday-front.jpg',
    frontPlain: 'img/birthday-front-plain.jpg',
    insideLeft: 'img/birthday-inside-left.jpg',
    insideRight: 'img/birthday-inside-right.jpg',
    back: 'img/card-back.jpg',
    video: 'video/snappy-birthday-flip.mp4',
    videos: {
      none: 'video/snappy-birthday-flip.mp4',
      bumbly: 'video/snappy-birthday-flip-bumbly.mp4',
      saints: 'video/snappy-birthday-flip-saints.mp4',
      musicbox: 'video/snappy-birthday-flip-musicbox.mp4',
      gentle: 'video/snappy-birthday-flip-gentle.mp4'
    },
    frontAlt: 'Birthday card front: Arceneaux the alligator and Boudreaux the crab on a dock at sunset with a birthday cake. The words read, Have a Snappy Birthday, Cher!',
    insideLeftAlt: 'Inside of the birthday card, left page: Arceneaux and Boudreaux with a slice of birthday cake.',
    insideRightAlt: 'Inside of the birthday card, right page. The words read, Another year older and still causing a ruckus. Laissez les bons temps rouler! Save me some cake!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe birthday card for you'
  },
  christmas: {
    id: 'christmas',
    name: 'Bayou Little Christmas',
    viewPage: 'view-christmas.html',
    occasion: 'Christmas',
    blurb: 'Pierre and Toulouse, a string of twinkle lights, and a pile of presents.',
    front: 'img/christmas-front.jpg',
    frontPlain: 'img/christmas-front-plain.jpg',
    insideLeft: 'img/christmas-inside-left.jpg',
    insideRight: 'img/christmas-inside-right.jpg',
    back: 'img/card-back.jpg',
    video: 'video/bayou-little-christmas-flip.mp4',
    videos: {
      none: 'video/bayou-little-christmas-flip.mp4',
      bumbly: 'video/bayou-little-christmas-flip-bumbly.mp4',
      saints: 'video/bayou-little-christmas-flip-saints.mp4',
      musicbox: 'video/bayou-little-christmas-flip-musicbox.mp4',
      gentle: 'video/bayou-little-christmas-flip-gentle.mp4'
    },
    frontAlt: 'Christmas card front: Pierre the pelican in a Santa hat, wrapped in Christmas lights, and Toulouse the turtle beside a pile of wrapped presents on a dock at sunset. The words read, Have Yourself a Bayou Little Christmas.',
    insideLeftAlt: 'Inside of the Christmas card, left page: Pierre and Toulouse wrapped in Christmas lights.',
    insideRightAlt: 'Inside of the Christmas card, right page. The words read, Joyeux Noël, cher! May your gumbo be hot and your gifts overflow, and may your dear relatives know when to go!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Christmas card for you'
  },
  groupchristmas: {
    id: 'groupchristmas',
    name: 'Merry Christmas, Y\u2019all',
    viewPage: 'view-groupchristmas.html',
    occasion: 'Christmas',
    blurb: 'The whole Krewe together at the bonfires, for sending to a whole group at once.',
    front: 'img/groupchristmas-front.jpg',
    frontPlain: 'img/groupchristmas-front-plain.jpg',
    insideLeft: 'img/groupchristmas-inside-left.jpg',
    insideRight: 'img/groupchristmas-inside-right.jpg',
    back: 'img/card-back.jpg',
    video: 'video/merry-christmas-yall-flip.mp4',
    videos: {
      none: 'video/merry-christmas-yall-flip.mp4',
      bumbly: 'video/merry-christmas-yall-flip-bumbly.mp4',
      saints: 'video/merry-christmas-yall-flip-saints.mp4',
      musicbox: 'video/merry-christmas-yall-flip-musicbox.mp4',
      gentle: 'video/merry-christmas-yall-flip-gentle.mp4'
    },
    frontAlt: 'Christmas card front: the whole Louisiana Bayou Krewe, all ten friends, waving on the levee with the Christmas bonfires glowing behind them. The words read, Merry Christmas y\u2019all.',
    insideLeftAlt: 'Inside of the Christmas card, left page: the whole Krewe gathered close around a bonfire on the levee at dusk.',
    insideRightAlt: 'Inside of the Christmas card, right page. The words read, Merry Christmas, y\u2019all, and wonderful end-of-year wishes. May your homes be warm, your tables full, and your hearts light.',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Christmas card for you'
  },
  endofyear: {
    id: 'endofyear',
    name: 'End-of-Year Wishes',
    viewPage: 'view-endofyear.html',
    occasion: 'End of Year',
    blurb: 'The whole Krewe at sunset on the river, for sending to a whole group at once.',
    front: 'img/endofyear-front.jpg',
    frontPlain: 'img/endofyear-front-plain.jpg',
    insideLeft: 'img/endofyear-inside-left.jpg',
    insideRight: 'img/endofyear-inside-right.jpg',
    back: 'img/card-back.jpg',
    video: 'video/end-of-year-wishes-flip.mp4',
    videos: {
      none: 'video/end-of-year-wishes-flip.mp4',
      bumbly: 'video/end-of-year-wishes-flip-bumbly.mp4',
      saints: 'video/end-of-year-wishes-flip-saints.mp4',
      musicbox: 'video/end-of-year-wishes-flip-musicbox.mp4',
      gentle: 'video/end-of-year-wishes-flip-gentle.mp4'
    },
    frontAlt: 'End-of-year card front: the whole Louisiana Bayou Krewe, all ten friends, waving on the levee at sunset with a cabin porch lit behind them. The words read, Sending wonderful end-of-year wishes.',
    insideLeftAlt: 'Inside of the end-of-year card, left page: the whole Krewe gathered on the levee at sunset beside the river.',
    insideRightAlt: 'Inside of the end-of-year card, right page. The words read, Wishing you a peaceful end to the year and a bright start to the new one. May your homes be warm and your hearts light.',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe card for you'
  },
  merryeverything: {
    id: 'merryeverything',
    name: "Merry Everything, Y'all",
    viewPage: 'view-merryeverything.html',
    occasion: 'Holidays',
    blurb: 'The whole Krewe at the bonfires with a menorah, a kinara, and little oil lamps, for every holiday at once.',
    front: 'img/merryeverything-front.jpg',
    frontPlain: 'img/merryeverything-front-plain.jpg',
    insideLeft: 'img/merryeverything-inside-left.jpg',
    insideRight: 'img/merryeverything-inside-right.jpg',
    back: 'img/card-back.jpg',
    video: 'video/merry-everything-flip.mp4',
    videos: {
      none: 'video/merry-everything-flip.mp4',
      bumbly: 'video/merry-everything-flip-bumbly.mp4',
      saints: 'video/merry-everything-flip-saints.mp4',
      musicbox: 'video/merry-everything-flip-musicbox.mp4',
      gentle: 'video/merry-everything-flip-gentle.mp4'
    },
    frontAlt: "Merry Everything card front: the whole Louisiana Bayou Krewe, all ten friends, waving on the levee at dusk with two bonfires behind them, a lit menorah and a lit kinara in front, and a row of small oil lamps along the grass. The words read, Merry Everything y'all.",
    insideLeftAlt: 'Inside of the Merry Everything card, left page: the whole Krewe close around a bonfire on the levee at dusk.',
    insideRightAlt: "Inside of the Merry Everything card, right page. The words read, Merry everything, y'all, and wonderful end-of-year wishes. May your homes be warm, your tables full, and your hearts light.",
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe card for you'
  },
  kwanzaa: {
    id: 'kwanzaa',
    name: 'Kwanzaa',
    viewPage: 'view-kwanzaa.html',
    occasion: 'Kwanzaa',
    blurb: 'Camille, Nanette, and Toulouse gathered around the kinara\u2019s glow.',
    front: 'img/kwanzaa-front.jpg',
    frontPlain: 'img/kwanzaa-front-plain.jpg',
    insideLeft: 'img/kwanzaa-inside-left.jpg',
    insideRight: 'img/kwanzaa-inside-right.jpg',
    back: 'img/kwanzaa-back.jpg',
    video: 'video/kwanzaa-flip.mp4',
    videos: {
      none: 'video/kwanzaa-flip.mp4',
      bumbly: 'video/kwanzaa-flip-bumbly.mp4',
      saints: 'video/kwanzaa-flip-saints.mp4',
      musicbox: 'video/kwanzaa-flip-musicbox.mp4',
      gentle: 'video/kwanzaa-flip-gentle.mp4'
    },
    frontAlt: 'Kwanzaa card front: Camille the crawfish, Nanette the nutria, and Toulouse the turtle gathered around a wooden kinara on a woven mat. Three red candles sit to the left of a black candle and three green candles to the right, and only the black center candle burns. The words read, Happy Kwanzaa.',
    insideLeftAlt: 'Inside of the Kwanzaa card, left page: a woven basket of fruit resting on a woven mat.',
    insideRightAlt: 'Inside of the Kwanzaa card, right page. The words read, Wishing you a joyful Kwanzaa and meaningful moments with the people you love. May the spirit of unity carry into the year ahead.',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Kwanzaa card for you'
  },
  newyears: {
    id: 'newyears',
    name: 'New Year\u2019s Eve',
    viewPage: 'view-newyears.html',
    occasion: 'New Year\u2019s Eve',
    blurb: 'Beau and Claude, fireworks over the bayou, and a brand new year.',
    front: 'img/newyears-front.jpg',
    frontPlain: 'img/newyears-front-plain.jpg',
    insideLeft: 'img/newyears-inside-left.jpg',
    insideRight: 'img/newyears-inside-right.jpg',
    back: 'img/newyears-back.jpg',
    video: 'video/new-years-eve-flip.mp4',
    videos: {
      none: 'video/new-years-eve-flip.mp4',
      bumbly: 'video/new-years-eve-flip-bumbly.mp4',
      saints: 'video/new-years-eve-flip-saints.mp4',
      musicbox: 'video/new-years-eve-flip-musicbox.mp4',
      gentle: 'video/new-years-eve-flip-gentle.mp4',
      auldlang: 'video/new-years-eve-flip-auldlang.mp4'
    },
    frontAlt: 'New Year\u2019s Eve card front: Beau the beagle and Claude the cat sit together on a dock watching gold and coral fireworks reflected on a Louisiana bayou. The words read, Happy New Year!',
    insideLeftAlt: 'Inside of the New Year\u2019s Eve card, left page: fireworks over the bayou, reflected in the water.',
    insideRightAlt: 'Inside of the New Year\u2019s Eve card, right page. The words read, Here\u2019s to dear friends, great gumbo, and passing a good time all year long!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe New Year\u2019s card for you'
  },
  bodhi: {
    id: 'bodhi',
    name: 'Bodhi Day',
    viewPage: 'view-bodhi.html',
    occasion: 'Bodhi Day',
    blurb: 'Beau and Toulouse, a quiet moment beneath the Bodhi tree.',
    front: 'img/bodhi-front.jpg',
    frontPlain: 'img/bodhi-front-plain.jpg',
    insideLeft: 'img/bodhi-inside-left.jpg',
    insideRight: 'img/bodhi-inside-right.jpg',
    back: 'img/bodhi-back.jpg',
    video: 'video/bodhi-day-flip.mp4',
    videos: {
      none: 'video/bodhi-day-flip.mp4',
      bumbly: 'video/bodhi-day-flip-bumbly.mp4',
      saints: 'video/bodhi-day-flip-saints.mp4',
      musicbox: 'video/bodhi-day-flip-musicbox.mp4',
      gentle: 'video/bodhi-day-flip-gentle.mp4'
    },
    frontAlt: 'Bodhi Day card front: Beau the beagle and Toulouse the turtle sit quietly under a Bodhi tree with heart-shaped leaves. The words read, A Peaceful Bodhi Day.',
    insideLeftAlt: 'Inside of the Bodhi Day card, left page: a single heart-shaped Bodhi leaf.',
    insideRightAlt: 'Inside of the Bodhi Day card, right page. The words read, Wishing you a peaceful Bodhi Day. May small acts of kindness brighten the days ahead.',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Bodhi Day card for you'
  },
  holi: {
    id: 'holi',
    name: 'Holi',
    viewPage: 'view-holi.html',
    occasion: 'Holi',
    blurb: 'Arceneaux and Boudreaux, bowls of bright color, and spring in the air.',
    front: 'img/holi-front.jpg',
    frontPlain: 'img/holi-front-plain.jpg',
    insideLeft: 'img/holi-inside-left.jpg',
    insideRight: 'img/holi-inside-right.jpg',
    back: 'img/holi-back.jpg',
    video: 'video/holi-flip.mp4',
    videos: {
      none: 'video/holi-flip.mp4',
      bumbly: 'video/holi-flip-bumbly.mp4',
      saints: 'video/holi-flip-saints.mp4',
      musicbox: 'video/holi-flip-musicbox.mp4',
      gentle: 'video/holi-flip-gentle.mp4'
    },
    frontAlt: 'Holi card front: Arceneaux the alligator and Boudreaux the blue crab with bowls of bright gulal color powder on the bayou. The words read, Happy Holi!',
    insideLeftAlt: 'Inside of the Holi card, left page: three small bowls of bright gulal color powder.',
    insideRightAlt: 'Inside of the Holi card, right page. The words read, Wishing you a joyful Holi. May your spring be filled with color, laughter, and time with the people you love.',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Holi card for you'
  },
  diwali: {
    id: 'diwali',
    name: 'Diwali',
    viewPage: 'view-diwali.html',
    occasion: 'Diwali',
    blurb: 'Beau and Nanette, five little lamps glowing against the dusk.',
    front: 'img/diwali-front.jpg',
    frontPlain: 'img/diwali-front-plain.jpg',
    insideLeft: 'img/diwali-inside-left.jpg',
    insideRight: 'img/diwali-inside-right.jpg',
    back: 'img/diwali-back.jpg',
    video: 'video/diwali-flip.mp4',
    videos: {
      none: 'video/diwali-flip.mp4',
      bumbly: 'video/diwali-flip-bumbly.mp4',
      saints: 'video/diwali-flip-saints.mp4',
      musicbox: 'video/diwali-flip-musicbox.mp4',
      gentle: 'video/diwali-flip-gentle.mp4'
    },
    frontAlt: 'Diwali card front: Beau the beagle and Nanette the nutria on a porch at dusk with five lit clay diya lamps. The words read, Happy Diwali!',
    insideLeftAlt: 'Inside of the Diwali card, left page: two lit clay diya lamps.',
    insideRightAlt: 'Inside of the Diwali card, right page. The words read, Wishing you a bright Diwali. May the lights of the season bring warmth to your home and happiness to the days ahead.',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Diwali card for you'
  },
  ramadan: {
    id: 'ramadan',
    name: 'Ramadan',
    viewPage: 'view-ramadan.html',
    occasion: 'Ramadan',
    blurb: 'Pierre and Camille, a lantern glowing beneath the crescent moon.',
    front: 'img/ramadan-front.jpg',
    frontPlain: 'img/ramadan-front-plain.jpg',
    insideLeft: 'img/ramadan-inside-left.jpg',
    insideRight: 'img/ramadan-inside-right.jpg',
    back: 'img/ramadan-back.jpg',
    video: 'video/ramadan-flip.mp4',
    videos: {
      none: 'video/ramadan-flip.mp4',
      bumbly: 'video/ramadan-flip-bumbly.mp4',
      saints: 'video/ramadan-flip-saints.mp4',
      musicbox: 'video/ramadan-flip-musicbox.mp4',
      gentle: 'video/ramadan-flip-gentle.mp4'
    },
    frontAlt: 'Ramadan card front: Pierre the pelican and Camille the crawfish at night beside a glowing fanous lantern under a crescent moon. The words read, Ramadan Mubarak.',
    insideLeftAlt: 'Inside of the Ramadan card, left page: a glowing fanous lantern resting on a cypress stump beside the water.',
    insideRightAlt: 'Inside of the Ramadan card, right page. The words read, Wishing you a peaceful Ramadan, with time for reflection and kindness to share.',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Ramadan card for you'
  },
  eid: {
    id: 'eid',
    name: 'Eid al-Fitr',
    viewPage: 'view-eid.html',
    occasion: 'Eid al-Fitr',
    blurb: 'Claude and Remy, a plate of sweets and a day of celebration.',
    front: 'img/eid-front.jpg',
    frontPlain: 'img/eid-front-plain.jpg',
    insideLeft: 'img/eid-inside-left.jpg',
    insideRight: 'img/eid-inside-right.jpg',
    back: 'img/eid-back.jpg',
    video: 'video/eid-al-fitr-flip.mp4',
    videos: {
      none: 'video/eid-al-fitr-flip.mp4',
      bumbly: 'video/eid-al-fitr-flip-bumbly.mp4',
      saints: 'video/eid-al-fitr-flip-saints.mp4',
      musicbox: 'video/eid-al-fitr-flip-musicbox.mp4',
      gentle: 'video/eid-al-fitr-flip-gentle.mp4'
    },
    frontAlt: 'Eid al-Fitr card front: Claude the cat and Remy the raccoon on a porch with a plate of Eid sweets and a small gift. The words read, Eid Mubarak.',
    insideLeftAlt: 'Inside of the Eid al-Fitr card, left page: a plate of filled Eid sweets beside a small wrapped gift.',
    insideRightAlt: 'Inside of the Eid al-Fitr card, right page. The words read, Wishing you a joyful Eid al-Fitr, with sweet moments to share and time with the people you love.',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Eid al-Fitr card for you'
  },
  omisoka: {
    id: 'omisoka',
    name: '\u014Cmisoka',
    viewPage: 'view-omisoka.html',
    occasion: ['\u014Cmisoka', 'New Year\u2019s Eve'],
    blurb: 'Remy and Pierre, warm soba noodles and a peaceful end to the year.',
    front: 'img/omisoka-front.jpg',
    frontPlain: 'img/omisoka-front-plain.jpg',
    insideLeft: 'img/omisoka-inside-left.jpg',
    insideRight: 'img/omisoka-inside-right.jpg',
    back: 'img/omisoka-back.jpg',
    video: 'video/omisoka-flip.mp4',
    videos: {
      none: 'video/omisoka-flip.mp4',
      bumbly: 'video/omisoka-flip-bumbly.mp4',
      saints: 'video/omisoka-flip-saints.mp4',
      musicbox: 'video/omisoka-flip-musicbox.mp4',
      gentle: 'video/omisoka-flip-gentle.mp4'
    },
    frontAlt: '\u014Cmisoka card front: Remy the raccoon and Pierre the pelican sit at a wooden cabin table with steaming bowls of toshikoshi soba noodles, a bayou sunset through the window behind them. The words read, A Peaceful \u014Cmisoka.',
    insideLeftAlt: 'Inside of the \u014Cmisoka card, left page: a steaming bowl of toshikoshi soba noodles with chopsticks resting beside it.',
    insideRightAlt: 'Inside of the \u014Cmisoka card, right page. The words read, Wishing you a peaceful close to the year and a hopeful start to the next.',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe \u014Cmisoka card for you'
  },
  sympathy: {
    id: 'sympathy',
    name: 'Sympathy',
    viewPage: 'view-sympathy.html',
    occasion: 'Sympathy',
    blurb: 'Toulouse and Pierre, a quiet sunset on the water.',
    front: 'img/sympathy-front.jpg',
    frontPlain: 'img/sympathy-front-plain.jpg',
    insideLeft: 'img/sympathy-inside-left.jpg',
    insideRight: 'img/sympathy-inside-right.jpg',
    back: 'img/sympathy-back.jpg',
    video: 'video/sympathy-flip.mp4',
    videos: {
      none: 'video/sympathy-flip.mp4',
      bumbly: 'video/sympathy-flip-bumbly.mp4',
      saints: 'video/sympathy-flip-saints.mp4',
      musicbox: 'video/sympathy-flip-musicbox.mp4',
      gentle: 'video/sympathy-flip-gentle.mp4'
    },
    frontAlt: 'Sympathy card front: Toulouse the turtle in his flower straw hat leaning against Pierre the pelican on a log by the water at sunset, purple irises in the foreground. The words read, Holding You Close in My Heart.',
    insideLeftAlt: 'Inside of the Sympathy card, left page: purple irises and water lilies beside a wooden dock post at the water\u2019s edge.',
    insideRightAlt: 'Inside of the Sympathy card, right page. The words read, There are no words that can ease the sadness of losing someone so dear. Wishing you comfort in the memories you hold close and peace in the days ahead.',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Sympathy card for you'
  },
  friendship: {
    id: 'friendship',
    name: 'Friendship',
    viewPage: 'view-friendship.html',
    occasion: 'Friendship',
    blurb: 'Beau and Claude, side by side on the dock.',
    front: 'img/friendship-front.jpg',
    frontPlain: 'img/friendship-front-plain.jpg',
    insideLeft: 'img/friendship-inside-left.jpg',
    insideRight: 'img/friendship-inside-right.jpg',
    back: 'img/friendship-back.jpg',
    video: 'video/friendship-flip.mp4',
    videos: {
      none: 'video/friendship-flip.mp4',
      bumbly: 'video/friendship-flip-bumbly.mp4',
      saints: 'video/friendship-flip-saints.mp4',
      musicbox: 'video/friendship-flip-musicbox.mp4',
      gentle: 'video/friendship-flip-gentle.mp4'
    },
    frontAlt: 'Friendship card front: Beau the beagle and Claude the cat sitting together on a dock beside a wooden boat at sunset. The words read, Some Friendships Just Geaux Together!',
    insideLeftAlt: 'Inside of the Friendship card, left page: a small green frog sitting on a wooden dock post beside a purple iris and lily pads.',
    insideRightAlt: 'Inside of the Friendship card, right page. The words read, Some friends are sweet. Some are sensible. And then there\u2019s us. Mais, I wouldn\u2019t have it any other way!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Friendship card for you'
  },
  hanukkah: {
    id: 'hanukkah',
    name: 'Hanukkah',
    viewPage: 'view-hanukkah.html',
    occasion: 'Hanukkah',
    blurb: 'Pierre and Claude, a menorah glowing on the dock at dusk.',
    front: 'img/hanukkah-front.jpg',
    frontPlain: 'img/hanukkah-front-plain.jpg',
    insideLeft: 'img/hanukkah-inside-left.jpg',
    insideRight: 'img/hanukkah-inside-right.jpg',
    back: 'img/hanukkah-back.jpg',
    video: 'video/hanukkah-flip.mp4',
    videos: {
      none: 'video/hanukkah-flip.mp4',
      bumbly: 'video/hanukkah-flip-bumbly.mp4',
      saints: 'video/hanukkah-flip-saints.mp4',
      musicbox: 'video/hanukkah-flip-musicbox.mp4',
      gentle: 'video/hanukkah-flip-gentle.mp4'
    },
    frontAlt: 'Hanukkah card front: Pierre the pelican and Claude the cat beside a lit menorah on a dock at dusk, a bayou cabin glowing across the water. The words read, Bayou Lights & Hanukkah Nights.',
    insideLeftAlt: 'Inside of the Hanukkah card, left page: a little bayou cabin glowing on the water at sunset, framed by cypress trees.',
    insideRightAlt: 'Inside of the Hanukkah card, right page. The words read, Wishing you eight nights of light, laughter, and a little lagniappe. Happy Hanukkah!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Hanukkah card for you'
  },
  thanksgiving: {
    id: 'thanksgiving',
    name: 'Thanksgiving',
    viewPage: 'view-thanksgiving.html',
    occasion: 'Thanksgiving',
    blurb: 'Beau and Nanette, a pumpkin on the dock and plenty to be thankful for.',
    front: 'img/thanksgiving-front.jpg',
    frontPlain: 'img/thanksgiving-front-plain.jpg',
    insideLeft: 'img/thanksgiving-inside-left.jpg',
    insideRight: 'img/thanksgiving-inside-right.jpg',
    back: 'img/thanksgiving-back.jpg',
    video: 'video/thanksgiving-flip.mp4',
    videos: {
      none: 'video/thanksgiving-flip.mp4',
      bumbly: 'video/thanksgiving-flip-bumbly.mp4',
      saints: 'video/thanksgiving-flip-saints.mp4',
      musicbox: 'video/thanksgiving-flip-musicbox.mp4',
      gentle: 'video/thanksgiving-flip-gentle.mp4'
    },
    frontAlt: 'Thanksgiving card front: Beau the beagle and Nanette the nutria with a pumpkin on a dock at sunset, sunflowers and fall leaves beside them. The words read, Grateful, Y’all!',
    insideLeftAlt: 'Inside of the Thanksgiving card, left page: a bayou sunset with sunflowers, fall leaves, and cattails beside a wooden dock post.',
    insideRightAlt: 'Inside of the Thanksgiving card, right page. The words read, Good food, good friends, and plenty to be thankful for. Wishing you a Thanksgiving full of love, laughter, and a little lagniappe!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Thanksgiving card for you'
  },
  easter: {
    id: 'easter',
    name: 'Easter',
    viewPage: 'view-easter.html',
    occasion: 'Easter',
    blurb: 'Toulouse and Arceneaux, a basket of decorated eggs and spring all around.',
    front: 'img/easter-front.jpg',
    frontPlain: 'img/easter-front-plain.jpg',
    insideLeft: 'img/easter-inside-left.jpg',
    insideRight: 'img/easter-inside-right.jpg',
    back: 'img/easter-back.jpg',
    video: 'video/easter-flip.mp4',
    videos: {
      none: 'video/easter-flip.mp4',
      bumbly: 'video/easter-flip-bumbly.mp4',
      saints: 'video/easter-flip-saints.mp4',
      musicbox: 'video/easter-flip-musicbox.mp4',
      gentle: 'video/easter-flip-gentle.mp4'
    },
    frontAlt: 'Easter card front: Toulouse the turtle and Arceneaux the alligator on a dock with a basket of decorated Easter eggs among spring flowers. The words read, Hoppy Easter, Y’all!',
    insideLeftAlt: 'Inside of the Easter card, left page: Toulouse and Arceneaux resting in the spring flowers by the water.',
    insideRightAlt: 'Inside of the Easter card, right page. The words read, May your Easter be filled with sunshine, sweet moments, and a little more joy in every day.',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Easter card for you'
  },
  mardigras: {
    id: 'mardigras',
    name: 'Mardi Gras',
    viewPage: 'view-mardigras.html',
    occasion: 'Mardi Gras',
    blurb: 'Boudreaux and Remy, beads flying from a parade balcony.',
    front: 'img/mardigras-front.jpg',
    frontPlain: 'img/mardigras-front-plain.jpg',
    insideLeft: 'img/mardigras-inside-left.jpg',
    insideRight: 'img/mardigras-inside-right.jpg',
    back: 'img/mardigras-back.jpg',
    video: 'video/mardigras-flip.mp4',
    videos: {
      none: 'video/mardigras-flip.mp4',
      bumbly: 'video/mardigras-flip-bumbly.mp4',
      saints: 'video/mardigras-flip-saints.mp4',
      musicbox: 'video/mardigras-flip-musicbox.mp4',
      gentle: 'video/mardigras-flip-gentle.mp4'
    },
    frontAlt: 'Mardi Gras card front: Boudreaux the blue crab and Remy the raccoon in a feathered mask tossing beads from a parade balcony at sunset. The words read, Laissez les Bons Temps Rouler!',
    insideLeftAlt: 'Inside of the Mardi Gras card, left page: Boudreaux and Remy with strands of purple, green, and gold beads.',
    insideRightAlt: 'Inside of the Mardi Gras card, right page. The words read, May your day be filled with good friends, great times, and a little Louisiana magic!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Mardi Gras card for you'
  },
  football: {
    id: 'football',
    name: 'Football',
    viewPage: 'view-football.html',
    occasion: 'Football',
    blurb: 'Beau and Boudreaux, jerseys on and ready for game day.',
    front: 'img/football-front.jpg',
    frontPlain: 'img/football-front-plain.jpg',
    insideLeft: 'img/football-inside-left.jpg',
    insideRight: 'img/football-inside-right.jpg',
    back: 'img/football-back.jpg',
    video: 'video/football-flip.mp4',
    videos: {
      none: 'video/football-flip.mp4',
      bumbly: 'video/football-flip-bumbly.mp4',
      saints: 'video/football-flip-saints.mp4',
      musicbox: 'video/football-flip-musicbox.mp4',
      gentle: 'video/football-flip-gentle.mp4'
    },
    frontAlt: 'Football card front: Beau the beagle in a purple number 1 jersey and Boudreaux the blue crab in a cap and scarf at a bayou tailgate, a football on the grass. The words read, Geaux Team!',
    insideLeftAlt: 'Inside of the Football card, left page: Beau and Boudreaux cheering on the grass with a football.',
    insideRightAlt: 'Inside of the Football card, right page. The words read, Wishing you a game day full of bon temps!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Football card for you'
  },
  valentines: {
    id: 'valentines',
    name: 'Valentine’s Day',
    viewPage: 'view-valentines.html',
    occasion: 'Valentine’s Day',
    blurb: 'Arceneaux and Ruby, a heart-shaped lure and a favorite catch.',
    front: 'img/valentines-front.jpg',
    frontPlain: 'img/valentines-front-plain.jpg',
    insideLeft: 'img/valentines-inside-left.jpg',
    insideRight: 'img/valentines-inside-right.jpg',
    back: 'img/valentines-back.jpg',
    video: 'video/valentines-flip.mp4',
    videos: {
      none: 'video/valentines-flip.mp4',
      bumbly: 'video/valentines-flip-bumbly.mp4',
      saints: 'video/valentines-flip-saints.mp4',
      musicbox: 'video/valentines-flip-musicbox.mp4',
      gentle: 'video/valentines-flip-gentle.mp4'
    },
    frontAlt: 'Valentine’s Day card front: Arceneaux the alligator fishing from a boat while Ruby the redfish leaps toward a heart-shaped lure at sunset. The words read, You’re My Favorite Catch!',
    insideLeftAlt: 'Inside of the Valentine’s Day card, left page: Arceneaux fishing from his boat as Ruby leaps toward the heart-shaped lure.',
    insideRightAlt: 'Inside of the Valentine’s Day card, right page. The words read, Good company, bright days, and a little bayou magic make life sweeter with you. Happy Valentine’s Day!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Valentine’s Day card for you'
  },
  stpatricks: {
    id: 'stpatricks',
    name: 'St. Patrick’s Day',
    viewPage: 'view-stpatricks.html',
    occasion: 'St. Patrick’s Day',
    blurb: 'Toulouse and Pierre, a green top hat and a little luck.',
    front: 'img/stpatricks-front.jpg',
    frontPlain: 'img/stpatricks-front-plain.jpg',
    insideLeft: 'img/stpatricks-inside-left.jpg',
    insideRight: 'img/stpatricks-inside-right.jpg',
    back: 'img/stpatricks-back.jpg',
    video: 'video/stpatricks-flip.mp4',
    videos: {
      none: 'video/stpatricks-flip.mp4',
      bumbly: 'video/stpatricks-flip-bumbly.mp4',
      saints: 'video/stpatricks-flip-saints.mp4',
      musicbox: 'video/stpatricks-flip-musicbox.mp4',
      gentle: 'video/stpatricks-flip-gentle.mp4'
    },
    frontAlt: 'St. Patrick’s Day card front: Toulouse the turtle with a washboard and Pierre the pelican in a green top hat on a dock beneath a wooden sign. The words read, Get Your Green On, Y’all!',
    insideLeftAlt: 'Inside of the St. Patrick’s Day card, left page: Toulouse playing a washboard beside Pierre on a wooden dock.',
    insideRightAlt: 'Inside of the St. Patrick’s Day card, right page. The words read, Wishing you luck, laughter and bonne fortune!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe St. Patrick’s Day card for you'
  },
  halloween: {
    id: 'halloween',
    name: 'Halloween',
    viewPage: 'view-halloween.html',
    occasion: 'Halloween',
    blurb: 'Claude and Remy, jack-o’-lanterns glowing under a full moon.',
    front: 'img/halloween-front.jpg',
    frontPlain: 'img/halloween-front-plain.jpg',
    insideLeft: 'img/halloween-inside-left.jpg',
    insideRight: 'img/halloween-inside-right.jpg',
    back: 'img/halloween-back.jpg',
    video: 'video/halloween-flip.mp4',
    videos: {
      none: 'video/halloween-flip.mp4',
      bumbly: 'video/halloween-flip-bumbly.mp4',
      saints: 'video/halloween-flip-saints.mp4',
      musicbox: 'video/halloween-flip-musicbox.mp4',
      gentle: 'video/halloween-flip-gentle.mp4'
    },
    frontAlt: 'Halloween card front: Claude the cat in a witch hat and Remy the raccoon with a pumpkin bucket of candy, jack-o’-lanterns glowing on a dock under a full moon. The words read, Geaux Get Your Boo On!',
    insideLeftAlt: 'Inside of the Halloween card, left page: a smiling jack-o’-lantern and a glowing lantern on a dock beside the water.',
    insideRightAlt: 'Inside of the Halloween card, right page. The words read, Wishing you a spooktacular day filled with treats, kind people, and a little bit of bayou magic!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Halloween card for you'
  },
  getwell: {
    id: 'getwell',
    name: 'Get Well',
    viewPage: 'view-getwell.html',
    occasion: 'Get Well',
    blurb: 'Pierre and Beau, a cozy quilt and a good friend close by.',
    front: 'img/getwell-front.jpg',
    frontPlain: 'img/getwell-front-plain.jpg',
    insideLeft: 'img/getwell-inside-left.jpg',
    insideRight: 'img/getwell-inside-right.jpg',
    back: 'img/getwell-back.jpg',
    video: 'video/getwell-flip.mp4',
    videos: {
      none: 'video/getwell-flip.mp4',
      bumbly: 'video/getwell-flip-bumbly.mp4',
      saints: 'video/getwell-flip-saints.mp4',
      musicbox: 'video/getwell-flip-musicbox.mp4',
      gentle: 'video/getwell-flip-gentle.mp4'
    },
    frontAlt: 'Get Well card front: Pierre the pelican holding a leaf over Beau the beagle, who rests under a colorful patchwork quilt on a dock. The words read, Feeling a Little Under the Weather, Mon Ami?',
    insideLeftAlt: 'Inside of the Get Well card, left page: Pierre sheltering Beau under his wing as Beau rests beneath a colorful quilt.',
    insideRightAlt: 'Inside of the Get Well card, right page. The words read, Some days are better spent taking it slow, soaking up a little sunshine, and letting good friends stick close. Hope you’re back to feeling like yourself real soon!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Get Well card for you'
  },
  anniversary: {
    id: 'anniversary',
    name: 'Anniversary',
    viewPage: 'view-anniversary.html',
    occasion: 'Anniversary',
    blurb: 'Nanette and Remy, fiddle music on the dock at sunset.',
    front: 'img/anniversary-front.jpg',
    frontPlain: 'img/anniversary-front-plain.jpg',
    insideLeft: 'img/anniversary-inside-left.jpg',
    insideRight: 'img/anniversary-inside-right.jpg',
    back: 'img/anniversary-back.jpg',
    video: 'video/anniversary-flip.mp4',
    videos: {
      none: 'video/anniversary-flip.mp4',
      bumbly: 'video/anniversary-flip-bumbly.mp4',
      saints: 'video/anniversary-flip-saints.mp4',
      musicbox: 'video/anniversary-flip-musicbox.mp4',
      gentle: 'video/anniversary-flip-gentle.mp4'
    },
    frontAlt: 'Anniversary card front: Nanette the nutria holding daisies and Remy the raccoon playing the fiddle, side by side on a dock at sunset. The words read, Still Crazy About You, Sha!',
    insideLeftAlt: 'Inside of the Anniversary card, left page: Nanette with a bunch of daisies beside Remy and his fiddle on a dock.',
    insideRightAlt: 'Inside of the Anniversary card, right page. The words read, We’ve weathered a few storms, stirred up a little mischief, and made some mighty fine memories. Here’s to keeping the good times rolling. Happy Anniversary!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Anniversary card for you'
  },
  papanoel: {
    id: 'papanoel',
    name: 'Papa Noël Passes By',
    viewPage: 'view-papanoel.html',
    occasion: 'Christmas',
    tagline: 'Papa Noël glides past on the moonlit bayou, pulled by his five alligators, while Ruby and Camille wave.',
    greeting: 'Papa Noël is on his way. Merry Christmas from the bayou!',
    front: 'img/papanoel-front.jpg',
    frontPlain: 'img/papanoel-front-plain.jpg',
    inside: 'img/papanoel-inside.jpg',
    insideLeft: 'img/papanoel-inside-left.jpg',
    insideRight: 'img/papanoel-inside-right.jpg',
    back: 'img/card-back.jpg',
    frontAlt: 'Front of the Christmas card: Papa Noël in his pirogue pulled by five alligators across the moonlit bayou, Ruby waving from the water and Camille waving from the bank. The words read, Joyeux Noël!',
    insideLeftAlt: 'Inside of the Christmas card, left page: a small picture on cream of the pirogue gliding away into the moonlight, with Ruby and Camille still waving.',
    insideRightAlt: 'Inside of the Christmas card, right page, on plain cream with a small gold fleur-de-lis. The words read, Papa Noël is on his way. Merry Christmas from the bayou!',
    videos: {
      none: 'video/krewe-papa-noel-flip.mp4',
      bumbly: 'video/krewe-papa-noel-flip-bumbly.mp4',
      saints: 'video/krewe-papa-noel-flip-saints.mp4',
      musicbox: 'video/krewe-papa-noel-flip-musicbox.mp4',
      gentle: 'video/krewe-papa-noel-flip-gentle.mp4'
    }
  },
  beausbirthdaycake: {
    id: 'beausbirthdaycake',
    name: "Beau's Birthday Cake",
    viewPage: 'view-beausbirthdaycake.html',
    occasion: 'Birthday',
    tagline: 'Beau gets a tall birthday cake all to himself on the porch, candles lit and ready to wish on.',
    greeting: 'Hope your day takes the cake!',
    front: 'img/beausbirthdaycake-front.jpg',
    frontPlain: 'img/beausbirthdaycake-front-plain.jpg',
    inside: 'img/beausbirthdaycake-inside.jpg',
    insideLeft: 'img/beausbirthdaycake-inside-left.jpg',
    insideRight: 'img/beausbirthdaycake-inside-right.jpg',
    back: 'img/card-back.jpg',
    frontAlt: 'Front of the birthday card: Beau on a Louisiana porch beside a tall three-layer birthday cake with five lit candles. The words read, Happy Birthday!',
    insideLeftAlt: 'Inside of the birthday card, left page: a small picture on cream of Beau leaning in toward his cake and its five candles, with a slice of cake waiting.',
    insideRightAlt: 'Inside of the birthday card, right page, on plain cream with a small gold fleur-de-lis. The words read, Hope your day takes the cake!',
    videos: {
      none: 'video/krewe-beaus-birthday-cake-flip.mp4',
      bumbly: 'video/krewe-beaus-birthday-cake-flip-bumbly.mp4',
      saints: 'video/krewe-beaus-birthday-cake-flip-saints.mp4',
      musicbox: 'video/krewe-beaus-birthday-cake-flip-musicbox.mp4',
      gentle: 'video/krewe-beaus-birthday-cake-flip-gentle.mp4'
    }
  },
  bonfireslevee: {
    id: 'bonfireslevee',
    name: 'Bonfires on the Levee',
    viewPage: 'view-bonfireslevee.html',
    occasion: 'Christmas',
    tagline: 'Arceneaux, Pierre, Beau, and Claude watch the Christmas Eve bonfires glow on the river.',
    greeting: 'May your Christmas glow warm and bright.',
    front: 'img/bonfireslevee-front.jpg',
    frontPlain: 'img/bonfireslevee-front-plain.jpg',
    inside: 'img/bonfireslevee-inside.jpg',
    insideLeft: 'img/bonfireslevee-inside-left.jpg',
    insideRight: 'img/bonfireslevee-inside-right.jpg',
    back: 'img/card-back.jpg',
    frontAlt: 'Front of the Christmas card: Arceneaux, Pierre, Beau, and Claude on the levee grass at dusk, watching a teepee bonfire glow on the river. The words read, Merry Christmas.',
    insideLeftAlt: 'Inside of the Christmas card, left page: a small picture on cream of a levee bonfire, with Papa Noel passing on the river in a pirogue pulled by five alligators.',
    insideRightAlt: 'Inside of the Christmas card, right page, on plain cream with a small gold fleur-de-lis. The words read, May your Christmas glow warm and bright.',
    videos: {
      none: 'video/krewe-bonfires-levee-flip.mp4',
      bumbly: 'video/krewe-bonfires-levee-flip-bumbly.mp4',
      saints: 'video/krewe-bonfires-levee-flip-saints.mp4',
      musicbox: 'video/krewe-bonfires-levee-flip-musicbox.mp4',
      gentle: 'video/krewe-bonfires-levee-flip-gentle.mp4'
    }
  },
  surpriseparty: {
    id: 'surpriseparty',
    name: 'A Krewe Surprise Party',
    viewPage: 'view-surpriseparty.html',
    occasion: 'Birthday',
    blurb: 'Claude, Remy, and Nanette leap out of hiding in party hats, with confetti in the air.',
    front: 'img/surpriseparty-front.jpg',
    frontPlain: 'img/surpriseparty-front-plain.jpg',
    insideLeft: 'img/surpriseparty-inside-left.jpg',
    insideRight: 'img/surpriseparty-inside-right.jpg',
    back: 'img/card-back.jpg',
    video: 'video/krewe-surprise-party-flip.mp4',
    videos: {
      none: 'video/krewe-surprise-party-flip.mp4',
      bumbly: 'video/krewe-surprise-party-flip-bumbly.mp4',
      saints: 'video/krewe-surprise-party-flip-saints.mp4',
      musicbox: 'video/krewe-surprise-party-flip-musicbox.mp4',
      gentle: 'video/krewe-surprise-party-flip-gentle.mp4'
    },
    frontAlt: 'Birthday card front: Claude the cat leaps out in a party hat while Nanette the nutria and Remy the raccoon pop out of their hiding places on a porch, confetti in the air. The words read, Surprise! Happy Birthday!',
    insideLeftAlt: 'Inside of the birthday card, left page: Nanette, Remy, and Claude in party hats with balloons, presents, and bunting, in a small picture centered on a cream page.',
    insideRightAlt: 'Inside of the birthday card, right page, on plain cream with a small gold fleur-de-lis. The words read, The whole Krewe is glad you were born!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe birthday card for you'
  },
  justbecause: {
    id: 'justbecause',
    name: 'Just Because',
    viewPage: 'view-justbecause.html',
    occasion: 'Just Because',
    blurb: 'Ruby, leaping through the sunset just because.',
    front: 'img/justbecause-front.jpg',
    frontPlain: 'img/justbecause-front-plain.jpg',
    insideLeft: 'img/justbecause-inside-left.jpg',
    insideRight: 'img/justbecause-inside-right.jpg',
    back: 'img/justbecause-back.jpg',
    video: 'video/justbecause-flip.mp4',
    videos: {
      none: 'video/justbecause-flip.mp4',
      bumbly: 'video/justbecause-flip-bumbly.mp4',
      saints: 'video/justbecause-flip-saints.mp4',
      musicbox: 'video/justbecause-flip-musicbox.mp4',
      gentle: 'video/justbecause-flip-gentle.mp4'
    },
    frontAlt: 'Just Because card front: Ruby the redfish leaping out of the bayou at sunset among lily pads and irises. The words read, A Little Something from the Bayou.',
    insideLeftAlt: 'Inside of the Just Because card, left page: Ruby leaping from the water beside a lily pad and a purple iris.',
    insideRightAlt: 'Inside of the Just Because card, right page. The words read, No special occasion, no big reason. Just sending a little bayou sunshine your way. Hope your day is going swimmingly!',
    backAlt: 'Back of the card: the whole Louisiana Bayou Krewe around a wooden sign, with a map of Louisiana showing Bossier City and Lake Charles.',
    emailSubject: 'A Louisiana Bayou Krewe Just Because card for you'
  }
};

// Encode a string as base64url of its UTF-8 bytes, so apostrophes,
// ampersands and emoji all survive the trip inside a link.
function b64urlEncode(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach(b => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// Decode base64url back to a string. Returns null if the value is not valid.
function b64urlDecode(str) {
  try {
    const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
    const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch (e) {
    return null;
  }
}
