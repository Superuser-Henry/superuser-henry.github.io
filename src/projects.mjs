// The same records drive the navigation, project cards, and build aliases.
export const tools = [
  { slug: 'instax', folder: 'instax-layout', title: 'Instax Layout', label: 'Photo printing', icon: 'photos',
    text: 'Fit two Instax Mini photos on a 4 × 6 print. Crop each shot and export a JPEG or PNG without uploading your photos.' },
  { slug: 'whisper', folder: 'whisper-desk', title: 'Whisper Desk', label: 'Audio transcription', icon: 'wave',
    text: 'I built a transcription tool for friends who only need it now and then. Bring your own API key and pay for the audio you transcribe.' },
  { slug: 'adsb', folder: 'smart-adsb', title: 'smartADSB', label: 'Flight analysis', icon: 'plane', unavailable: true,
    text: 'I built a browser tool to split a day of ADS-B data into individual flights and trace each aircraft’s path from a CSV file.' },
  { slug: 'balance', folder: 'work-life-balance', title: 'Life Balance', label: 'City comparison · Chinese', icon: 'sun',
    text: 'Compare life in different cities by adjusting how much you value commute time, working hours, and weekends. The calculator is in Chinese.' }
];

const tool = index => ({
  ...tools[index], group: 'tools', art: tools[index].slug, href: tools[index].slug + '/'
});

export const filters = [
  ['featured', 'Featured', 'star'], ['hardware', 'Hardware', 'cpu'],
  ['tools', 'Tools', 'code'], ['research', 'Research', 'book'], ['all', 'All', 'grid']
];

export const work = [
  { art: 'arinc', group: 'research', title: 'ARINC 429', label: 'Avionics · Chip testing', featured: true,
    href: 'projects/arinc-429/',
    text: 'How much of a factory chip test can run on the aircraft itself? Explore my comparison of two ways to test an avionics controller.' },
  { ...tool(0), featured: true },
  { art: 'miata', group: 'hardware', title: 'Miata ECU Repair', label: 'Automotive electronics', featured: true,
    text: 'A friend’s 1995 Mazda Miata had a faulty engine controller. I traced the circuit faults, soldered in replacement parts, and verified the repair.' },
  { ...tool(1), featured: true },
  { art: 'protocols', group: 'research', title: 'Protocol Analysis', label: 'IEEE EEBDA · 2023',
    href: 'https://ieeexplore.ieee.org/document/10090677',
    text: 'I compared the ways UART, SPI, and I²C move data between devices and presented the paper at IEEE EEBDA in 2023.' },
  { art: 'bike', group: 'hardware', title: 'Bike Computer Mount', label: 'CAD · 3D printing',
    href: 'https://www.thingiverse.com/thing:5531157',
    text: 'I designed a bike computer mount in Fusion 360, checked it with a static simulation, and shared the model for others to print.' },
  { art: 'echoes', group: 'research', title: 'Echoes of Change', label: 'Music history · PDF',
    href: 'assets/documents/Music%20History%20Research%20Paper.pdf',
    text: 'A look at Mariya Takeuchi and the rise of city pop in Japan in the 1980s.' },
  tool(3),
  tool(2)
];
