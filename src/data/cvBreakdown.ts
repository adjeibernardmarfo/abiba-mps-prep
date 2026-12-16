import type { CvSectionGuide } from '../types';

export const DEGREE_BRIDGE_ANSWER = {
  question: 'Your degree is in Food Science and Technology. Why are you applying for a port Tally Clerk job?',
  answer:
    'Food Science trained me to be very careful with quality checks, accurate records, safety rules, and standard procedures. When I got posted to GPHA Port of Tema for my National Service in the Export Department, I saw that port work uses those exact same habits. I genuinely enjoyed working at shipside, checking containers, and keeping accurate tally records, so joining MPS as a Tally Clerk is the natural next step for me.',
};

export const CV_SECTIONS: readonly CvSectionGuide[] = [
  {
    id: 'gpha-export',
    roleTitle: 'National Service Personnel, Export Department',
    organization: 'Ghana Ports and Harbours Authority (GPHA), Port of Tema',
    period: 'Dec 2025 to Oct 2026',
    bigPictureTip:
      'This section is your superpower. Nearly every interviewer will spend most of their time right here because you already worked on live container operations at Tema Port. Own every single bullet with quiet confidence.',
    bullets: [
      {
        id: 'gpha-1',
        exactBullet: 'Inspected empty and loaded ISO containers for dents, holes and other damage before vessel loading.',
        whatItMeans:
          'Before any container gets lifted onto a ship, you visually walked around it to verify its steel body was intact. Empty containers are still shipped back abroad for reuse, while loaded ones carry valuable export cargo. Catching a small hole prevents seawater from ruining goods inside, catching deep structural dents prevents stacks from collapsing on the ship, and recording old damage protects the port from unfair damage claims.',
        termsInside: [
          {
            term: 'ISO containers',
            explanation: 'Shipping containers built to International Organization for Standardization sizes (usually 20 foot or 40 foot long) so cranes and ships worldwide can handle them.',
          },
          {
            term: 'Empty vs Loaded',
            explanation: 'Empty (often marked MT or MTY) means no cargo inside. Loaded (Laden) means packed with export goods and locked with a security seal.',
          },
          {
            term: 'Dents, holes, and damage',
            explanation: 'Checks cover side panels, door seals, locking bars, corner posts, and any visible punctures that could let rain or seawater leak inside.',
          },
        ],
        howToSayIt:
          'Before containers went on board, I checked both empty and loaded boxes for holes, bent corner posts, heavy dents, or faulty door locks. If anything looked damaged, I logged and reported it immediately so the port would not load an unsafe box or take blame for pre existing damage.',
      },
      {
        id: 'gpha-2',
        exactBullet: 'Checked container status, NII X ray clearance and seal numbers against export manifests.',
        whatItMeans:
          'You acted as a compliance checkpoint before export containers could leave Ghana. You verified that every box had the right operational status, had passed Customs X ray scanning, and carried the exact unbroken bolt seal number listed on the official ship manifest.',
        termsInside: [
          {
            term: 'Container status',
            explanation: 'Whether the container is full or empty, cleared by Customs or on hold, dry cargo or refrigerated (reefer), and ready for loading.',
          },
          {
            term: 'NII X ray clearance',
            explanation: 'Non Intrusive Inspection. Customs scans sealed containers with an X ray gantry without opening the doors. Clearance proves Customs inspected and approved the box for export.',
          },
          {
            term: 'Seal numbers',
            explanation: 'Every loaded container door is locked with a one time metal bolt seal stamped with a unique serial number. Matching that physical number to the document proves nobody tampered with the cargo.',
          },
          {
            term: 'Export manifests',
            explanation: 'The official master list of all containers and goods approved to sail on a specific ship voyage, showing container IDs, seal numbers, weights, and destination ports.',
          },
        ],
        howToSayIt:
          'I verified that each container was cleared for export, confirmed its NII Customs X ray clearance was valid, and matched the physical bolt seal number on the door character by character against the export manifest. If a seal did not match or looked tampered with, it could not go forward.',
      },
      {
        id: 'gpha-3',
        exactBullet: 'Matched truck and container IDs to export lists, issued stamped waybills to shipside and updated logbooks.',
        whatItMeans:
          'Export yards get busy with dozens of trucks moving at once. You made sure the right truck was carrying the right container on the approved loading list, stamped the movement paper authorizing the driver to proceed to the ship, and wrote a clean backup entry in the shift logbook.',
        termsInside: [
          {
            term: 'Truck and container IDs',
            explanation: 'The haulage truck registration plate and the container unique 11 character ISO code (4 letters, 6 digits, and 1 boxed check digit, such as MSKU 907032 3).',
          },
          {
            term: 'Export lists',
            explanation: 'The operational loading list showing which exact containers are scheduled to move to the shipside for that vessel and shift.',
          },
          {
            term: 'Stamped waybills',
            explanation: 'A waybill is the official handover and movement receipt traveling with the container. Stamping it confirms your checks passed and authorizes the truck to move to shipside.',
          },
          {
            term: 'Logbooks',
            explanation: 'Physical written shift registers capturing container IDs, truck numbers, seal numbers, and times as an audit trail and backup during shift handovers.',
          },
        ],
        howToSayIt:
          'When trucks arrived to pick up or deliver export containers, I matched both the truck number and container ID against our export list. Once everything checked out, I issued and stamped the waybill authorizing movement to shipside and updated our shift logbook so there was always a clear record.',
      },
      {
        id: 'gpha-4',
        exactBullet: 'Counted over 100 containers per vessel at shipside and updated the Terminal Operating System (TOS) for reach stacker movements.',
        whatItMeans:
          'This bullet is literally Tally Clerk work! You kept an exact physical tally of more than 100 containers per ship right beside the vessel, and whenever a reach stacker moved a box in the yard or onto a truck, you updated the digital Terminal Operating System so the computer never lost track of where any box was sitting.',
        termsInside: [
          {
            term: 'Shipside',
            explanation: 'The quayside apron right next to the docked vessel where containers are staged, counted, and lifted on or off the ship.',
          },
          {
            term: 'Terminal Operating System (TOS)',
            explanation: 'The central software brain of a port terminal (MPS uses Navis N4). It tracks every container exact location, status, and movement live.',
          },
          {
            term: 'Reach stacker movements',
            explanation: 'A reach stacker is a massive wheeled machine with a telescopic boom that lifts and stacks containers up to 45 tonnes. Updating the TOS after each move ensures no container ever gets lost in the yard.',
          },
        ],
        howToSayIt:
          'At shipside, I tallied over 100 containers per vessel to confirm our physical count matched the manifest. I also updated the Terminal Operating System whenever reach stackers shifted containers so the yard inventory stayed accurate in real time.',
      },
      {
        id: 'gpha-5',
        exactBullet: 'Followed terminal safety rules in shipside and reach stacker areas and wore required PPE, including safety boots and a high visibility vest.',
        whatItMeans:
          'You already understand that a port terminal is a high risk industrial zone where heavy machines cannot stop quickly. You practiced daily safety habits without needing to be chased around.',
        termsInside: [
          {
            term: 'Terminal safety rules',
            explanation: 'Staying inside marked pedestrian walkways, staying out of reach stacker and truck blind spots, never standing under hanging containers, and staying alert at all times.',
          },
          {
            term: 'PPE (Personal Protective Equipment)',
            explanation: 'Mandatory protective clothing: steel toe safety boots to protect your feet from heavy impacts, a reflective high visibility vest so drivers see you day and night, and at MPS Terminal 3 a safety helmet (hard hat) on the quayside.',
          },
        ],
        howToSayIt:
          'Safety is non negotiable at the port. I always wore my steel toe boots and high visibility vest, respected machine blind spots around reach stackers and trucks, stayed clear of suspended loads, and followed all quayside walkways. At MPS I know full PPE including a helmet is mandatory and I respect that completely.',
      },
    ],
  },
  {
    id: 'alpha-industries',
    roleTitle: 'Intern Assistant Production Manager',
    organization: 'Alpha Industries Limited (producers of Top Choco)',
    period: 'Jul 2024 to Sep 2024',
    bigPictureTip:
      'Even though Top Choco is a food factory and not a port, this job proves three things MPS loves: you handle shift work, you track numbers accurately, and you obey strict industrial safety and quality rules.',
    bullets: [
      {
        id: 'alpha-1',
        exactBullet: 'Supported production line staff during daily shifts and recorded output.',
        whatItMeans:
          'You worked alongside factory operators on scheduled shifts and accurately counted and logged how many units and cartons came off the line each shift.',
        termsInside: [
          {
            term: 'Production line',
            explanation: 'The sequence of machines and worker stations that mixes ingredients, fills packages, seals them, and packs cartons continuously.',
          },
          {
            term: 'Recorded output',
            explanation: 'Keeping an exact shift tally of finished products so supervisors know whether daily targets were met.',
          },
        ],
        howToSayIt:
          'I worked daily shifts on the factory floor supporting line staff and recording shift output accurately, which trained me to stay focused and exact in a fast moving shift environment.',
      },
      {
        id: 'alpha-2',
        exactBullet: 'Tracked cocoa, sugar and milk powder use and helped check Top Choco products for quality.',
        whatItMeans:
          'You kept track of incoming raw materials against finished products to prevent waste or shortages, and inspected finished chocolate spread packs to make sure seals, weights, and batch codes were right.',
        termsInside: [
          {
            term: 'Raw material tracking',
            explanation: 'Reconciling how much cocoa, sugar, and milk powder went into production versus how much finished product came out, just like reconciling cargo lists against actual counts.',
          },
          {
            term: 'Quality checks (QC)',
            explanation: 'Checking products during production for clean seals, right weight, proper labeling, and zero defects before release.',
          },
        ],
        howToSayIt:
          'I tracked raw ingredient usage like cocoa, sugar, and milk powder and ran routine quality checks on Top Choco products. That built my habit of spotting small discrepancies early.',
      },
      {
        id: 'alpha-3',
        exactBullet: 'Followed plant GMP and food safety rules while learning about chocolate production on the factory floor.',
        whatItMeans:
          'You worked strictly inside standard operating procedures and hygiene rules on an active industrial floor with heavy machinery.',
        termsInside: [
          {
            term: 'GMP (Good Manufacturing Practices)',
            explanation: 'The strict industrial rulebook covering cleanliness, protective wear, machine safety, and honest recordkeeping so products are always safe and consistent.',
          },
        ],
        howToSayIt:
          'Following GMP on the factory floor taught me never to take shortcuts on safety or documentation, even when production is busy. That is the exact discipline required for HSSE at MPS.',
      },
      {
        id: 'alpha-4',
        exactBullet: 'Helped production supervisors keep daily records and took part in production meetings.',
        whatItMeans:
          'You assisted supervisors with shift paperwork and joined daily team briefings where targets, safety alerts, and issues from the previous shift were discussed.',
        termsInside: [
          {
            term: 'Production meetings',
            explanation: 'Short shift briefings between supervisors and staff, very similar to the pre shift toolbox talks held at ports before cranes start working.',
          },
        ],
        howToSayIt:
          'I helped supervisors maintain daily shift records and joined shift briefings, so I am comfortable communicating clearly with supervisors and handing over accurate shift reports.',
      },
    ],
  },
  {
    id: 'uds-thesis',
    roleTitle: 'Undergraduate Research Thesis',
    organization: 'Department of Food Science and Technology, UDS',
    period: 'Jan 2025 to Nov 2025',
    bigPictureTip:
      'Keep your explanation simple and crisp if asked. You do not need to lecture them on chemistry; just show you understand your own research and know how to measure, test, and report accurately.',
    bullets: [
      {
        id: 'thesis-1',
        exactBullet: 'Prepared cassava and okra composite flour snacks in the UDS Food Science Lab.',
        whatItMeans:
          'Instead of using imported wheat flour alone, you blended local cassava flour and okra flour in measured ratios to formulate a nutritious, locally sourced snack in the lab.',
        termsInside: [
          {
            term: 'Composite flour',
            explanation: 'A deliberate blend of two or more flours (here cassava plus okra) designed to improve nutrition, texture, and use of local Ghanaian crops.',
          },
        ],
        howToSayIt:
          'For my final year thesis, I formulated snacks using blends of local cassava and okra flour in precise ratios inside our university lab.',
      },
      {
        id: 'thesis-2',
        exactBullet: 'Tested the snacks for physicochemical properties and quality.',
        whatItMeans:
          'You ran lab measurements on both the physical look and feel of the snacks and their chemical makeup to confirm they were safe, stable, and good quality.',
        termsInside: [
          {
            term: 'Physicochemical properties',
            explanation: 'Physical traits (like crunchiness, color, size, weight, and water absorption) plus chemical traits (like moisture content for shelf life, protein, fiber, ash, and pH).',
          },
        ],
        howToSayIt:
          'I measured both physical traits like texture and color, and chemical traits like moisture content and nutrient composition, to check shelf stability and overall quality.',
      },
      {
        id: 'thesis-3',
        exactBullet: 'Ran sensory and consumer tests to assess how acceptable the finished snacks were.',
        whatItMeans:
          'You organized structured taste tests where real people scored the snacks on appearance, aroma, taste, crunchiness, and overall likeness so you could measure consumer acceptance with real data.',
        termsInside: [
          {
            term: 'Sensory and consumer tests',
            explanation: 'Structured evaluations where panelists rate food attributes on a numeric scale (such as a 9 point hedonic scale) to see which formula people actually prefer.',
          },
        ],
        howToSayIt:
          'I ran structured consumer tasting tests so we had real feedback and data on taste, texture, and acceptability instead of guessing.',
      },
    ],
  },
  {
    id: 'ttfpp-project',
    roleTitle: 'Community Based Development Project (TTFPP)',
    organization: 'Assistant Group Leader, UDS (Dagbambaya, Krachi Nchumuru District)',
    period: 'Jul 2022 to Sep 2023',
    bigPictureTip:
      'Interviewers love this section for teamwork and leadership questions. Living in a rural community and coordinating 12 students shows resilience, patience, and clear communication with all kinds of people.',
    bullets: [
      {
        id: 'ttfpp-1',
        exactBullet: 'Helped lead a 12 student team and coordinated daily fieldwork over two trimesters.',
        whatItMeans:
          'As Assistant Group Leader during UDS signature field program, you helped organize schedules, divide daily tasks, and keep 12 teammates working smoothly together across two field terms.',
        termsInside: [
          {
            term: 'TTFPP',
            explanation: 'Third Trimester Field Practical Programme. UDS famous practical training where students stay in a rural community to study real local needs and propose practical solutions.',
          },
        ],
        howToSayIt:
          'I served as Assistant Group Leader for a 12 student team in Dagbambaya during UDS TTFPP, coordinating our daily fieldwork schedules and keeping everyone aligned across two trimesters.',
      },
      {
        id: 'ttfpp-2',
        exactBullet: 'Collected field information through observation walks, SWOT analysis, KIIs, semi structured interviews and FGDs.',
        whatItMeans:
          'You gathered real, accurate ground facts using structured research methods rather than assumptions, talking respectfully with both community elders and everyday residents.',
        termsInside: [
          {
            term: 'Observation walks',
            explanation: 'Walking systematically across the community to see roads, water sources, farms, schools, and facilities with your own eyes.',
          },
          {
            term: 'SWOT analysis',
            explanation: 'A practical mapping of Strengths, Weaknesses, Opportunities, and Threats.',
          },
          {
            term: 'KIIs (Key Informant Interviews)',
            explanation: 'One on one interviews with community leaders who hold deep local knowledge, such as chiefs, assembly members, teachers, or nurses.',
          },
          {
            term: 'Semi structured interviews',
            explanation: 'Guided conversations using prepared questions while staying flexible to ask natural follow up questions.',
          },
          {
            term: 'FGDs (Focus Group Discussions)',
            explanation: 'Small facilitated group discussions (usually 6 to 12 residents) to hear shared views and community priorities.',
          },
        ],
        howToSayIt:
          'We combined direct observation walks with SWOT analysis, Key Informant Interviews with local leaders, semi structured interviews, and Focus Group Discussions so our findings reflected the true reality on the ground.',
      },
      {
        id: 'ttfpp-3',
        exactBullet: 'Co wrote the 2022 Dagbambaya Community Profile and drafted a proposed intervention plan in 2023.',
        whatItMeans:
          'In year one your team documented the complete baseline picture of the community, and in year two you turned those facts into a practical action plan to solve priority challenges.',
        termsInside: [
          {
            term: 'Community Profile',
            explanation: 'A full baseline report capturing population, livelihoods, infrastructure, strengths, and challenges of the community.',
          },
          {
            term: 'Intervention plan',
            explanation: 'A clear, step by step proposal recommending realistic projects and solutions for the gaps identified.',
          },
        ],
        howToSayIt:
          'In 2022 I helped write the full community profile, and in 2023 I helped draft a practical intervention plan. It strengthened my writing, teamwork, and ability to turn observations into clear reports.',
      },
    ],
  },
];
