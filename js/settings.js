
const DEFAULT_SETTINGS = {
  // texts: {
  //   startButton: 'Explore',
  //   loaderLoading: 'Loading universe...',
  //   loaderReady: 'Universe Ready',
  //   introTitle: 'Galaxy of Memories',
  //   introSubtitle: '',
  //   milestoneTitle: 'A milestone worth remembering',
  //   milestoneSubtitle: 'A journey full of light.',
  //   turningPointTitle: 'Every journey has a turning point.',
  //   turningPointSubtitle: 'And here we are.',
  //   revealTitle: 'And here it is...',
  //   revealSubtitle: 'Your galaxy of memories',
  //   photoIndex: 'Photo',
  //   finalTitle: 'HAPPY BIRTHDAY!',
  //   finalSubtitle: 'To many more light-years together',
  //   endTitle: 'MADE WITH LOVE',
  //   webglFallback: 'Hardware rendering is unsupported.'
  // },
  // audio: {
  //   ambient: { m4a: 'music/galaxi.m4a', ogg: 'music/galaxi.ogg' },
  //   event: { m4a: 'music/happy.m4a', ogg: 'music/happy.ogg' }
  // },
  // photos: {
  //   special: [
  //     { path: 'photos/photo_1.webp', caption: 'Memory #1' },
  //     { path: 'photos/photo_2.webp', caption: 'Memory #2' }
  //   ],
  //   gallery: [
  //     { path: 'photos/photo_3.webp', caption: 'Favorite Moments' },
  //     { path: 'photos/photo_4.webp', caption: 'Unforgettable Days' },
  //     { path: 'photos/photo_5.webp', caption: 'Beautiful Times' },
  //     { path: 'photos/photo_6.webp', caption: 'To many more light-years' }
  //   ]
  // }
 "texts": {
    "startButton": "This Is For You",
    "loaderLoading": "Gathering a few things about you...",
    "loaderReady": "Ready when you are",
    "introTitle": "For Blossom",
    "introSubtitle": "Someone who matters to me more than I say",
    "milestoneTitle": "Another year of you",
    "milestoneSubtitle": "And I don't take it lightly that I get to know you",
    "turningPointTitle": "Distance changed some things",
    "turningPointSubtitle": "Not this. We're far apart, and you're still my person",
    "revealTitle": "My twin and partner in crime.",
    "revealSubtitle": "Beauty, strength, and a heart I can trust",
    "photoIndex": "Memory",
    "finalTitle": "HAPPY BIRTHDAY, BLOSSOM",
    "finalSubtitle": "I see how hard you work. I hope life starts giving back just as generously. I'm proud of you, today and always.",
    "endTitle": "NEAR OR FAR, I'M IN YOUR CORNER",
    "webglFallback": "Hardware rendering is unsupported on this device."
  },
  "audio": {
    "ambient": { "m4a": "music/galaxi.m4a", "ogg": "music/galaxi.ogg" },
    "event": { "m4a": "music/happy.m4a", "ogg": "music/happy.ogg" }
  },
  "photos": {
    "special": [
      { "path": "photos/photo1.jpg", "caption": "Before the world knew what you'd become" },
      { "path": "photos/photo2.jpg", "caption": "That little girl had no idea how strong she'd be. Look at you now." }
    ],
    "gallery": [
      { "path": "photos/photo3.jpg", "caption": "Always hardworking, loyal when tested, hard outside soft inside and a good person; a great friend"},
      { "path": "photos/photo4.jpg", "caption": "An ordinary day, and you still make it worth remembering" },
      { "path": "photos/photo5.jpg", "caption": "You're a pretty girl,and with the most beautiful eyes i've ever seen, and it goes far deeper than this picture: in how you carry yourself, how you keep going, and how safe it feels to trust you." },
      { "path": "photos/photo6.jpg", "caption": "Soft, warm, and still one of the toughest people I know" }
    ]
  }
};


function deepMerge(base, override) {
  // Los textos, fotos y musica los saco del settings.json para que el que  reciba el regalo pueda cambiar todo sin tocar codigo Esto me copia los defaults y solo pisa lo que venga en el json, Lo hago con recursion porque hay objetos anidados (texts y photos).
  const clone = JSON.parse(JSON.stringify(base));
  if (!override) return clone;

  for (const key in override) {
    if (clone[key] && typeof clone[key] === 'object' && !Array.isArray(clone[key])) {
      clone[key] = deepMerge(clone[key], override[key]);
    } else {
      clone[key] = override[key];
    }
  }
  return clone;
}

export async function getSettings() {
  try {
    const res = await fetch('settings.json');
    if (!res.ok) throw new Error(`settings.json returned ${res.status}`);
    const raw = await res.json();
    return deepMerge(DEFAULT_SETTINGS, raw);
  } catch (err) {
    console.warn('settings.json could not be loaded, using defaults.', err);
    return deepMerge(DEFAULT_SETTINGS, {});
  }
}
