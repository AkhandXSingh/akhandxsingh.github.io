// These are my build targets. The external links identify the upstream projects.
export const devices = {
  RMX1851: 'realme 3 Pro',
  sweetin: 'Redmi Note 10 Pro'
};
const redmiBuilds = new Set(['evolution-x','havoc-os','dotos','pixel-experience']);
const entries = [
  {
    slug: 'evolution-x', name: 'Evolution X',
    url: 'https://evolution-x.org/', org: 'Evolution-X',
    alt: 'Evolution X concept with a violet orbital wallpaper and a floating blue sphere',
    summary: 'A Pixel-style Android interface with extra controls for gestures, widgets and themes.',
    tags: ['Android', 'Pixel UI', 'System settings', 'Themes'],
    problem: 'Evolution X starts with the familiar layout of a Pixel phone. The interesting part of building it for other hardware is how much of that experience lives in Android itself. A launcher can change the home screen, but the lock screen and navigation are part of the system.',
    decisions: [
      'The launcher, lock screen and settings share a Pixel-inspired visual style.',
      'Lock screen widgets bring information to the screen before the phone is unlocked.',
      'Gesture and button options let people choose how they move between apps without changing the look of the launcher.'
    ],
    contribution: 'I built Evolution X for the realme 3 Pro and Redmi Note 10 Pro. Both builds share the Pixel-style interface, with a separate image for each phone’s hardware.'
  },
  {
    slug: 'nusantara-os', name: 'Nusantara OS',
    url: 'https://github.com/NusantaraProject-ROM', org: 'NusantaraProject-ROM', sourcePath: '/android_manifest',
    alt: 'Nusantara OS concept with a warm sunset over layers of terracotta mountains',
    summary: 'A lightweight Android build based on NusantaraProject, with a clean launcher and personal themes.',
    tags: ['AOSP', 'Launcher3', 'Themes', 'Device configuration'],
    problem: 'NusantaraProject takes the Android Open Source Project as its base and adds selected features from across the Android community. The aim is to give people a clean starting point without filling the app drawer with extras.',
    decisions: [
      'The project keeps the default interface free of advertising and unnecessary preinstalled apps.',
      'The launcher and theme resources work together so users can change how the phone looks from the first home screen.',
      'Nusantara keeps common Android code separate from the build target that identifies the phone.'
    ],
    contribution: 'I built Nusantara OS for the realme 3 Pro using the NusantaraProject sources. RMX1851 is the device target for this build.'
  },
  {
    slug: 'havoc-os', name: 'Havoc-OS',
    url: 'https://havoc-os.com/', org: 'Havoc-OS',
    alt: 'Havoc-OS concept featuring a blue phone screen with layered cyan waves',
    summary: 'A configurable Android system with dedicated controls for gestures, battery indicators and notifications.',
    tags: ['AOSP', 'Havoc Settings', 'Gestures', 'System UI'],
    problem: 'Small choices like how a phone responds to an edge swipe or shows its battery level affect every app. Havoc-OS puts those choices in its own settings panel, where a change can apply across the system.',
    decisions: [
      'Havoc Settings groups options for the display, notifications, hardware buttons and gestures.',
      'Battery controls include alternatives to the standard status bar indicator, such as a battery bar.',
      'The project has offered separate builds with standard Android apps or a selection of Google apps.'
    ],
    contribution: 'I built Havoc-OS for two phones, the realme 3 Pro and the Redmi Note 10 Pro. Each image combines the settings framework from Havoc-OS with its own device configuration.'
  },
  {
    slug: 'dotos', name: 'dotOS',
    url: 'https://www.droidontime.com/', org: 'DotOS',
    alt: 'dotOS concept with overlapping coral, teal and gold circles',
    summary: 'A design-focused Android ROM with redesigned Quick Settings and coordinated icons, colors and wallpapers.',
    tags: ['AOSP', 'Quick Settings', 'System UI', 'Personalization'],
    problem: 'The notification shade is one of the first places people reach to change brightness or switch on Wi-Fi. dotOS, also called Droid on Time, gives that surface its own design and carries the same style into Settings.',
    decisions: [
      'The Quick Settings panel gives common toggles a distinctive layout.',
      'The Customizations app brings wallpaper, icon and color choices together in one place.',
      'The Settings redesign carries those visual choices beyond the home screen.'
    ],
    contribution: 'My dotOS builds brought the redesigned notification shade, Settings and home screen to the realme 3 Pro and the Redmi Note 10 Pro.'
  },
  {
    slug: 'crdroid', name: 'crDroid',
    url: 'https://crdroid.net/', org: 'crdroidandroid',
    alt: 'crDroid concept with a glowing solar eclipse over dark amber hills',
    summary: 'An Android ROM with fine control over Quick Settings, navigation buttons and the lock screen.',
    tags: ['Android', 'Hardware keys', 'Navigation', 'Quick Settings'],
    problem: 'A phone can be used one-handed, with gestures, or with a fixed row of navigation buttons. crDroid gives users control over those everyday actions, down to what the physical buttons do.',
    decisions: [
      'Users can switch between gesture navigation and on-screen buttons and change how hardware keys behave.',
      'Quick Settings can fit more or fewer tiles by changing the number of rows and columns.',
      'The status bar and lock screen have separate controls for deciding which information stays visible.'
    ],
    contribution: 'I built crDroid for the realme 3 Pro. This project connects hardware features like the phone’s physical keys with Android’s configurable navigation controls.'
  },
  {
    slug: 'pixel-experience', name: 'PixelExperience',
    url: 'https://github.com/PixelExperience', org: 'PixelExperience', sourcePath: '/manifest',
    alt: 'PixelExperience concept with blue, yellow, green and coral geometric wallpaper',
    summary: 'A Pixel-inspired Android build that brings Google apps and the Pixel home screen together.',
    tags: ['AOSP', 'Pixel Launcher', 'Google apps', 'Android system image'],
    problem: 'PixelExperience set out to bring a consistent Pixel-style setup to other Android phones. Its default launcher, system visuals and included apps were designed to work together as soon as the phone finished setup.',
    decisions: [
      'Pixel Launcher provides the home screen and the starting point for finding apps.',
      'The distribution includes Google apps in the system package.',
      'Pixel-style wallpapers, icons and fonts give the launcher and system a shared visual identity.'
    ],
    contribution: 'I built PixelExperience for both phones. The upstream team archived the project in April 2024, and the build manifest still documents the source code that went into the distribution.'
  },
  {
    slug: 'octavios', name: 'OctaviOS',
    url: 'https://github.com/Octavi-OS', org: 'Octavi-OS', sourcePath: '/platform_manifest',
    alt: 'OctaviOS concept with a tunnel of glowing teal octagons',
    summary: 'A custom system with a redesigned dialer, compact notifications and new clock styles.',
    tags: ['AOSP', 'Dialer', 'Notifications', 'Lock screen'],
    problem: 'OctaviOS changes how everyday parts of Android look and behave. The project reworks the dialer and Settings, and gives the clock different layouts on the lock screen and in the notification panel.',
    decisions: [
      'Compact notification banners keep more of the current app visible when a message arrives.',
      'The lock screen and notification header each have a selection of clock styles.',
      'A customized launcher and navigation bar carry the design into the rest of the phone.'
    ],
    contribution: 'I built OctaviOS for the realme 3 Pro. Its RMX1851 configuration brings the system apps and interface changes together in a build for that phone.'
  },
  {
    slug: 'derpfest', name: 'DerpFest',
    url: 'https://derpfest.org/', org: 'DerpFest-AOSP',
    alt: 'DerpFest concept with a pale sun rising over angular berry-colored mountains',
    summary: 'An Android build with a Pixel-inspired launcher and custom notification effects.',
    tags: ['AOSP', 'Material Design', 'Launcher', 'Notifications'],
    problem: 'DerpFest takes familiar Android controls and adds ways to preview how a change will look. Edge lighting is a good example. A live animation can explain how often a light pulses more clearly than a number in a menu.',
    decisions: [
      'The project uses a consistent design language across the launcher, system interface and Settings.',
      'Its open-source launcher recreates the Pixel-style search bar at the bottom of the home screen.',
      'A notification preview in the upstream project shows how the color, width and timing of an edge light work together.'
    ],
    contribution: 'I built DerpFest for the realme 3 Pro, using RMX1851 as the device target. The project team develops the launcher and system features described above.'
  },
  {
    slug: 'voltage-os', name: 'VoltageOS',
    url: 'https://www.voltageos.com/', org: 'VoltageOS',
    alt: 'VoltageOS concept with a yellow and black zigzag landscape',
    summary: 'An AOSP-based build focused on privacy controls and a minimal set of preinstalled apps.',
    tags: ['AOSP', 'Privacy', 'App permissions', 'Android services'],
    problem: 'VoltageOS explores how much software a phone needs on first boot. It starts with the Android Open Source Project and keeps the default setup light so people can decide which apps and services to use.',
    decisions: [
      'The starting point is a minimal Android interface without a manufacturer’s bundled apps.',
      'The project emphasizes visibility into how apps and system services use personal data.',
      'The operating system and phone-specific code live in separate repositories, letting the project support different hardware configurations.'
    ],
    contribution: 'My VoltageOS build targeted the realme 3 Pro. That meant pairing the AOSP-based system with the configuration for RMX1851.'
  }
];

export const roms = entries.map(item => ({
  devices: redmiBuilds.has(item.slug) ? ['RMX1851','sweetin'] : ['RMX1851'],
  ...item, image: item.slug, rom: true, type: 'Android', role: 'Custom ROM builder',
  source: 'https://github.com/'+item.org+(item.sourcePath || ''),
  sourceLabel: item.sourcePath ? 'Build manifest' : 'Project GitHub'
}));
