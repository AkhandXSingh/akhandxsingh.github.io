// Public profile and case studies. Rebuild with node build.mjs after editing.
import { roms } from './roms.mjs';
export const music = 'https://krystra-music-site.vercel.app/';
export const repository = 'https://github.com/AkhandXSingh/krystra-music-site';
export const person = {
  name: 'Akhand Pratap Singh',
  title: 'Customer Support & Android Engineering',
  roles: ['Customer Support Executive','Full-Stack Android Engineer'],
  location: 'Lucknow, India',
  email: 'vasuriya950@gmail.com',
  links: [
    ['Résumé', '/resume.pdf'],
    ['GitHub', 'https://github.com/AkhandXSingh'],
    ['Instagram', 'https://www.instagram.com/thakur_vasu_singh_/']
  ],
  headline: [['help', 'customers.'], ['build', 'Android apps.']],
  intro: 'I’m Akhand Pratap Singh, a Customer Support Executive and Full-Stack Android Engineer based in Lucknow, India.',
  statement: 'On a support call or in an app, I want people to know what to do next.',
  about: [
    'At Niftel Communications, I worked as a Customer Support Executive and Team Leader. I listened to customers, explained the next step in plain language and followed up when another team needed to get involved.',
    'With Krystra Music, I had a different version of the same problem. How do you explain spatial audio to someone who hasn’t tried it? I built a browser demo so people can put on headphones and move the sound around themselves.'
  ],
  stack: [
    ['Customer support', 'Inbound and outbound calls · Complaint resolution · Customer follow-up'],
    ['Teamwork', 'Team leadership · Case documentation · Cross-team coordination'],
    ['Android engineering', 'Android · AOSP · Custom ROMs · Audio processing'],
    ['Web development', 'React · TypeScript · Web Audio API · GitHub']
  ],
  experience: {
    company: 'Niftel Communications Pvt. Ltd.',
    role: 'Customer Support Executive',
    start: 'November 2025', end: 'June 2026',
    tasks: [
      ['Team Leader', 'I led the customer support team at Niftel alongside my work as a Customer Support Executive.'],
      ['Customer calls', 'I handled inbound and outbound calls, answered product questions and resolved complaints.'],
      ['Team coordination', 'I worked with other departments on open cases and kept customers informed until resolution.']
    ]
  },
  highlights: [
    ['Krystra Music', 'I built an Android music player for streaming and offline listening, with synced lyrics and an equalizer.', 'krystra-music'],
    ['Custom Android ROMs', 'I built nine custom ROMs for the realme 3 Pro and four of those for the Redmi Note 10 Pro.', 'android-roms'],
    ['Sound Studio', 'I made a browser demo that lets listeners move audio around their headphones and adjust the sound.', 'sound-studio']
  ],
  closing: 'Hiring for customer support or Android engineering? Let’s talk.'
};

export const projects = [
  {
    slug: 'krystra-music', name: 'Krystra Music', type: 'Android app & website', year: '2026', role: 'Design & development',
    url: music, source: repository, sourceLabel: 'Website repository',
    image: 'krystra', imageVersion: 'violet', alt: 'Krystra Music homepage with the transparent wordmark and violet controls beside the Android player and synced lyrics.',
    detail: {
      image: 'krystra-appearance',
      alt: 'Krystra Violet selected alongside Pink, Rose Pulse, Glass Cyan and Warm Vinyl, with a live lyric card preview.'
    },
    summary: 'An Android music player for streaming and local files, with synced lyrics, spatial audio and a seven-band equalizer.',
    tags: ['Android', 'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
    problem: 'A music player is hard to judge from a feature list. I wanted listeners to see how Krystra handles their library, hear its effects and find the right build for their phone before installing anything.',
    decisions: [
      'I put playback controls and synced lyrics front and center, so listeners can see how the same song moves between the player, queue and lyrics screens.',
      'I grouped the Android screenshots by task. Someone looking for a home screen widget can skip straight to widgets and compare layouts in the gallery.',
      'I made Krystra Violet the default accent. Visitors can switch to Pink or three other colors and see the change on the lyric card and across the website.',
      'I added a browser sound studio so listeners can hear the audio effects before installing the app.',
      'I gave each Android build its own file size and verification details, with a universal option for people who don’t know their phone’s architecture.'
    ],
    outcome: 'Visitors can browse the Android interface, listen to the audio demo and compare builds from one page.'
  },
  ...roms,
  {
    slug: 'sound-studio', name: 'Sound Studio', type: 'Krystra Music · Interactive demo', year: '2026', role: 'Web audio & interaction',
    url: music, demo: 'Sound Studio', source: repository, image: 'sound-studio', imageVersion: 'violet', alt: 'Krystra Music Sound Studio with a violet stereo radar and controls for rotation speed, spatial depth and reverb.',
    summary: 'A browser demo where you can move sound around your headphones, adjust reverb and tune seven frequency bands.',
    tags: ['Web Audio API', 'TypeScript', 'React', 'StereoPannerNode', 'BiquadFilterNode'],
    problem: 'What does 8D audio actually sound like? Describing a moving stereo field gets technical quickly. I wanted someone wearing headphones to be able to figure it out with one gesture.',
    decisions: [
      'The browser synthesizes an ambient loop after the listener presses play. The demo works without downloading a song or asking for a local file.',
      'A draggable dot maps the position of the sound to a circular radar. Moving it left or right changes the stereo balance, while moving it behind the listener softens the high frequencies.',
      'Automatic rotation lets listeners compare different speeds and room sizes while the sound keeps playing.',
      'Seven filters run from 60 Hz to 14 kHz. Switching between the radar and the equalizer keeps the same audio source playing so changes are easy to hear.'
    ],
    outcome: 'A listener can switch between manual positioning, automatic rotation and EQ presets in one uninterrupted session.'
  }
];
