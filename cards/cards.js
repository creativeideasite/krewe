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
      gentle: 'video/new-years-eve-flip-gentle.mp4'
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
    occasion: '\u014Cmisoka',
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
