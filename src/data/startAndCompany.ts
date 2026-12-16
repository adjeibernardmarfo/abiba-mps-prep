import type {
  ChecklistItem,
  ConceptCard,
  FatalHazard,
  KeyStat,
  NavItem,
  OwnershipStake,
  ProcessStep,
} from '../types';

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'start', label: 'Start Here', shortLabel: 'Start' },
  { id: 'mps', label: 'Know MPS', shortLabel: 'MPS' },
  { id: 'role', label: 'Tally Clerk Role', shortLabel: 'Role' },
  { id: 'cv', label: 'Your CV Explained', shortLabel: 'Your CV' },
  { id: 'devices', label: 'Devices & Videos', shortLabel: 'Devices' },
  { id: 'glossary', label: 'Abbreviations', shortLabel: 'Terms' },
  { id: 'practice', label: 'Practice & Quiz', shortLabel: 'Quiz' },
];

export const OFFICIAL_WEAR_REASONS: readonly {
  readonly title: string;
  readonly body: string;
}[] = [
  {
    title: 'They sometimes do a quick screening right at the desk',
    body: 'At agencies like Nalfem Consult, a recruiter can step out when you come to drop your CV and ask two or three quick questions on the spot. If you look sharp and answer clearly, your form immediately goes to the top of the pile.',
  },
  {
    title: 'Registration photo and corporate standards',
    body: 'Recruitment offices often snap an ID photo or evaluate how you present yourself the moment you walk in. Because they supply workers to a major international terminal like MPS, they want people who look ready for a serious workplace from day one.',
  },
  {
    title: 'It is an early test of following rules',
    body: 'Port terminals run strictly on rules. If you cannot follow a simple dress code at the office, they worry you might ignore PPE rules on the quayside. Turning you back was not a rejection at all. It was actually good news because they want you to return properly dressed and submit.',
  },
];

export const SUBMISSION_CHECKLIST: readonly ChecklistItem[] = [
  {
    id: 'outfit',
    label: 'Clean official wear',
    note: 'Ironed collared shirt or smart blouse, tailored trousers or knee length skirt, neat closed shoes, and tidy hair.',
  },
  {
    id: 'cv-copies',
    label: 'Two printed copies of your CV',
    note: 'Keep them flat in a clean folder so they do not bend or get smudged in your bag.',
  },
  {
    id: 'ghana-card-copy',
    label: 'Ghana Card photocopy (front and back on ONE page)',
    note: 'Very important: both sides must be photocopied onto a single sheet of paper, attached directly to your CV.',
  },
  {
    id: 'ghana-card-orig',
    label: 'Original Ghana Card',
    note: 'Keep the original card on you in case reception wants to verify your identity.',
  },
  {
    id: 'fee-cash',
    label: 'GHS 100 cash for the registration form',
    note: 'When you pay the fee, they give you a particulars form to fill in your personal details.',
  },
  {
    id: 'pen-certs',
    label: 'A black or blue pen plus copies of your certificates',
    note: 'Bring your own pen to fill the form neatly, plus copies of your UDS degree and NSS certificate just in case.',
  },
];

export const HIRING_JOURNEY: readonly ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Go to Nalfem Consult in Community 1, Tema',
    detail: 'Find the Post Office beside the Telecel (formerly Vodafone) office. Walk right behind the Post Office to the Ghana Pension office. Nalfem Consult sits directly opposite Ghana Pension.',
  },
  {
    stepNumber: 2,
    title: 'Submit CV, pay GHS 100, and fill the form',
    detail: 'Hand in your CV with your Ghana Card photocopy (front and back on one page), pay the GHS 100 form fee, and fill out your particulars carefully with neat handwriting.',
  },
  {
    stepNumber: 3,
    title: 'Wait to be shortlisted and called for the interview',
    detail: 'Keep your phone close and charged. When they shortlist you, they will invite you for the formal interview.',
  },
  {
    stepNumber: 4,
    title: 'Pass the mandatory drug test',
    detail: 'Once you pass the interview, you take a drug test. Ports have zero tolerance for alcohol or drugs because heavy cranes and trucks move around you all day.',
  },
  {
    stepNumber: 5,
    title: 'Complete training and start at MPS',
    detail: 'After clearing the drug test, they train you on the handheld device, terminal software, and quayside safety before you begin shifts as a Tally Clerk.',
  },
];

