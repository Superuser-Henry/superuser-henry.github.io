export const socials = [
  ['GitHub', 'https://github.com/Superuser-Henry'],
  ['LinkedIn', 'https://www.linkedin.com/in/shenqiu-huang-aka-henry/'],
  ['Instagram', 'https://www.instagram.com/henryyyyh_ins'],
  ['Strava', 'https://www.strava.com/athletes/54743596'],
  ['Thingiverse', 'https://www.thingiverse.com/henryyyyhuang/designs']
];

export const email = 'shenqiuh@smu.edu';
export const resume = 'assets/documents/Henry_Huang_Resume.pdf';

export const gallery = [
  ['sax', 'On stage', 'Henry performing on saxophone under blue stage lights'],
  ['ride', 'Race day', 'A group of cyclists racing on a closed road'],
  ['ecu', 'On the workbench', 'An open Miata engine control unit next to a multimeter'],
  ['flight', 'At the gate', 'A laptop showing aircraft traffic at an airport window'],
  ['henry', 'By the water', 'Henry smiling and pointing at the camera by the water'],
  ['lake', 'White Rock Lake', 'A road bike leaning against a bench at White Rock Lake'],
  ['garage', 'Under the car', 'Henry working underneath a car on a lift'],
  ['tokyo', 'Sensō-ji, Tokyo', 'People walking along the shops near Sensō-ji in Tokyo'],
  ['band', 'Mustang Band', 'Henry playing saxophone with the SMU Mustang Band'],
  ['dusk', 'Last light', 'A wooden pier stretching into a lake at sunset']
];

export const experience = [
  {
    when: 'Summer 2026', title: 'Beckhoff Automation', role: 'Engineering intern',
    body: 'I worked on machines that had to see, decide, and move in sync. On one line, a camera located each part and a conveyor carried it to a rotary cutter. I calibrated the camera and connected it to the motion controls in TwinCAT.',
    notes: [
      ['Writing robot', 'I used Python and ADS to feed G-code to a PLC. The tricky part was keeping the pen moves and buffer updates in step across repeated runs.'],
      ['Delta robot', 'I coordinated three linked axes, a rotary axis, and conveyors using a virtual Cartesian coordinate system.'],
      ['Industrial AI', 'I tested how an AI agent could inspect a TwinCAT project and its hardware configuration through MCP tools.']
    ]
  },
  {
    when: 'Aug 2025 – May 2026', title: 'Automotive radar', role: 'TI-sponsored senior design',
    body: 'A radar can see several cars at once. Which one matters to the driver? I wrote range, relative velocity, and target selection logic for a forward collision warning system and tested it on the road using TI’s 77 GHz AWR2944P radar.'
  },
  {
    when: '2025', title: 'SMU Lyle School of Engineering', role: 'Semiconductor research & teaching',
    body: 'I tested digital logic in Siemens Tessent and helped 20 students set up lab equipment and troubleshoot their experiments. In a separate fabrication course, I learned how a transistor goes from a drawing to a device on a wafer.',
    link: ['Explore the chip test study', 'projects/arinc-429/']
  },
  {
    when: 'May – Aug 2024', title: 'SMU Physics Laboratory', role: 'Research assistant · ATLAS',
    body: 'I automated optical fiber reliability tests for the ATLAS experiment at CERN. Python and PyVISA let me run the same measurements across instruments with different connections, then track down calibration and communication issues.',
    photo: ['atlas', 'ATLAS instrumentation at Southern Methodist University']
  },
  {
    when: '2026 – Present', title: 'Flight training & ADS-B', role: 'Student pilot · Marcus Air',
    body: 'I’m learning to fly a Cessna 172 in Mesquite, Texas. Between lessons I’ve been building an ESP32 aircraft display and comparing how well different ADS-B sources cover the same stretch of sky.',
    link: ['Open smartADSB', 'adsb/']
  },
  {
    when: '2024 – 2026', title: 'IEEE & live production', role: 'Student leadership',
    body: 'As secretary of SMU’s IEEE Student Branch, I organized engineering events and managed our digital outreach. In high school I led a stage crew, mixing live sound and coordinating lighting, recording, and scene changes.',
    photo: ['ieee', 'SMU IEEE students showing a hardware project']
  },
  {
    when: '2026 – Present', title: 'Spatial computing', role: 'Independent exploration',
    body: 'I’m experimenting with AR on iOS. I use 3D models to explore how someone might place and manipulate a digital object in a real room.'
  }
];
