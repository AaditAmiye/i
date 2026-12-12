export const APPLE_IMG = 'https://www.apple.com/v/macbook-pro/proled-xdr-display/b/images/overview';
export const APPLE_IN_IMG = 'https://www.apple.com/in/macbook-pro/proled-xdr-display/images/overview';
export const APPLE_MEDIA_A =
  'https://www.apple.com/105/media/us/macbook-pro/proled-xdr-display/2026/6d28dc1b-b32e-419e-8706-47639678b6da/anim';
export const APPLE_MEDIA_B =
  'https://www.apple.com/105/media/us/macbook-pro/proled-xdr-display/2026/39216fe3-403f-4234-847a-6b0247907b16/anim';

export const GLOBAL_NAV_ITEMS = [
  'Store',
  'Mac',
  'iPad',
  'iPhone',
  'Watch',
  'AirPods',
  'Home',
  'Entertainment',
  'Accessories',
  'Support',
] as const;

export interface HighlightSlide {
  id: string;
  tabLabel: string;
  caption: string;
  footnote?: string;
  videoLarge?: string;
  videoSmall?: string;
  poster: string;
  alt: string;
}

export const HIGHLIGHT_SLIDES: HighlightSlide[] = [
  {
    id: 'proled',
    tabLabel: 'PROLED XDR display',
    caption:
      'PROLED XDR. The world’s best laptop display. With true-to-life colour and unparalleled brightness and contrast.',
    videoLarge: `${APPLE_MEDIA_A}/highlights-proled/large.mp4`,
    videoSmall: `${APPLE_MEDIA_A}/highlights-proled/small.mp4`,
    poster: `${APPLE_IMG}/highlights/highlights_proled_endframe__cg0n8lwqorau_large.jpg`,
    alt: 'MacBook Pro with PROLED XDR Display, closed lid, silver colour, laptop opens to show vivid high-contrast video',
  },
  {
    id: 'touch',
    tabLabel: 'Touch',
    caption: 'Touch. A new dimension for pro workflows.',
    videoLarge: `${APPLE_MEDIA_B}/highlights-touch/large.mp4`,
    videoSmall: `${APPLE_MEDIA_B}/highlights-touch/small.mp4`,
    poster: `${APPLE_IMG}/highlights/highlights_touch_endframe__dngvf2dbrey6_large.jpg`,
    alt: 'Hands interacting directly on the MacBook Pro PROLED XDR Touch display',
  },
  {
    id: 'chip',
    tabLabel: 'M5 Pro and M5 Max chips',
    caption: 'M5 Pro and M5 Max chips. Superfast for demanding tasks.',
    videoLarge: `${APPLE_MEDIA_A}/highlights-chip/large.mp4`,
    videoSmall: `${APPLE_MEDIA_A}/highlights-chip/small.mp4`,
    poster: `${APPLE_IMG}/highlights/highlights_chip_endframe__ekeapu5ki4q6_large.jpg`,
    alt: 'Apple M5 Pro and M5 Max silicon chips glowing inside MacBook Pro',
  },
  {
    id: 'ai',
    tabLabel: 'AI',
    caption: 'A powerful platform for AI. Smart to the core.',
    videoLarge: `${APPLE_MEDIA_A}/highlights-ai/large.mp4`,
    videoSmall: `${APPLE_MEDIA_A}/highlights-ai/small.mp4`,
    poster: `${APPLE_IMG}/highlights/highlights_ai_endframe__bqk8jnbfa50i_large.jpg`,
    alt: 'On-device AI workloads and Apple Intelligence running on MacBook Pro',
  },
  {
    id: 'battery',
    tabLabel: 'Battery life',
    caption: 'Up to 24 hours of battery life. Work, create and play from anywhere.',
    footnote: '1',
    poster: `${APPLE_IMG}/highlights/highlights_battery__89lpli8q9cia_large.jpg`,
    alt: 'MacBook Pro running untethered all day with up to 24 hours of battery life',
  },
  {
    id: 'dynamic-island',
    tabLabel: 'Dynamic Island',
    caption: 'Dynamic Island. See your activities, alerts and notifications at a glance.',
    poster: `${APPLE_IMG}/highlights/highlights_dynamic_island__i1pbygj6rnu6_large.jpg`,
    alt: 'Dynamic Island at the top of the MacBook Pro PROLED XDR display',
  },
];

export interface ProductViewerChapter {
  id: string;
  label: string;
  title: string;
  body: string;
  video?: string;
  image?: string;
  alt: string;
  isColorChapter?: boolean;
}

export const PRODUCT_VIEWER_CHAPTERS: ProductViewerChapter[] = [
  {
    id: 'sizes',
    label: 'Sizes and weights',
    title: 'Sizes and weights.',
    body: 'The 14″ MacBook Pro weighs just 1.38 kg (3.0 lb.) and the 16″ MacBook Pro weighs just 1.82 kg (4.0 lb.).²',
    image: `${APPLE_IN_IMG}/product-viewer/pv_sizes__czm78wilkka6_large.jpg`,
    alt: '14-inch and 16-inch MacBook Pro with PROLED XDR Display side by side',
  },
  {
    id: 'colours',
    label: 'Colours',
    title: 'Colours.',
    body: 'Available in two stunning finishes. Shown in',
    image: `${APPLE_IMG}/product-viewer/pv_colors_spaceblack__f7rjyt5tgqmy_large.jpg`,
    alt: 'MacBook Pro with PROLED XDR Display in Space Black and Silver finishes',
    isColorChapter: true,
  },
  {
    id: 'display',
    label: 'Display',
    title: 'Display.',
    body: 'The spectacular PROLED XDR display features an industry-leading tandem OLED panel that provides up to 2,000 nits peak HDR and SDR brightness, a 1,00,00,000:1 contrast ratio and a wider colour gamut covering both P3 and Adobe RGB.',
    video: `${APPLE_MEDIA_A}/pv-display/large.mp4`,
    image: `${APPLE_IMG}/product-viewer/pv_display_endframe__dwp54j2jg6uu_large.jpg`,
    alt: 'PROLED XDR tandem OLED display closeup showing vivid contrast',
  },
  {
    id: 'touch',
    label: 'Touch',
    title: 'Touch.',
    body: 'Get hands-on with Multi-Touch gestures. Scroll, pinch, rotate, draw and more — right on screen.',
    video: `${APPLE_MEDIA_A}/pv-touch/large.mp4`,
    image: `${APPLE_IMG}/product-viewer/pv_touch_endframe__bfq405etvn9e_large.jpg`,
    alt: 'Using Multi-Touch directly on the MacBook Pro PROLED XDR Display',
  },
  {
    id: 'audio',
    label: 'Speakers and mics',
    title: 'Speakers and mics.',
    body: 'The best audio system in a laptop. A redesigned six-speaker sound system delivers improved clarity and 50% deeper bass. And a studio-quality three-mic array makes sure you come through loud and clear.',
    image: `${APPLE_IMG}/product-viewer/pv_audio__gaf3ic90b5m6_large.jpg`,
    alt: 'Six-speaker sound system with redesigned woofers and tweeters',
  },
  {
    id: 'camera',
    label: 'Camera',
    title: 'Camera.',
    body: 'The 12MP Center Stage camera keeps you in frame as you move around. Desk View lets you share your workspace. And advanced video stabilisation lets you touch the screen without causing your camera feed to shake.',
    image: `${APPLE_IMG}/product-viewer/pv_camera__eh81fhdqz8gi_large.jpg`,
    alt: '12MP Center Stage camera integrated near Dynamic Island',
  },
  {
    id: 'connectivity',
    label: 'Connectivity',
    title: 'Connectivity.',
    body: 'Three Thunderbolt 5 ports, an HDMI port, a MagSafe 3 port, an SDXC card slot, a headphone jack, Wi‑Fi 7³ and Bluetooth 6. Connect high-speed peripherals, transfer photos, work with multiple external displays and power up instantly.',
    image: `${APPLE_IMG}/product-viewer/pv_connectivity__crzs0ybgjb8m_large.jpg`,
    alt: 'Thunderbolt 5, HDMI, MagSafe 3, SDXC card slot and headphone jack ports',
  },
];

