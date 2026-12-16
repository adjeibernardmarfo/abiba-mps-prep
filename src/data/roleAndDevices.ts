import type { DeviceGuide } from '../types';

export const DISCHARGE_STEPS: readonly {
  readonly step: string;
  readonly detail: string;
}[] = [
  {
    step: '1. Vessel arrives and crane lifts container off',
    detail: 'The Ship to Shore (STS) crane operator sits high up in a glass cab over 40 meters above the quay. They lift a container out of the ship and lower it onto a terminal truck waiting below.',
  },
  {
    step: '2. You act as the eyes on the ground',
    detail: 'Because the crane operator cannot read small numbers or check seals from way up in the air, you visually read the container ID, look for dents or holes, and verify the seal.',
  },
  {
    step: '3. Enter and confirm on your handheld device',
    detail: 'You type or confirm the container number on your rugged handheld device (RDT) connected to Navis N4, log any damage if spotted, and select the Discharge option.',
  },
  {
    step: '4. Live computer system updates immediately',
    detail: 'The instant you confirm discharge, the Terminal Operating System knows that exact container is off the ship and directs the truck driver to the exact yard block where it belongs.',
  },
];

export const LOADING_STEPS: readonly {
  readonly step: string;
  readonly detail: string;
}[] = [
  {
    step: '1. Export containers arrive from the yard',
    detail: 'Containers packed by exporters heading to other countries are brought from the stacking yard to the shipside by terminal trucks according to the ship loading plan.',
  },
  {
    step: '2. Verify container number, seal, and clearance',
    detail: 'You check the physical container number on the box against the loading queue on your handheld device and verify the security seal is intact and matches the records.',
  },
  {
    step: '3. Guide the operator safely',
    detail: 'You guide the operator so the exact right container gets picked up in the right sequence. Ships must stay balanced by weight and arranged by destination port.',
  },
  {
    step: '4. Confirm Loaded in the TOS',
    detail: 'Once the crane lifts the container onto the ship, you confirm it as loaded on your device so the ship final manifest matches physical reality with zero errors.',
  },
];

export const CONTAINER_ID_PARTS: readonly {
  readonly segment: string;
  readonly label: string;
  readonly colorClass: string;
  readonly meaning: string;
}[] = [
  {
    segment: 'MSK',
    label: 'Owner Code (3 Letters)',
    colorClass: 'seg-owner',
    meaning: 'Identifies the shipping line that owns the container. For example, MSK is Maersk, MSC is Mediterranean Shipping Company, and CMA is CMA CGM.',
  },
  {
    segment: 'U',
    label: 'Equipment Category (1 Letter)',
    colorClass: 'seg-cat',
    meaning: 'Almost always the letter U, which stands for a standard freight shipping container. J is detachable equipment and Z is a trailer chassis.',
  },
  {
    segment: '907032',
    label: 'Serial Number (6 Digits)',
    colorClass: 'seg-serial',
    meaning: 'A unique 6 digit registration number assigned by the owner so no two containers on Earth share the same ID.',
  },
  {
    segment: '3',
    label: 'Check Digit (Boxed Number)',
    colorClass: 'seg-check',
    meaning: 'A single math verification digit printed inside a little square box. If a Tally Clerk mistypes a digit into the handheld device, the computer uses this check digit to instantly warn you of a typo.',
  },
];