export const FIRST_PRINCIPLES_PORT: readonly {
  readonly heading: string;
  readonly story: string;
}[] = [
  {
    heading: 'Why shipping containers changed the world',
    story: 'Before metal containers existed, workers loaded ships sack by sack and crate by crate. It took weeks and goods got stolen or soaked. Today, almost everything traded across countries (rice, cars, electronics, cocoa, machinery) travels inside standardized steel boxes called ISO containers. Because every box has the exact same corner locks and standard sizes, any crane, ship, or truck on Earth can pick it up in seconds.',
  },
  {
    heading: 'The difference between a Port and a Terminal',
    story: 'Think of the Port of Tema like Kotoka International Airport, and think of MPS Terminal 3 as the newest, biggest, most modern terminal inside that airport. GPHA owns and oversees the entire Port of Tema, while MPS was created specifically to build and run the massive deep water container terminal called Terminal 3.',
  },
  {
    heading: 'Imports, Exports, and Transshipment',
    story: 'When a ship arrives and cranes pull containers off the vessel to enter Ghana, that is an Import (also called a Discharge). When Ghanaian goods like cocoa or cashew are loaded onto a ship leaving the country, that is an Export (Loading). And when a huge ship drops off containers at Tema so smaller ships can carry them to nearby West African ports, or trucks take them to landlocked neighbors like Burkina Faso, Mali, and Niger, that is called Transshipment.',
  },
];

export const MPS_OWNERSHIP: readonly OwnershipStake[] = [
  {
    name: 'APM Terminals (Maersk Group)',
    percentage: 35,
    role: 'Global port operator from Denmark, part of A.P. Moller Maersk. Brings global port software, safety standards, and operational expertise.',
    colorHex: '#0B2545',
  },
  {
    name: 'Africa Global Logistics (AGL)',
    percentage: 35,
    role: 'Formerly known as Bollore Africa Logistics before MSC Group acquired it. Knowing the updated name AGL instead of Bollore immediately impresses interviewers.',
    colorHex: '#0F766E',
  },
  {
    name: 'Ghana Ports and Harbours Authority (GPHA)',
    percentage: 30,
    role: 'Ghana public port authority representing the state. Owns the port land and oversees national maritime infrastructure.',
    colorHex: '#D97706',
  },
];

export const CORPORATE_CONCEPTS: readonly ConceptCard[] = [
  {
    term: 'Joint Venture (JV)',
    simpleMeaning: 'A brand new company created when two or more separate organizations put their money, land, and skills together to build something bigger than any one of them could build alone.',
    whyItMatters: 'Ghana had the strategic coastline and port authority, while APM Terminals and AGL had billions of dollars and global shipping networks. Joining forces created MPS.',
  },
  {
    term: 'Public Private Partnership (PPP)',
    simpleMeaning: 'A special type of Joint Venture where a government body (public) teams up with private businesses (private) to fund and run major national infrastructure.',
    whyItMatters: 'MPS is one of Africa most famous PPPs. The government gets a world class port without borrowing the entire 1.5 billion dollars alone, and the private investors earn returns by running it efficiently.',
  },
  {
    term: 'Holding Company (Meridian Port Holdings)',
    simpleMeaning: 'A parent company that does not run cranes or hire dockers itself. Its only job is to hold the combined ownership shares of partners.',
    whyItMatters: 'APM Terminals (35%) and AGL (35%) hold their combined 70% share in MPS together through Meridian Port Holdings Limited.',
  },
  {
    term: 'Concession Agreement',
    simpleMeaning: 'A long term legal license from the government giving a company permission to build, invest in, and operate a public facility like a port terminal for a fixed number of years.',
    whyItMatters: 'This agreement is what legally allows MPS to operate Terminal 3 inside the Port of Tema.',
  },
  {
    term: 'Contract Staff vs Permanent Staff',
    simpleMeaning: 'Permanent staff have their employment contract directly with MPS. Contract staff are recruited, contracted, and managed by a specialized agency like Nalfem Consult, then deployed to work daily inside MPS.',
    whyItMatters: 'Knowing this upfront shows maturity. Your HR paperwork and contract are with Nalfem Consult, while your daily duties, supervisors, and strict safety rules are at MPS.',
  },
];