export const DISPLAY_STATS = [
  { pre: 'Up to', value: '1,000 nits', sub: 'sustained full-screen brightness', footnote: '4' },
  { pre: 'Up to', value: '2,000 nits', sub: 'peak HDR and SDR brightness' },
  { pre: '', value: '1,00,00,000:1', sub: 'contrast ratio' },
  { pre: '', value: 'True Tone', sub: 'technology' },
  { pre: '', value: 'P3 + Adobe RGB', sub: 'wide colour' },
  { pre: '', value: 'ProMotion', sub: 'adaptive 10–120Hz refresh rate' },
];

export const DISPLAY_GALLERY_CARDS = [
  {
    id: 'tandem-oled',
    heading: 'Tandem OLED.',
    copy: 'PROLED XDR combines two self-illuminating pixel layers for a jaw-dropping visual experience. Each pixel turns on and off independently, producing deep blacks right beside brilliant highlights — without the blooming and halos typical of backlit displays. And innovations in the OLED layers ensure greyscale accuracy and uniform brightness for greater contrast and clarity.',
    video: `${APPLE_MEDIA_A}/display-tandem/large.mp4`,
    image: `${APPLE_IMG}/display/display_tandem_endframe__c6kv1v962hea_large.jpg`,
    alt: 'Diodes light up as the image zooms out to reveal the PROLED XDR display',
  },
  {
    id: 'brightness',
    heading: 'Exceptional brightness and contrast.',
    copy: 'With 2,000 nits of peak brightness for HDR content, PROLED XDR delivers bright, specular highlights with breathtaking intensity. And with a remarkable 1,00,00,000:1 contrast ratio, even the deepest shadows retain incredible detail, bringing HDR content stunningly close to reality without compromise.',
    image: `${APPLE_IMG}/display/display_brightness__9jwqvzqyno2e_large.jpg`,
    alt: 'Studio photograph of water droplets standing out sharply against a pure black OLED background',
  },
  {
    id: 'engine',
    heading: 'Display engine intelligence.',
    copy: 'The display engine precisely controls the colour and luminance of every pixel at the sub-millisecond level, compensating for content, pixel use, temperature and environment all at once. The result is exceptional brightness uniformity and shadow detail, even in fast-motion content. It also monitors each pixel’s usage to preserve stunning image quality over time.',
    image: `${APPLE_IMG}/display/display_engine__cy3x9785hn8m_large.jpg`,
    alt: 'MacBook Pro with PROLED XDR Display showing a high-contrast workflow in Pixelmator Pro',
  },
  {
    id: 'color',
    heading: 'P3 + Adobe RGB.',
    copy: 'PROLED XDR offers you both P3 and Adobe RGB colour spaces. P3 provides consistency for HDR video and colour grading, while Adobe RGB is essential for designers and photographers when going to print. And cutting-edge calibration ensures that luminance, white point and colour gamut are precisely aligned with standard targets.',
    image: `${APPLE_IMG}/display/display_color__c3bkmdz8r9qq_large.jpg`,
    alt: '14-inch silver MacBook Pro with PROLED XDR Display showing vibrant red feathery portrait',
  },
  {
    id: 'clarity',
    heading: 'Incredible clarity in bright light.',
    copy: 'With up to 2,000 nits peak SDR brightness and a state-of-the-art anti-reflective coating, your screen is easy to read even in direct sunlight. And the nano-texture option further reduces reflections and glare to eliminate distractions while maintaining an excellent viewing experience.',
    image: `${APPLE_IMG}/display/display_texture__u9ixezta7eqy_large.jpg`,
    alt: 'Person using MacBook Pro with PROLED XDR Display outdoors in direct sunlight',
  },
];

export const TOUCH_GESTURES = [
  {
    title: 'Scroll.',
    copy: 'Move through content by sliding your finger across it.',
    icon: `${APPLE_IMG}/touch/icon_scroll__eurfyn4g6wqe_large.png`,
  },
  {
    title: 'Zoom.',
    copy: 'Pinch to zoom in on photos, documents, web pages and more.',
    icon: `${APPLE_IMG}/touch/icon_zoom__f0kr95lrchme_large.png`,
  },
  {
    title: 'Draw.',
    copy: 'Sketch and annotate directly on screen.',
    icon: `${APPLE_IMG}/touch/icon_draw__e9q0lsdqohiu_large.png`,
  },
];

