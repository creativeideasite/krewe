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