export const MPS_STATS: readonly KeyStat[] = [
  {
    value: '$1.5 Billion',
    label: 'Tema Port Expansion',
    context: 'Massive project reclaiming land from the Atlantic Ocean to build Terminal 3. Phase 1 and Phase 2 were officially commissioned in November 2025.',
  },
  {
    value: 'Over 95%',
    label: 'Ghana Container Cargo',
    context: 'MPS handles almost every container coming into or leaving Ghana by sea.',
  },
  {
    value: 'Up to 3.7M TEU',
    label: 'Annual Capacity',
    context: 'One TEU equals one standard 20 foot container. A 40 foot container counts as 2 TEUs.',
  },
  {
    value: '4 Berths & 16m Depth',
    label: '1.4 km Quay Wall',
    context: 'Deep enough to welcome massive container vessels carrying up to 18,000 TEUs directly to Tema.',
  },
  {
    value: 'Mohamed Samara',
    label: 'Chief Executive Officer',
    context: 'CEO leading MPS through its expansion and digitalization. Incorporated in December 2002 and started operating in April 2007.',
  },
  {
    value: 'Navis N4',
    label: 'Terminal Operating System',
    context: 'World leading digital port software tracking every single container in real time across the yard and vessels.',
  },
];

export const FATAL_FIVE_HAZARDS: readonly FatalHazard[] = [
  {
    number: 1,
    title: 'Transportation',
    plainExplanation: 'Massive trucks, internal terminal tractors, and reach stackers move nonstop across the terminal, and drivers have huge blind spots.',
    howYouStaySafe: 'Always stay inside marked pedestrian walkways, make eye contact with drivers before crossing, wear your high visibility vest, and never look down at a personal phone while walking.',
  },
  {
    number: 2,
    title: 'Suspended Loads',
    plainExplanation: 'A loaded shipping container hanging from a crane or reach stacker can weigh over 30 tonnes. If a cable or lock fails, nobody underneath survives.',
    howYouStaySafe: 'Never walk, stand, or cut shortcuts underneath a hanging container or crane boom, even for two seconds.',
  },
  {
    number: 3,
    title: 'Working at Height',
    plainExplanation: 'Falling from the top of a container stack, a ship deck, or a tall crane ladder causes severe or fatal injuries.',
    howYouStaySafe: 'Never climb onto containers or elevated platforms unless authorized, trained, and clipped into proper fall protection gear.',
  },
  {
    number: 4,
    title: 'Stored Energy',
    plainExplanation: 'High voltage power rails for electric cranes, refrigerated container plugs, pressurized hydraulics, and tight ship mooring ropes hold dangerous hidden energy.',
    howYouStaySafe: 'Stay clear of electrical cabinets, energized crane rails, and mooring lines while ships are tying up.',
  },
  {
    number: 5,
    title: 'Control of Contractors',
    plainExplanation: 'Many port accidents happen when contract workers rush or skip rules that permanent staff follow.',
    howYouStaySafe: 'As a Nalfem Consult contract worker at MPS, treat every MPS safety rule as non negotiable. Speak up immediately if you spot an unsafe act.',
  },
];