export const TOUCH_CARDS = [
  {
    title: 'Using Touch in pro workflows.',
    copy: 'Product designers can interact with a 3D prototype directly on screen. Developers can test how Touch will feel in their iOS apps. And music producers can easily adjust faders and play virtual instruments with their fingers. With Touch, a world of possibilities is in your hands.',
    image: `${APPLE_IMG}/touch/touch_workflows__cl0dg9rowxiu_large.jpg`,
    alt: 'Hand reaching towards MacBook Pro PROLED XDR screen to interact with a high-res image',
  },
  {
    title: 'Using Touch in everyday tasks.',
    copy: 'Scroll through a Pages document. Pinch to zoom in on a photo. Drag and drop slides from one Keynote presentation to another. Double-tap a window to fill the screen, or flick it precisely into place. Gestures on the screen feel as intuitive as they do on a trackpad.',
    image: `${APPLE_IMG}/touch/touch_everyday__bomcb8ce69te_large.jpg`,
    alt: 'User resizing a macOS window directly on screen with their fingertip',
  },
];

export const DYNAMIC_ISLAND_TABS = [
  {
    id: 'spotlight',
    label: 'Spotlight',
    appCaption: 'Adobe After Effects',
    description:
      'Quickly find what you’re looking for on your Mac — including documents, images, contacts and emails. You can also open apps, send a message or see your Clipboard history.⁷',
    image: `${APPLE_IMG}/dynamic-island/spotlight__6uaq6qqra0i2_large.jpg`,
    alt: 'Dynamic Island showing Spotlight search results over Adobe After Effects',
  },
  {
    id: 'live-activities',
    label: 'Live Activities',
    appCaption: 'Adobe Acrobat',
    description:
      'Get real-time updates at a glance. Pick up a call, accept an AirDrop request, track your food delivery or pause a song with a tap of your finger.⁸',
    image: `${APPLE_IMG}/dynamic-island/live-activities__blh7kltubg1y_large.jpg`,
    alt: 'Dynamic Island displaying Live Activities over Adobe Acrobat',
  },
  {
    id: 'siri-ai',
    label: 'Siri AI',
    appCaption: 'Siri AI',
    description:
      'Siri AI is your conversational AI assistant with entirely new capabilities.⁷ Ask open-ended questions, brainstorm ideas for work or creative projects, and engage in natural, back‑and‑forth conversations.',
    note: 'Siri AI is available in English. Usage limits may apply.',
    image: `${APPLE_IMG}/dynamic-island/siri-ai__fr4kspu2reeu_large.jpg`,
    alt: 'Dynamic Island expanding with Siri AI conversational interface',
  },
];

export interface BenchmarkGroup {
  id: string;
  label: string;
  headline: string;
  footnote: string;
  bars: { label: string; multiplier: number; isBaseline?: boolean }[];
}

