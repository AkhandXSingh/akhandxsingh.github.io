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
    ['GitHub', 'https://github.com/AkhandXSingh']
  ],
  headline: [['help', 'customers.'], ['build', 'Android apps.']],
  intro: 'I’m Akhand Pratap Singh, a Customer Support Executive and Full-Stack Android Engineer based in Lucknow, India.',
  statement: 'On a support call or in an app, I want people to know what to do next.',
  about: [
    'At Niftel, that meant listening to the customer’s account of a problem, explaining the next step in plain language and following up when another team needed to get involved. I also served as acting team leader.',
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
      ['Acting Team Leader', 'I stepped in to lead the customer support team alongside my work as a Customer Support Executive.'],
      ['Customer calls', 'I handled inbound and outbound calls, answered product questions and resolved complaints.'],
      ['Issue tracking', 'I documented each customer’s concern, the action taken and any follow-up still needed.'],
      ['Team coordination', 'I worked with other departments on open cases and kept customers informed until resolution.']
    ]
  },
  highlights: [
    ['Krystra Music', 'I built an Android music player for streaming and offline listening, with synced lyrics and an equalizer.', 'krystra-music'],
    ['Custom Android ROMs', 'I built nine custom ROMs for the realme 3 Pro and four of those for the Redmi Note 10 Pro.', 'android-roms'],
    ['Sound Studio', 'I made a browser demo that lets listeners move audio around their headphones and adjust the sound.', 'sound-studio'],
    ['Font Lab', 'I built a live preview for trying fonts and colors on lyric cards and vertical stories.', 'font-lab']
  ],
  closing: 'Hiring for customer support or Android engineering? Let’s talk.'
};

export const projects = [
  {
    slug: 'krystra-music', name: 'Krystra Music', type: 'Android app & website', year: '2026', role: 'Design & development',
    url: music, source: repository, sourceLabel: 'Website repository',
    image: 'krystra', alt: 'Krystra Music homepage showing three Android player screens',
    summary: 'An Android music player for streaming and local files, with synced lyrics, spatial audio and a seven-band equalizer.',
    tags: ['Android', 'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
    problem: 'A music player is hard to judge from a feature list. I wanted listeners to see how Krystra handles their library, hear its effects and find the right build for their phone before installing anything.',
    decisions: [
      'I put playback controls and synced lyrics front and center, so listeners can see how the same song moves between the player, queue and lyrics screens.',
      'I grouped the Android screenshots by task. Someone looking for a home screen widget can skip straight to widgets and compare layouts in the gallery.',
      'I added a browser sound studio and a live theme preview so people can try the parts of the app that a screenshot can’t explain.',
      'I gave each Android build its own file size and verification details, with a universal option for people who don’t know their phone’s architecture.'
    ],
    outcome: 'Visitors can browse the Android interface, listen to the audio demo and compare builds from one page.'
  },
  ...roms,
  {
    slug: 'sound-studio', name: 'Sound Studio', type: 'Krystra Music · Interactive demo', year: '2026', role: 'Web audio & interaction',
    url: music, demo: 'Sound Studio', source: repository, image: 'sound-studio', alt: 'Sound Studio with a circular stereo radar and three audio controls',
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
  },
  {
    slug: 'font-lab', name: 'Font Lab', type: 'Krystra Music · Theme preview', year: '2026', role: 'Frontend & design',
    url: music, demo: 'Customize', source: repository, image: 'appearance', alt: 'Live lyric card beside color, transparency and font controls',
    summary: 'A live preview of Krystra’s fonts and colors on shareable lyric cards and vertical stories.',
    tags: ['React', 'TypeScript', 'CSS variables', 'Tailwind CSS', 'Web fonts'],
    problem: 'A font sample tells you very little about how a line of lyrics will fit on a phone. I wanted listeners to compare styles on the same lyric, at the size and shape they would actually share.',
    decisions: [
      'I used the same two lines of text for each preview. Changing the font makes the new letter shapes and line breaks immediately visible.',
      'I added a switch between a landscape card and a vertical story, preserving the selected color and typeface when the proportions change.',
      'Accent colors are shared across the page so visitors can see how the same choice looks on a button, an audio control and a lyric card.',
      'A separate glass toggle switches the surfaces between translucent and solid while keeping the text and controls in place.'
    ],
    outcome: 'Visitors can compare seven typefaces, five color palettes and two sharing formats without leaving the preview.'
  }
];
