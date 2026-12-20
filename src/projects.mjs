// The same records drive the navigation, project cards, and build aliases.
export const tools = [
  { slug: 'instax', folder: 'instax-layout', title: 'Instax Layout', label: 'Photo printing', icon: 'photos',
    text: 'Fit two Instax Mini photos on a 4 × 6 print. Crop each shot and export a JPEG or PNG without uploading your photos.' },
  { slug: 'whisper', folder: 'whisper-desk', title: 'Whisper Desk', label: 'Audio transcription', icon: 'wave',
    text: 'I built a transcription tool for friends who only need it now and then. Bring your own API key and pay for the audio you transcribe.' },
  { slug: 'adsb', folder: 'smart-adsb', title: 'smartADSB', label: 'Flight analysis', icon: 'plane',
    text: 'I built a browser tool to split a day of ADS-B data into individual flights and trace each aircraft’s path from a CSV file.' }
];

const tool = index => ({
  ...tools[index], group: 'tools', art: tools[index].slug, href: tools[index].slug + '/'
});

export const filters = [
  ['featured', 'Featured', 'star'], ['hardware', 'Hardware', 'cpu'],
  ['tools', 'Tools', 'code'], ['research', 'Research', 'book'], ['all', 'All', 'grid']
];

export const work = [
  { art: 'arinc', group: 'research', title: 'ARINC 429', label: 'Avionics · Chip testing · Research', featured: true,
    dialog: 'arinc', details: 'projects/arinc-429/', pdf: 'assets/documents/ARINC429_ATPG_Report.pdf',
    summary: 'I compared factory tests with self-tests built into an ARINC 429 controller. Adding 32 test points let the chip detect 86.46% of the faults the factory test found, up from 50.97% with the same 256 test patterns.',
    text: 'How much of a factory chip test can run on the aircraft itself? Explore my comparison of two ways to test an avionics controller.' },
  { art: 'bike', featured: true, group: 'hardware', title: 'Bike Computer Mount', label: 'CAD · 3D printing',
    stats: '3,758 downloads · 131 likes on Thingiverse · Dec 2026',
    href: 'https://www.thingiverse.com/thing:5531157',
    text: 'I designed Wahoo and Garmin mounts for a Canyon cockpit and simulated a 25 N downward load in Fusion 360. My final PA 12 print weighed about 30 g.' },
  tool(0),
  { art: 'miata', dialog: 'repair', group: 'hardware', title: 'Miata ECU Repair', label: 'Automotive electronics',
    text: 'A friend’s 1995 Mazda Miata had a faulty engine controller. I traced the circuit faults, soldered in replacement parts, and verified the repair.' },
  tool(1),
  { art: 'protocols', group: 'research', title: 'Protocol Analysis Published Research', label: 'IEEE EEBDA · 2023',
    href: 'https://ieeexplore.ieee.org/document/10090677',
    text: 'I compared the ways UART, SPI, and I²C move data between devices and presented the paper at IEEE EEBDA in 2023.' },
  { art: 'echoes', group: 'research', title: 'Echoes of Change', label: 'Music History · Research',
    summary: 'What gave Mariya Takeuchi’s “Plastic Love” its sound, and why did it find a new audience decades later? I traced the song from Japan’s 1980s city pop scene to its revival online, looking at the lyrics, instruments and production along the way.',
    dialog: 'echoes', pdf: 'assets/documents/Music%20History%20Research%20Paper.pdf',
    text: 'A look at Mariya Takeuchi and the rise of city pop in Japan in the 1980s.' },
  tool(2)
];