export const PERFORMANCE_BENCHMARKS: Record<'m5-pro' | 'm5-max', Record<'14' | '16', BenchmarkGroup[]>> = {
  'm5-pro': {
    '14': [
      {
        id: 'llm',
        label: 'LLM prompt processing',
        headline: 'Faster time to first token performance',
        footnote: '10',
        bars: [
          { label: '14″ MacBook Pro with PROLED XDR Display and M5 Pro', multiplier: 10.9 },
          { label: '14″ MacBook Pro with M4 Pro', multiplier: 2.7 },
          { label: '14″ MacBook Pro with M1 Pro (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'image',
        label: 'AI image generation',
        headline: 'Faster text-to-image performance',
        footnote: '12',
        bars: [
          { label: '14″ MacBook Pro with PROLED XDR Display and M5 Pro', multiplier: 7.6 },
          { label: '14″ MacBook Pro with M4 Pro', multiplier: 2.1 },
          { label: '14″ MacBook Pro with M1 Pro (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: '3d',
        label: '3D rendering',
        headline: 'Faster render performance in Maxon Redshift',
        footnote: '13',
        bars: [
          { label: '14″ MacBook Pro with PROLED XDR Display and M5 Pro', multiplier: 5.1 },
          { label: '14″ MacBook Pro with M4 Pro', multiplier: 3.6 },
          { label: '14″ MacBook Pro with M1 Pro (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'effects',
        label: 'Effect rendering',
        headline: 'Faster render performance in DaVinci Resolve Studio',
        footnote: '14',
        bars: [
          { label: '14″ MacBook Pro with PROLED XDR Display and M5 Pro', multiplier: 4.9 },
          { label: '14″ MacBook Pro with M4 Pro', multiplier: 3.3 },
          { label: '14″ MacBook Pro with M1 Pro (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'code',
        label: 'Code compiling',
        headline: 'Faster project build performance in Xcode',
        footnote: '15',
        bars: [
          { label: '14″ MacBook Pro with PROLED XDR Display and M5 Pro', multiplier: 2.2 },
          { label: '14″ MacBook Pro with M4 Pro', multiplier: 1.7 },
          { label: '14″ MacBook Pro with M1 Pro (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'gaming',
        label: 'Gaming',
        headline: 'Faster gaming performance with ray tracing in Cyberpunk 2077: Ultimate',
        footnote: '16',
        bars: [
          { label: '14″ MacBook Pro with PROLED XDR Display and M5 Pro', multiplier: 1.5 },
          { label: '14″ MacBook Pro with M4 Pro (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
    ],
    '16': [
      {
        id: 'llm',
        label: 'LLM prompt processing',
        headline: 'Faster time to first token performance',
        footnote: '17',
        bars: [
          { label: '16″ MacBook Pro with PROLED XDR Display and M5 Pro', multiplier: 10.9 },
          { label: '16″ MacBook Pro with M4 Pro', multiplier: 2.7 },
          { label: '16″ MacBook Pro with M1 Pro (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'image',
        label: 'AI image generation',
        headline: 'Faster text-to-image performance',
        footnote: '18',
        bars: [
          { label: '16″ MacBook Pro with PROLED XDR Display and M5 Pro', multiplier: 7.7 },
          { label: '16″ MacBook Pro with M4 Pro', multiplier: 2.1 },
          { label: '16″ MacBook Pro with M1 Pro (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: '3d',
        label: '3D rendering',
        headline: 'Faster render performance in Maxon Redshift',
        footnote: '19',
        bars: [
          { label: '16″ MacBook Pro with PROLED XDR Display and M5 Pro', multiplier: 5.3 },
          { label: '16″ MacBook Pro with M4 Pro', multiplier: 3.6 },
          { label: '16″ MacBook Pro with M1 Pro (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'effects',
        label: 'Effect rendering',
        headline: 'Faster render performance in DaVinci Resolve Studio',
        footnote: '20',
        bars: [
          { label: '16″ MacBook Pro with PROLED XDR Display and M5 Pro', multiplier: 5.0 },
          { label: '16″ MacBook Pro with M4 Pro', multiplier: 3.3 },
          { label: '16″ MacBook Pro with M1 Pro (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'code',
        label: 'Code compiling',
        headline: 'Faster project build performance in Xcode',
        footnote: '21',
        bars: [
          { label: '16″ MacBook Pro with PROLED XDR Display and M5 Pro', multiplier: 2.4 },
          { label: '16″ MacBook Pro with M4 Pro', multiplier: 1.8 },
          { label: '16″ MacBook Pro with M1 Pro (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'gaming',
        label: 'Gaming',
        headline: 'Faster gaming performance with ray tracing in Cyberpunk 2077: Ultimate',
        footnote: '22',
        bars: [
          { label: '16″ MacBook Pro with PROLED XDR Display and M5 Pro', multiplier: 1.5 },
          { label: '16″ MacBook Pro with M4 Pro (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
    ],
  },
  'm5-max': {
    '14': [
      {
        id: 'llm',
        label: 'LLM prompt processing',
        headline: 'Faster time to first token performance',
        footnote: '11',
        bars: [
          { label: '14″ MacBook Pro with PROLED XDR Display and M5 Max', multiplier: 12.0 },
          { label: '14″ MacBook Pro with M4 Max', multiplier: 2.8 },
          { label: '14″ MacBook Pro with M1 Max (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'image',
        label: 'AI image generation',
        headline: 'Faster text-to-image performance',
        footnote: '23',
        bars: [
          { label: '14″ MacBook Pro with PROLED XDR Display and M5 Max', multiplier: 8.1 },
          { label: '14″ MacBook Pro with M4 Max', multiplier: 2.2 },
          { label: '14″ MacBook Pro with M1 Max (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: '3d',
        label: '3D rendering',
        headline: 'Faster render performance in Maxon Redshift',
        footnote: '24',
        bars: [
          { label: '14″ MacBook Pro with PROLED XDR Display and M5 Max', multiplier: 5.0 },
          { label: '14″ MacBook Pro with M4 Max', multiplier: 3.6 },
          { label: '14″ MacBook Pro with M1 Max (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'effects',
        label: 'Effect rendering',
        headline: 'Faster render performance in DaVinci Resolve Studio',
        footnote: '25',
        bars: [
          { label: '14″ MacBook Pro with PROLED XDR Display and M5 Max', multiplier: 5.3 },
          { label: '14″ MacBook Pro with M4 Max', multiplier: 1.8 },
          { label: '14″ MacBook Pro with M1 Max (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'code',
        label: 'Code compiling',
        headline: 'Faster project build performance in Xcode',
        footnote: '26',
        bars: [
          { label: '14″ MacBook Pro with PROLED XDR Display and M5 Max', multiplier: 2.1 },
          { label: '14″ MacBook Pro with M4 Max', multiplier: 1.9 },
          { label: '14″ MacBook Pro with M1 Max (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'gaming',
        label: 'Gaming',
        headline: 'Faster gaming performance with ray tracing in Cyberpunk 2077: Ultimate',
        footnote: '27',
        bars: [
          { label: '14″ MacBook Pro with PROLED XDR Display and M5 Max', multiplier: 1.4 },
          { label: '14″ MacBook Pro with M4 Max (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
    ],
    '16': [
      {
        id: 'llm',
        label: 'LLM prompt processing',
        headline: 'Faster time to first token performance',
        footnote: '28',
        bars: [
          { label: '16″ MacBook Pro with PROLED XDR Display and M5 Max', multiplier: 10.6 },
          { label: '16″ MacBook Pro with M4 Max', multiplier: 2.7 },
          { label: '16″ MacBook Pro with M1 Max (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'image',
        label: 'AI image generation',
        headline: 'Faster text-to-image performance',
        footnote: '29',
        bars: [
          { label: '16″ MacBook Pro with PROLED XDR Display and M5 Max', multiplier: 7.3 },
          { label: '16″ MacBook Pro with M4 Max', multiplier: 2.1 },
          { label: '16″ MacBook Pro with M1 Max (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: '3d',
        label: '3D rendering',
        headline: 'Faster render performance in Maxon Redshift',
        footnote: '30',
        bars: [
          { label: '16″ MacBook Pro with PROLED XDR Display and M5 Max', multiplier: 5.0 },
          { label: '16″ MacBook Pro with M4 Max', multiplier: 3.6 },
          { label: '16″ MacBook Pro with M1 Max (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'effects',
        label: 'Effect rendering',
        headline: 'Faster render performance in DaVinci Resolve Studio',
        footnote: '31',
        bars: [
          { label: '16″ MacBook Pro with PROLED XDR Display and M5 Max', multiplier: 5.0 },
          { label: '16″ MacBook Pro with M4 Max', multiplier: 1.7 },
          { label: '16″ MacBook Pro with M1 Max (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'code',
        label: 'Code compiling',
        headline: 'Faster project build performance in Xcode',
        footnote: '32',
        bars: [
          { label: '16″ MacBook Pro with PROLED XDR Display and M5 Max', multiplier: 2.4 },
          { label: '16″ MacBook Pro with M4 Max', multiplier: 2.1 },
          { label: '16″ MacBook Pro with M1 Max (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
      {
        id: 'gaming',
        label: 'Gaming',
        headline: 'Faster gaming performance with ray tracing in Cyberpunk 2077: Ultimate',
        footnote: '33',
        bars: [
          { label: '16″ MacBook Pro with PROLED XDR Display and M5 Max', multiplier: 1.4 },
          { label: '16″ MacBook Pro with M4 Max (baseline)', multiplier: 1.0, isBaseline: true },
        ],
      },
    ],
  },
};

export const SIRI_AI_CARDS = [
  {
    title: 'Siri AI understands your personal context.',
    copy: 'Siri AI can find relevant answers to what you’re looking for — just ask. Search for a photo from years ago, easily locate an email buried in your inbox or pull up a note you saved on your Mac.',
    image: `${APPLE_IMG}/ai/ai_siri__ddu0nk1gfo66_large.jpg`,
    alt: 'Siri AI retrieving personal context across Photos, Mail, and Notes',
  },
  {
    title: 'Do more in more apps.',
    copy: 'Siri AI can take actions in apps like Messages, Music, Reminders and more based on what you’re doing in the moment. Quickly edit a message you just sent or add a song from a show you’re watching to your workout playlist.',
    image: `${APPLE_IMG}/ai/ai_apps__f16p1n1jb76m_large.jpg`,
    alt: 'Siri AI taking actions across Messages, Music, and Reminders',
  },
  {
    title: 'Safari works smarter for you.',
    copy: 'Safari Notify Me monitors pages for changes — such as software releases — and alerts you when it’s time to act.',
    image: `${APPLE_IMG}/ai/ai_safari__x88vgru0laay_large.jpg`,
    alt: 'Safari Notify Me alerting the user to page updates',
  },
  {
    title: 'Describe a shortcut.',
    copy: 'Automate daily tasks with a simple description. Just describe what you need, and Shortcuts connects actions across multiple apps to get it done.',
    image: `${APPLE_IMG}/ai/ai_describe__ga78do4zhg6e_large.jpg`,
    alt: 'Creating a multi-app workflow in Shortcuts using natural language',
  },
];

export const WORKFLOW_TABS = [
  {
    id: 'ai',
    label: 'AI',
    appName: 'Draw Things',
    heading: 'Born to run.',
    copy: 'Mac is optimised to handle the world’s most advanced AI apps. Run image generation apps like Comfy Desktop and Draw Things, LLM apps like Msty Studio and LM Studio and video enhancement apps like Topaz Video.',
    image: `${APPLE_IMG}/workflows/workflows_ai__bxjp48ogiwuq_large.jpg`,
  },
  {
    id: 'coding',
    label: 'Coding',
    appName: 'Xcode',
    heading: 'Get with the program.',
    copy: 'Run virtual machines and develop code across the stack. Use AI tools to help you build apps, save time with predictive code completion and test iOS software directly on screen with Touch in Xcode. Use tools like Unity Editor, Create ML, TensorFlow, PyTorch, NAG Fortran Compiler, Docker, IntelliJ IDEA and more.',
    image: `${APPLE_IMG}/workflows/workflows_coding__68y0cx3vmoyi_large.jpg`,
  },
  {
    id: 'photo',
    label: 'Photo editing',
    appName: 'Adobe Photoshop',
    heading: 'Handle large image files, no sweat.',
    copy: 'Edit and retouch photos whether in the studio or on location with apps like Adobe Lightroom, Adobe Photoshop, Capture One, Pixelmator Pro, Topaz Photo, DxO PhotoLab 10 and more.',
    image: `${APPLE_IMG}/workflows/workflows_photo_editing__1hmm7v9qzya2_large.jpg`,
  },
  {
    id: 'video',
    label: 'Video',
    appName: 'DaVinci Resolve Studio',
    heading: 'Cut to the chase.',
    copy: 'Fly through 8K footage and tackle motion graphics and compositing with superfast render times. For virtual productions, genlock³⁵ keeps cameras and displays perfectly synchronised for real-time visual rendering. Create your masterpiece with tools like DaVinci Resolve Studio, Adobe Premiere, Final Cut Pro, Motion, Adobe After Effects, Nuke by Foundry and more.',
    image: `${APPLE_IMG}/workflows/workflows_video_editing__bugh1s742pjm_large.jpg`,
  },
  {
    id: 'business',
    label: 'Business',
    appName: 'JupyterLab, Microsoft PowerPoint, Terminal',
    heading: 'Multitask like a boss.',
    copy: 'Create documents and presentations and collaborate across apps and video conferences — and do it all at once. Keep business moving with Microsoft 365, Claude, Slack, Zoom, Figma, Keynote and more.',
    image: `${APPLE_IMG}/workflows/workflows_business__f79xzccpxh2e_large.jpg`,
  },
  {
    id: 'stem',
    label: 'STEM',
    appName: 'MATLAB',
    heading: 'Make Mac your lab partner.',
    copy: 'Run complex simulations or DNA sequencing, or analyse large datasets in any STEM environment. Use tools like MATLAB, NASA TetrUSS, Oxford Nanopore MinKNOW, Falcon MD, Shapr3D, SurgicalAR, Vectorworks, Archicad and more.',
    image: `${APPLE_IMG}/workflows/workflows_stem__fbzlf1boa3am_large.jpg`,
  },
  {
    id: '3d',
    label: '3D animation and design',
    appName: 'Maxon Cinema 4D',
    heading: 'Bring your imagination to life.',
    copy: 'Build intricate texturing in 3D artwork and use gestures to manipulate objects directly on screen in Blender with Touch. Create complex animations and render high-resolution scenes with Maxon Cinema 4D, Maxon Redshift, Autodesk Maya, Adobe Substance Painter, Houdini and more.',
    image: `${APPLE_IMG}/workflows/workflows_3d__b3p2tqxwaple_large.jpg`,
  },
  {
    id: 'music',
    label: 'Music production',
    appName: 'Avid Pro Tools',
    heading: 'Produce the whole album.',
    copy: 'Compose, record and mix across thousands of tracks with hundreds of plug-ins in real time. And use Touch to control faders and instruments directly in Logic Pro. Make it all happen with apps like Logic Pro, Avid Pro Tools, Ableton Live, Cubase, Adobe Audition, FL Studio, MainStage and more.',
    image: `${APPLE_IMG}/workflows/workflows_music__cco6ucazrq4i_large.jpg`,
  },
  {
    id: 'medical',
    label: 'Medical imaging',
    appName: 'Falcon MD',
    heading: 'The picture of health.',
    copy: 'With new DICOM medical imaging reference modes, the PROLED XDR display can be used to review medical images with outstanding greyscale accuracy and contrast when used for research and educational purposes.⁶ And it can easily be switched back to a default preset for general use.',
    image: `${APPLE_IMG}/workflows/workflows_medical__gihuli3xfgii_large.jpg`,
  },
  {
    id: 'gaming',
    label: 'Gaming',
    appName: 'CONTROL Resonant',
    heading: 'Play favourites.',
    copy: 'Enjoy immersive gaming thanks to the exceptional graphics capabilities, PROLED XDR display, ProMotion and six-speaker sound system with Spatial Audio. Turn on Game Mode for smoother frame rates. And play titles like CONTROL Resonant, Valheim, Crimson Desert Enhanced, Palworld, Cyberpunk 2077: Ultimate and more.',
    image: `${APPLE_IMG}/workflows/workflows_gaming__bf98f7lncavm_large.jpg`,
  },
];

export const AUDIO_CAMERA_TABS = [
  {
    id: 'audio',
    label: 'Audio',
    heading: 'More boom to fill the room.',
    copy: 'Six speakers with an all-new woofer design deliver 50% deeper bass. Updated tweeters shape sound dispersion for remarkable clarity. Spatial Audio and Dolby Atmos wrap you in immersive sound for music and movies. And a studio-quality three-mic array with Voice Isolation keeps your voice crisp and clear, even in a noisy room.',
    image: `${APPLE_IMG}/audio/audio__e0xuxk3hk12e_large.jpg`,
    alt: 'Acoustic waveform radiating from MacBook Pro six-speaker sound system',
  },
  {
    id: 'camera',
    label: 'Camera',
    heading: 'You, always in view.',
    copy: 'The 12MP Center Stage camera with Desk View keeps you in frame during video calls, even as you move or when more people join your frame. And advanced video stabilisation lets you touch the screen without causing your camera feed to shake.',
    image: `${APPLE_IMG}/audio/camera__eu9etvohj2eu_large.jpg`,
    alt: '12MP Center Stage camera video call with Desk View on MacBook Pro',
  },
];

export const PORTS_ITEMS = [
  { label: 'MagSafe 3', icon: `${APPLE_IMG}/ports/icon_magsafe__bq8zci5idoaa_large.png` },
  { label: 'HDMI', icon: `${APPLE_IMG}/ports/icon_hdmi__busqr4fe955y_large.png` },
  { label: 'Headphone jack', icon: `${APPLE_IMG}/ports/icon_headphone_jack__dmrru9icoo2u_large.png` },
  { label: '3x Thunderbolt 5', icon: `${APPLE_IMG}/ports/icon_thunderbolt__c86rs2fym18i_large.png` },
  { label: 'SDXC', icon: `${APPLE_IMG}/ports/icon_sdxc__bsejtm1qummu_large.png` },
  { label: 'Up to 4 external displays', icon: `${APPLE_IMG}/ports/icon_display__fbwwvwk1rpim_large.png` },
];

export const SECURITY_CARDS = [
  {
    title: 'Touch ID.',
    copy: 'Unlock your Mac, sign in to apps and make secure payments with your fingertip. The Secure Enclave keeps your fingerprint data safe.',
    image: `${APPLE_IMG}/security/security_touch_id__eli6kf75imye_large.jpg`,
    alt: 'Touch ID sensor on MacBook Pro keyboard',
  },
  {
    title: 'Passwords app.',
    copy: 'Store your passwords and passkeys with end-to-end encryption, manage them across devices with iCloud Keychain and receive alerts if any are at risk.',
    image: `${APPLE_IMG}/security/security_passwords__bdxbw3hn6fle_large.jpg`,
    alt: 'Passwords app showing encrypted passkeys and security alerts',
  },
  {
    title: 'FileVault.',
    copy: 'Encrypt and protect your files and data without having to think about it.',
    image: `${APPLE_IMG}/security/security_firevault__fjwjmittq3e6_large.jpg`,
    alt: 'FileVault disk encryption active on macOS',
  },
  {
    title: 'Find My.',
    copy: 'Locate your misplaced Mac and remotely lock or erase it if needed.',
    image: `${APPLE_IMG}/security/security_find_my__fj4vgqutuc2u_large.jpg`,
    alt: 'Find My map locating a MacBook Pro',
  },
];

export interface UpgraderCard {
  id: string;
  type: 'photo' | 'icon' | 'stat';
  text?: string;
  emphasis?: string;
  statPre?: string;
  statBig?: string;
  statPost?: string;
  image?: string;
  colSpan?: string;
}

export const UPGRADER_OPTIONS = {
  m1: {
    label: '14″ or 16″ with M1 Pro or M1 Max',
    cards: [
      {
        id: 'm1-oled',
        type: 'photo' as const,
        text: 'PROLED XDR display with 2,000 nits peak HDR brightness.',
        image: `${APPLE_IMG}/upgraders/upgraders_tandem_oled__chuhvsgwbyz6_large.jpg`,
        colSpan: 'md:col-span-2',
      },
      {
        id: 'm1-ai',
        type: 'icon' as const,
        text: 'Up to ',
        emphasis: '12x faster',
        statPost: ' for AI with Neural Accelerators in the GPU.¹¹',
        image: `${APPLE_IMG}/upgraders/upgraders_icon_chip__elwijdev8zue_large.png`,
      },
      {
        id: 'm1-touch',
        type: 'photo' as const,
        text: 'On-screen Touch capabilities.',
        image: `${APPLE_IMG}/upgraders/upgraders_touch_display__e15nf8v4rok2_large.jpg`,
      },
      {
        id: 'm1-gpu',
        type: 'icon' as const,
        text: 'Incredible GPU performance for demanding graphics tasks and gaming.',
        image: `${APPLE_IMG}/upgraders/upgraders_icon_gaming__cj6phd59peqa_large.png`,
      },
      {
        id: 'm1-design',
        type: 'photo' as const,
        text: 'New, lighter design.',
        image: `${APPLE_IMG}/upgraders/upgraders_design__cwi0bk3ven8m_large.jpg`,
      },
      {
        id: 'm1-storage',
        type: 'stat' as const,
        statPre: 'Up to',
        statBig: '2x faster',
        statPost: 'storage.³⁶',
      },
    ],
  },
  intel: {
    label: '15″ or 16″ Intel-based',
    cards: [
      {
        id: 'intel-oled',
        type: 'photo' as const,
        text: 'PROLED XDR display with Touch.',
        image: `${APPLE_IMG}/upgraders/upgraders_tandem_oled__chuhvsgwbyz6_large.jpg`,
        colSpan: 'md:col-span-2',
      },
      {
        id: 'intel-ai',
        type: 'icon' as const,
        text: 'A powerful platform for AI, featuring Neural Accelerators in the GPU.',
        image: `${APPLE_IMG}/upgraders/upgraders_icon_chip__elwijdev8zue_large.png`,
      },
      {
        id: 'intel-gpu',
        type: 'icon' as const,
        text: 'More detailed graphics and gaming with hardware-accelerated ray tracing.',
        image: `${APPLE_IMG}/upgraders/upgraders_icon_gaming__cj6phd59peqa_large.png`,
      },
      {
        id: 'intel-battery',
        type: 'stat' as const,
        statPre: 'Up to',
        statBig: '13 more hours',
        statPost: 'battery life. (Up to 24 hours total.)¹',
      },
      {
        id: 'intel-ports',
        type: 'icon' as const,
        text: 'HDMI, Thunderbolt 5, SDXC, MagSafe, Wi-Fi 7³ and Bluetooth 6.',
        image: `${APPLE_IMG}/upgraders/upgraders_icon_ports__cr4qnq5xcimq_large.png`,
      },
      {
        id: 'intel-siri',
        type: 'icon' as const,
        text: 'Apple Intelligence and Siri AI. More personal. More powerful.⁷',
        image: `${APPLE_IMG}/upgraders/upgraders_icon_siri_ai__pwmiidvpp9u2_large.png`,
      },
    ],
  },
};

export interface IncentiveCard {
  id: string;
  eyebrow: string;
  headline: string;
  subcopy: string;
  image: string;
  modalTitle: string;
  modalBody: string;
  modalNote?: string;
  modalCta: string;
  qrCode?: string;
}

export const INCENTIVE_CARDS: IncentiveCard[] = [
  {
    id: 'ways-to-buy',
    eyebrow: 'Ways to Buy',
    headline: 'Monthly payment options are available.',
    subcopy: 'Choose the easy way to finance with convenient monthly payment options.',
    image: `${APPLE_IN_IMG}/incentive/incentive_apple_card__dysy2lfptbcm_large.jpg`,
    modalTitle: 'Payments made easy.',
    modalBody:
      'No matter how you like to buy, we have an option that works for you. You can pay with credit or debit card, RuPay, UPI, Net Banking and credit or debit card EMI with most leading banks.# Or cover your interest on eligible products when you choose to pay with No Cost EMI for up to 6 months from most leading banks.◊ GST invoicing is available for business customers at checkout.',
    modalNote: '#Available payment types may differ between Apple Stores and Apple Store Online.',
    modalCta: 'Configure & Buy',
  },
  {
    id: 'education',
    eyebrow: 'Education Pricing',
    headline: 'Save on Mac with education pricing.**',
    subcopy: 'Available to college students and educators.**',
    image: `${APPLE_IMG}/incentive/incentive_education_v2__cya722c7z42u_large.jpg`,
    modalTitle: 'Shop our Education Store and save.',
    modalBody:
      'You can save on Mac, iPad, Apple Watch and more with Apple education pricing. It’s available to current and newly accepted college students and their parents, as well as faculty, staff and homeschool teachers of all grade levels.**',
    modalCta: 'Explore Education Savings',
  },
  {
    id: 'customise',
    eyebrow: 'Customise Your Mac',
    headline: 'Customise your Mac.',
    subcopy: 'Choose your chip, memory, storage, even colour.',
    image: `${APPLE_IMG}/incentive/incentive_customize__cpquv25y9c3m_large.jpg`,
    modalTitle: 'Build the Mac that’s best for you.',
    modalBody:
      'When you buy online at Apple, you can customise your Mac just the way you want. Whether you need an extra-powerful chip, more memory or additional storage, you can tailor any new Mac to suit your needs.',
    modalCta: 'Customise MacBook Pro',
  },
  {
    id: 'guided-shopping',
    eyebrow: 'Guided Shopping',
    headline: 'Shop live with a Specialist.',
    subcopy: 'Let us help you find what you need and answer all your questions, one-to-one, at an Apple Store or online.',
    image: `${APPLE_IN_IMG}/incentive/incentive_support__eb0mcgjrlfwy_large.jpg`,
    modalTitle: 'Get help finding what’s right for you.',
    modalBody:
      'Specialists are here to answer your questions about all things Apple. Shop one-to-one with an Apple Specialist live at an Apple Store or online.',
    modalCta: 'Shop MacBook Pro',
  },
  {
    id: 'trade-in',
    eyebrow: 'Apple Trade In',
    headline: 'Save with Apple Trade In.',
    subcopy: 'Get credit towards your next Mac when you trade in an eligible device at an Apple Store.³⁶',
    image: `${APPLE_IMG}/incentive/incentive_tradein__7dk6x6sv5aay_large.jpg`,
    modalTitle: 'Save with Apple Trade In.',
    modalBody:
      'Exchange your eligible Mac in person at an Apple Store. From getting an estimate to returning your device, we’ll help every step of the way.',
    modalCta: 'Find an Apple Store',
  },
  {
    id: 'delivery',
    eyebrow: 'Delivery and Pickup',
    headline: 'Get flexible delivery and easy pickup.',
    subcopy: 'Get free delivery or pickup at your Apple Store.',
    image: `${APPLE_IMG}/incentive/incentive_delivery__u8y1tht94pee_large.jpg`,
    modalTitle: 'Flexible delivery and pickup options.',
    modalBody:
      'Get your new Apple products quickly and easily with a handful of delivery and pickup options to choose from. Place your order online and pick it up at a local Apple Store, or enjoy free delivery straight to your door.',
    modalCta: 'Order Now',
  },
  {
    id: 'setup',
    eyebrow: 'Personal Setup',
    headline: 'Meet your new Mac with Personal Setup.',
    subcopy: 'Get one-to-one help with data transfer, the latest features and more.',
    image: `${APPLE_IMG}/incentive/incentive_setup__cakiyr6vp3zm_large.jpg`,
    modalTitle: 'Meet your new Mac with Personal Setup.',
    modalBody:
      'When you buy your new Mac directly from Apple, you’ll get access to Personal Setup. In these online sessions, a Specialist can guide you through setup and data transfer or focus on features that help you make the most of your Mac.',
    modalCta: 'Explore MacBook Pro',
  },
  {
    id: 'apple-store-app',
    eyebrow: 'Apple Store App',
    headline: 'Explore a shopping experience designed around you.',
    subcopy: 'Use the Apple Store app to get a more personal way to shop.',
    image: `${APPLE_IMG}/incentive/incentive_apple_store__dbcn4ihmm56q_large.jpg`,
    modalTitle: 'Shop in the Apple Store app, tailored specifically for you.',
    modalBody:
      'Get personalised product recommendations, compare models, access your Saved Items and track your orders. And opt in today to get updates on new products, promotions, flexible payment options and store events.',
    qrCode: `${APPLE_IMG}/incentive/apple_store_app_qr_code__bwvrqqs3vdma_large.png`,
    modalCta: 'Done',
  },
];

export const ENVIRONMENT_CARDS = [
  {
    headline: 'Made with 55% recycled material by weight.',
    icon: `${APPLE_IMG}/environment/icon_recycling__bmrqf6woz43m_large.png`,
  },
  {
    headline: 'Manufactured with 45% renewable electricity.',
    icon: `${APPLE_IMG}/environment/icon_electricity__ces1u0a99byq_large.png`,
  },
  {
    headline: 'Ships in 100% fibre‑based packaging.',
    icon: `${APPLE_IMG}/environment/icon_package__gk748b7e1y2y_large.png`,
  },
];

export const VALUES_CARDS = [
  {
    headline: 'A plan as innovative as our products.',
    body: 'We’re committed to bringing net emissions to zero across our entire carbon footprint by 2030.',
    linkLabel: 'Learn more about environment',
    icon: `${APPLE_IMG}/values/icon_environment__jrqwgfiee26i_large.png`,
  },
  {
    headline: 'Privacy. That’s Apple.',
    body: 'Privacy is a fundamental human right. Every product and service is designed to help keep your data safe and secure.',
    linkLabel: 'Learn more about privacy',
    icon: `${APPLE_IMG}/values/icon_privacy__fvr649niq1yu_large.png`,
  },
  {
    headline: 'Innovation that’s accessible by design.',
    body: 'Our products and services are designed for everyone, with built-in features to help you do what you love, your way.',
    linkLabel: 'Learn more about accessibility',
    icon: `${APPLE_IMG}/values/icon_accessibility__bym04eik118i_large.png`,
  },
];

export const MAC_INDEX_COLUMNS = [
  {
    heading: 'Explore Mac',
    primary: [
      'Explore All Mac',
      'MacBook Neo',
      'MacBook Air',
      'MacBook Pro',
      'iMac',
      'Mac mini',
      'Mac Studio',
      'Displays',
    ],
    secondary: ['Compare Mac', 'Switch from PC to Mac'],
  },
  {
    heading: 'Shop Mac',
    primary: ['Shop Mac', 'Mac Accessories', 'Ways to Buy', 'Personal Setup'],
    secondary: [],
  },
  {
    heading: 'More from Mac',
    primary: [
      'Mac Support',
      'AppleCare',
      'macOS',
      'Apple Intelligence',
      'Apps by Apple',
      'Better with iPhone',
      'iCloud+',
      'Mac for Business',
      'Education',
    ],
    secondary: [],
  },
];

export const FOOTER_DIRECTORY = [
  {
    columns: [
      {
        title: 'Shop and Learn',
        links: ['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'AirPods', 'Home', 'AirTag', 'Accessories', 'Gift Cards'],
      },
      {
        title: 'Apple Wallet',
        links: ['Wallet', 'Apple Pay'],
      },
    ],
  },
  {
    columns: [
      {
        title: 'Account',
        links: ['Manage Your Apple Account', 'Apple Store Account', 'iCloud.com'],
      },
      {
        title: 'Entertainment',
        links: ['Apple TV', 'Apple Music', 'Apple Arcade', 'Apple Fitness+', 'Apple Podcasts', 'Apple Books', 'App Store'],
      },
    ],
  },
  {
    columns: [
      {
        title: 'Apple Store',
        links: [
          'Find a Store',
          'Genius Bar',
          'Today at Apple',
          'Group Reservations',
          'Apple Camp',
          'Apple Trade In',
          'Ways to Buy',
          'Recycling Programme',
          'Order Status',
          'Shopping Help',
        ],
      },
    ],
  },
  {
    columns: [
      {
        title: 'For Business',
        links: ['Apple and Business', 'Shop for Business'],
      },
      {
        title: 'For Education',
        links: ['Apple and Education', 'Shop for Education', 'Shop for University'],
      },
      {
        title: 'For Healthcare',
        links: ['Apple and Healthcare'],
      },
      {
        title: 'For Government',
        links: ['Apple and Government'],
      },
    ],
  },
  {
    columns: [
      {
        title: 'Apple Values',
        links: ['Accessibility', 'Education', 'Environment', 'Privacy', 'Supply Chain Innovation'],
      },
      {
        title: 'About Apple',
        links: ['Newsroom', 'Apple Leadership', 'Career Opportunities', 'Investors', 'Ethics & Compliance', 'Events', 'Contact Apple'],
      },
    ],
  },
];

export const FOOTNOTES_LEGAL = [
  '*Listed pricing is Maximum Retail Price (inclusive of all taxes).',
  '‡Includes instant cashback and No Cost EMI. No Cost EMI is available with the purchase of an eligible product made using qualifying cards on 3- or 6-month tenures from most leading card issuers. Instant cashback is available with qualifying American Express, Axis Bank and ICICI Bank cards only. Minimum transaction value of ₹10001 applies.',
  '**Education pricing is available to current and newly accepted university students and their parents, as well as faculty, staff and homeschool teachers of all grade levels.',
  '1. Testing conducted by Apple in September 2026 using pre-production 16″ MacBook Pro with PROLED XDR Display systems with Apple M5 Pro, 18-core CPU, 20-core GPU, 48GB of unified memory and 2TB SSD. Battery life varies by use, configuration and environmental factors.',
  '2. Weight varies by configuration and manufacturing process.',
  '3. Wi-Fi 7 availability varies by country and region.',
  '4. In temperatures less than 25° C.',
  '6. DICOM medical imaging reference modes are intended for research and educational purposes and not for clinical diagnosis.',
  '7. Apple Intelligence and Siri AI are available in English on Mac models with Apple silicon. Usage limits may apply.',
  '8. Live Activities requires macOS and supported apps.',
  '9. Storage speed comparison based on testing against previous-generation MacBook Pro with M1 Max.',
  '10–33. Performance tests conducted by Apple in September 2026 using pre-production 14″ and 16″ MacBook Pro with PROLED XDR Display systems with Apple M5 Pro (up to 18-core CPU, 20-core GPU, 64GB unified memory) and Apple M5 Max (18-core CPU, 40-core GPU, 128GB unified memory, 16TB SSD) compared against production M4 Pro/Max and M1 Pro/Max systems across LM Studio, MLX, Maxon Redshift, DaVinci Resolve Studio, Xcode and Cyberpunk 2077: Ultimate Edition.',
  '34. Fast-charge testing conducted with drained MacBook Pro units using Apple 140W USB-C Power Adapter (16″) and 96W USB-C Power Adapter (14″) with USB-C to MagSafe 3 Cable.',
  '36. Mac, iPad and Apple Watch trade-in is available only in-store in India. Trade-in values vary based on the condition, year and configuration of your eligible trade-in device.',
];