export const DEVICE_GUIDES: readonly DeviceGuide[] = [
  {
    id: 'rdt-handheld',
    name: 'Tally Clerk Handheld Device (RDT) & Navis N4',
    category: 'Digital Tool Used Every Shift',
    iconKey: 'handheld',
    summary: 'This is the exact device your contact described in the first voice note. It is a rugged, weatherproof handheld computer or tablet that talks wirelessly to the port main computer system (Navis N4) in real time.',
    howItWorks: [
      'You log in at the start of your shift and pick the exact vessel and crane you are assigned to.',
      'The screen lists every container expected to be unloaded (discharged) or loaded onto the vessel.',
      'As each container reaches the crane, you enter or verify its 11 character ISO container number, record the truck number, check seal and damage codes, and confirm the move.',
      'Navis N4 immediately updates the entire port yard and vessel map so nothing ever gets misplaced.',
    ],
    interviewTip: 'Mention that during your GPHA National Service you already updated a Terminal Operating System (TOS), so learning the MPS Navis N4 handheld workflow during training will come naturally to you.',
    videoLinks: [
      {
        title: 'Watch Navis N4 Crane Team & Tally Clerk Handheld Demo',
        url: 'https://www.youtube.com/results?search_query=Navis+N4+Crane+Team+Application+hatch+clerk',
        watchFor: 'Look for the official Navis videos showing how clerks use tablets and handhelds right beside the crane.',
      },
      {
        title: 'Watch APM Terminals Tally Clerks on the Job',
        url: 'https://www.youtube.com/results?search_query=APM+Terminals+Our+experts+in+operations+tally+clerks',
        watchFor: 'APM Terminals owns 35% of MPS, so this shows the exact culture and style of tally work they expect.',
      },
    ],
  },
  {
    id: 'iso-container',
    name: 'ISO Shipping Container & Security Bolt Seal',
    category: 'Cargo Unit on Your CV',
    iconKey: 'container',
    summary: 'Every container you inspected at GPHA and will check at MPS is built to global ISO standards so cranes anywhere in the world can lock onto its 8 steel corner castings.',
    howItWorks: [
      'Standard sizes are 20 foot (1 TEU) and 40 foot (2 TEUs), either standard height (8.5 feet) or High Cube (9.5 feet).',
      'The metal CSC plate on the left door proves the container passed structural safety inspection.',
      'Loaded containers have a single use steel bolt seal locked through the right door latch, stamped with a unique serial number.',
      'You check for dents, rust holes, broken door rubbers, or tampered seals before allowing any box onto a ship.',
    ],
    interviewTip: 'If asked what happens when a bolt seal looks broken or its number disagrees with the manifest, always say you stop, log the issue, and escalate to your supervisor or security immediately.',
    videoLinks: [
      {
        title: 'Watch How to Read Shipping Container Numbers (ISO 6346)',
        url: 'https://www.youtube.com/results?search_query=how+to+read+shipping+container+numbers+ISO+6346+explained',
        watchFor: 'Pay attention to the 4 letters, 6 digits, and boxed check digit painted on the doors.',
      },
      {
        title: 'Watch How Container Bolt Seals Are Checked',
        url: 'https://www.youtube.com/results?search_query=shipping+container+bolt+seal+inspection+customs',
        watchFor: 'Notice how inspectors tug the seal and verify the number printed on both parts of the lock.',
      },
    ],
  },
  {
    id: 'nii-scanner',
    name: 'NII X Ray Container Scanner',
    category: 'Customs Device on Your CV',
    iconKey: 'scanner',
    summary: 'NII stands for Non Intrusive Inspection. Instead of breaking container locks and emptying thousands of boxes by hand, Customs scans the entire sealed container using high energy X rays.',
    howItWorks: [
      'A haulage truck carrying the container drives slowly through a huge X ray gantry portal, or parks while a mobile X ray arm passes over the trailer.',
      'High energy X rays pass through the steel walls without opening the doors.',
      'Customs analysts inside a control room view a color coded density image that separates organic goods, plastics, and metals to spot hidden contraband or undeclared cargo.',
      'Once cleared, Customs issues NII clearance. Without that clearance, an export container cannot legally be loaded onto a ship.',
    ],
    interviewTip: 'Remember that you did not operate the X ray machine yourself. Your role was checking that each export container had valid NII X ray clearance before issuing waybills or allowing vessel loading.',
    videoLinks: [
      {
        title: 'Watch Port Customs NII Container X Ray Scanners',
        url: 'https://www.youtube.com/results?search_query=port+customs+container+x+ray+scanner+non+intrusive+inspection',
        watchFor: 'See how a whole container truck drives through the gantry and produces an X ray image in seconds.',
      },
    ],
  },
  {
    id: 'reach-stacker',
    name: 'Reach Stacker',
    category: 'Heavy Yard Machine on Your CV',
    iconKey: 'reachstacker',
    summary: 'A giant, heavy duty wheeled vehicle with an extendable hydraulic arm (telescopic boom) built specifically to lift, carry, and stack shipping containers in the port yard.',
    howItWorks: [
      'Its overhead gripping frame, called a spreader, expands or shrinks to fit 20 foot or 40 foot containers.',
      'The operator lowers the spreader onto the container four top corner castings and rotates four steel twist locks 90 degrees to grip it tightly.',
      'Powered by massive hydraulics and a heavy rear counterweight, a reach stacker can lift loaded containers weighing up to 45 tonnes.',
      'Because its boom extends outward, it can reach across the first row of containers to pick up or stack containers in the second or third row, up to 3 to 5 boxes high.',
    ],
    interviewTip: 'Because your CV mentions working in reach stacker areas, emphasize that you understand their huge blind spots, wide turning radius, and why wearing a high visibility vest and keeping safe distance is essential.',
    videoLinks: [
      {
        title: 'Watch How a Reach Stacker Lifts and Stacks Containers',
        url: 'https://www.youtube.com/results?search_query=how+a+reach+stacker+works+lifts+shipping+containers',
        watchFor: 'Watch the telescopic boom extending and the twist locks grabbing the four top corners of the container.',
      },
    ],
  },
  {
    id: 'sts-ertg',
    name: 'Ship to Shore (STS) & Electric RTG (eRTG) Cranes',
    category: 'MPS Terminal 3 Mega Cranes',
    iconKey: 'crane',
    summary: 'While older berths rely heavily on reach stackers, MPS Terminal 3 operates at mega port scale using giant STS cranes on the water edge and eco friendly electric RTG cranes in the yard.',
    howItWorks: [
      'STS (Ship to Shore) cranes roll along steel rails on the 1.4 km quay wall. Their huge horizontal booms stretch right over mega vessels to lift containers on and off the ship.',
      'Internal Terminal Vehicles (ITVs) catch those containers right under the STS crane and drive them straight into the stacking yard.',
      'eRTG (Electric Rubber Tyred Gantry) cranes straddle tall rows of containers in the yard, lifting containers off the ITVs and stacking them cleanly using clean electric power instead of diesel.',
    ],
    interviewTip: 'Mentioning that you know MPS Terminal 3 uses STS cranes, eRTG cranes, and ITVs (not only reach stackers) shows the interviewers you actually took time to learn how Terminal 3 operates.',
    videoLinks: [
      {
        title: 'Watch MPS Terminal 3 Tema Port STS & eRTG Operations',
        url: 'https://www.youtube.com/results?search_query=MPS+Terminal+3+Tema+Port+STS+crane+eRTG+operations',
        watchFor: 'See the actual cranes, yard layout, and deep water berths at MPS Terminal 3 in Tema.',
      },
      {
        title: 'Watch How a Modern Container Terminal Works',
        url: 'https://www.youtube.com/results?search_query=how+a+container+terminal+works+STS+RTG+explained',
        watchFor: 'Great overview showing how STS cranes, yard trucks, eRTGs, and clerks work together like clockwork.',
      },
    ],
  },
];
