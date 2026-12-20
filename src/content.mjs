export const socials = [
  ['GitHub', 'https://github.com/Superuser-Henry'],
  ['LinkedIn', 'https://www.linkedin.com/in/shenqiu-huang-aka-henry/'],
  ['Instagram', 'https://www.instagram.com/henryyyyh_ins'],
  ['Strava', 'https://www.strava.com/athletes/54743596'],
  ['Thingiverse', 'https://www.thingiverse.com/henryyyyhuang/designs']
];

export const email = 'shenqiuh@smu.edu';
export const resume = 'assets/documents/Henry_Huang_Resume.pdf';

export const portraits = new Set(['henry','sax','ride','rest','plane','stands','stars','friends','cockpit','band','garage']);
export const gallery = [
  ['sax', 'On stage', 'Henry performing on saxophone under blue stage lights'],
  ['ride', 'Cycling training', 'A group of cyclists training on a closed road'],
  ['ecu', 'On the workbench', 'An open Miata engine control unit next to a multimeter'],
  ['plane', 'On the apron', 'Henry giving a thumbs-up beside a small aircraft'],
  ['stands', 'In the stands', 'Henry in a blue bow tie and Mustang Band uniform'],
  ['henry', 'By the water', 'Henry smiling and pointing at the camera by the water'],
  ['rest', 'After the ride', 'Henry resting on the grass beside his road bike'],
  ['lake', 'White Rock Lake', 'A road bike leaning against a bench at White Rock Lake'],
  ['cockpit', 'Flight deck visit', 'Henry sitting at the controls of a parked airliner'],
  ['garage', 'Under the car', 'Henry working underneath a car on a lift'],
  ['tokyo', 'Sensō-ji, Tokyo', 'People walking along the shops near Sensō-ji in Tokyo'],
  ['band', 'Mustang Band', 'Henry playing saxophone with the SMU Mustang Band'],
  ['friends', 'Game night', 'A group portrait with the Mustang Band in the stadium'],
  ['stars', 'Under the stars', 'Henry laughing beneath a starry sky'],
  ['dusk', 'Last light', 'A wooden pier stretching into a lake at sunset']
];

export const experience = [
  {
    when: 'Sep 2026 – Present', title: 'Safran Electronics & Defense',
    role: 'Electrical Engineering Intern, Avionics MRO · Grand Prairie, TX',
    body: 'Sometimes my job is to cut the power. The trick is knowing exactly when to turn it back on. At Safran, I developed an asynchronous power interrupt method. An external test bench times each cut to last about 100 milliseconds, triggering eight power supply test patterns during programming.',
    notes: [
      ['Test bench', 'I draw schematics for an avionics test box and reverse-engineer the communication protocols the equipment uses.'],
      ['Fault isolation', 'I use each bench result to decide what to test next, narrowing down the possible causes of a fault.'],
      ['Repair decisions', 'For critical repairs, I work with local teams and engineering headquarters in France. I guide technicians through troubleshooting and issue engineering dispositions and repair approvals.']
    ]
  },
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
    when: 'Aug 2025 – May 2026', title: 'Automotive Radar with Texas Instruments', role: 'Senior Design',
    body: 'A radar can see several cars at once. Which one matters to the driver? I wrote range, relative velocity, and target selection logic for a forward collision warning system and tested it on the road using TI’s 77 GHz AWR2944P radar.'
  },
  {
    when: '2025', title: 'SMU Lyle School of Engineering', role: 'Researcher and TA @ Semiconductor Department',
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
