import type { InterviewQuestion, QuizQuestion } from '../types';

export const INTERVIEW_QUESTIONS: readonly InterviewQuestion[] = [
  {
    id: 'q1',
    question: 'Tell us about yourself.',
    whyTheyAsk: 'They want to hear how clearly you speak and immediately connect your past experience to the Tally Clerk job.',
    sampleAnswer:
      'My name is Abiba. I graduated from UDS with a B.Sc. in Food Science and Technology, and I recently completed my National Service in the Export Department at GPHA, Port of Tema. During my service, I inspected empty and loaded ISO containers for damage, checked NII X ray clearances and bolt seal numbers against export manifests, issued stamped waybills, tallied over 100 containers per vessel at shipside, and updated the Terminal Operating System for reach stacker movements. Earlier I also interned on the production floor at Alpha Industries (Top Choco), where I worked shifts and followed strict GMP and quality rules. I am detail focused, serious about terminal safety, and eager to contribute as a Tally Clerk at MPS.',
  },
  {
    id: 'q2',
    question: 'What do you know about Meridian Port Services (MPS)?',
    whyTheyAsk: 'They want to see whether you cared enough to research the company beyond just submitting a CV.',
    sampleAnswer:
      'MPS is a Public Private Partnership joint venture that operates Terminal 3 at the Port of Tema. It is owned 30% by GPHA and 70% jointly by APM Terminals and Africa Global Logistics (AGL), formerly Bollore. Through the 1.5 billion dollar Tema Port Expansion Project, MPS built a modern deep water terminal with four 16 meter berths, a 1.4 kilometer quay, STS and electric RTG cranes, and Navis N4 digital systems. Today MPS handles over 95% of Ghana container cargo, serves as a key West African transshipment hub, and puts HSSE safety above everything else.',
  },
  {
    id: 'q3',
    question: 'What does a Tally Clerk actually do, and why does the role matter?',
    whyTheyAsk: 'They want to confirm you understand the daily reality of the job and the cost of mistakes.',
    sampleAnswer:
      'A Tally Clerk acts as the eyes of the company on the quayside. During vessel discharge, we inspect each container coming off the ship, verify its ISO container number, seal, and physical condition, and record the discharge live on our handheld device into the Terminal Operating System. During loading, we match export containers against the loading list and guide operators so the exact right box goes onto the vessel. Accuracy matters deeply because even one mistyped number or missed damage report can cause lost containers, ship delays, or costly claims.',
  },
  {
    id: 'q4',
    question: 'You studied Food Science and Technology. Why do you want to work in port operations?',
    whyTheyAsk: 'They want reassurance that you are genuinely interested in port work and will not quit in two months.',
    sampleAnswer:
      'Food Science built my foundation in careful inspections, exact measurements, safety rules, and honest documentation. When National Service placed me in the Export Department at Tema Port, I saw how directly those habits fit container operations. I truly enjoyed shipside tallying and learning how maritime trade moves, and I want to grow my career in terminal operations at a world class facility like MPS.',
  },
  {
    id: 'q5',
    question: 'What would you do if a container seal number does not match the manifest, or you spot a fresh hole in the container?',
    whyTheyAsk: 'Classic scenario test for integrity, courage to speak up, and following escalation procedures.',
    sampleAnswer:
      'I would never ignore it or quietly allow the container to be loaded. I would flag the container right away, record the exact seal discrepancy or damage details in the device or logbook, and escalate immediately to my shift supervisor or security desk according to terminal procedures. A broken or mismatched seal can indicate tampering, and an unrecorded hole can damage cargo and expose the terminal to claims.',
  },
  {
    id: 'q6',
    question: 'How do you keep yourself and others safe on the quayside?',
    whyTheyAsk: 'Safety is the single biggest make or break topic in port interviews.',
    sampleAnswer:
      'First, I always wear full required PPE: steel toe safety boots, high visibility vest, and helmet. Second, I stay strictly inside pedestrian walkways, stay alert around trucks, ITVs, and crane blind spots, and never stand or walk under a suspended container load. I keep my personal phone away on duty and speak up immediately if I spot any unsafe act.',
  },
  {
    id: 'q7',
    question: 'Walk us through what you checked at GPHA before issuing a stamped waybill.',
    whyTheyAsk: 'They are checking that your CV bullets are real and that you actually did the work yourself.',
    sampleAnswer:
      'Before stamping a waybill, I matched both the truck ID and the 11 character ISO container number against the export list, checked the physical box for visible dents or holes, verified its NII Customs X ray clearance and container status, and confirmed the physical door seal number matched the export manifest. Only when every single detail matched did I stamp the waybill to authorize movement to shipside and record it in the logbook.',
  },
  {
    id: 'q8',
    question: 'What happens if you make a mistake typing a container number into the handheld device?',
    whyTheyAsk: 'They want honesty and awareness of container check digits and error reporting, not someone claiming to be perfect.',
    sampleAnswer:
      'Every ISO container number has a boxed check digit at the end that helps catch typos right away, and I always double check the full ID before confirming. If an error ever slips through, I would immediately notify my shift supervisor or control room so the record in the TOS can be corrected cleanly right away rather than hiding it and causing a bigger tracking problem later.',
  },
  {
    id: 'q9',
    question: 'Are you comfortable with 24/7 shift work (including nights and weekends) and being contracted through Nalfem Consult?',
    whyTheyAsk: 'Vessels arrive day and night, and they want candidates who understand the contract arrangement clearly.',
    sampleAnswer:
      'Yes, completely. I know ships operate around the clock, and because I live nearby in Lashibi and schooled in Tema Community 11, commuting reliably for both day and night shifts is very manageable for me. I also clearly understand that the contract is managed through Nalfem Consult while working at MPS, and I am committed to representing both organizations professionally.',
  },
  {
    id: 'q10',
    question: 'Do you have any questions for us?',
    whyTheyAsk: 'Asking one thoughtful question makes you stand out immediately as smart, prepared, and engaged.',
    sampleAnswer:
      'Yes, thank you. What qualities make a brand new Tally Clerk stand out during their first 90 days of training and live shifts at Terminal 3?',
  },
];

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: 'quiz-1',
    prompt: 'Who are the three shareholders that own Meridian Port Services (MPS)?',
    options: [
      'GPHA (30%), APM Terminals (35%), and Africa Global Logistics / AGL (35%)',
      'GPHA (50%) and Nalfem Consult (50%)',
      'Ghana Customs (40%), Maersk (40%), and UDS (20%)',
      'Government of Ghana (100%)',
    ],
    correctIndex: 0,
    explanation: 'Spot on! GPHA owns 30%, while APM Terminals (Maersk) and Africa Global Logistics (AGL, formerly Bollore, now MSC) own 35% each through Meridian Port Holdings.',
  },
  {
    id: 'quiz-2',
    prompt: 'What does NII stand for in "NII X ray clearance" on your CV?',
    options: [
      'National Import Index',
      'Non Intrusive Inspection',
      'New International Identification',
      'Navis Interface Integration',
    ],
    correctIndex: 1,
    explanation: 'Correct! Non Intrusive Inspection means Customs scans the sealed container with X rays without breaking the seal or opening the doors.',
  },
  {
    id: 'quiz-3',
    prompt: 'You spot a container at shipside whose bolt seal number does NOT match the export manifest. What should you do?',
    options: [
      'Ignore it so the vessel does not get delayed',
      'Change the number in your logbook to match the door',
      'Flag the container, log the discrepancy, and immediately escalate to your supervisor or security',
      'Ask the truck driver to break the seal and put a new one on',
    ],
    correctIndex: 2,
    explanation: 'Exactly right. A mismatched seal can signal tampering or smuggling. Always stop, record the facts, and escalate immediately.',
  },
  {
    id: 'quiz-4',
    prompt: 'What is the single boxed digit at the very end of an ISO container number like MSKU 907032 [3]?',
    options: [
      'The weight of the container in tonnes',
      'The number of times the container crossed the ocean',
      'A math check digit used by computers to catch typing mistakes',
      'The berth number where the ship must park',
    ],
    correctIndex: 2,
    explanation: 'Yes! The check digit automatically catches accidental typos when a Tally Clerk enters a container ID into the handheld device.',
  },
  {
    id: 'quiz-5',
    prompt: 'Which Terminal Operating System (TOS) software runs MPS Terminal 3?',
    options: [
      'Microsoft PowerPoint',
      'Navis N4',
      'AutoCAD Port',
      'QuickBooks Cargo',
    ],
    correctIndex: 1,
    explanation: 'Nice! MPS Terminal 3 runs Navis N4, the world leading Terminal Operating System.',
  },
  {
    id: 'quiz-6',
    prompt: 'Which of these is one of the port industry "Fatal 5" hazards that MPS emphasizes?',
    options: [
      'Running out of printer paper',
      'Suspended Loads (containers hanging from cranes)',
      'Slow Wi Fi in the break room',
      'Forgetting a pen at reception',
    ],
    correctIndex: 1,
    explanation: 'Right! The Fatal 5 are Transportation, Suspended Loads, Working at Height, Stored Energy, and Control of Contractors. Never walk under a hanging container.',
  },
  {
    id: 'quiz-7',
    prompt: 'How many TEUs does ONE standard 40 foot container equal?',
    options: [
      '1 TEU',
      '2 TEUs',
      '4 TEUs',
      '40 TEUs',
    ],
    correctIndex: 1,
    explanation: 'Correct! TEU stands for Twenty foot Equivalent Unit, so a 40 foot box equals 2 TEUs.',
  },
  {
    id: 'quiz-8',
    prompt: 'What is the relationship between Nalfem Consult and MPS?',
    options: [
      'Nalfem Consult owns Terminal 3',
      'Nalfem Consult is the HR outsourcing agency that recruits and contracts Tally Clerks who then work daily at MPS',
      'Nalfem Consult is a rival port in Takoradi',
      'Nalfem Consult builds the STS cranes',
    ],
    correctIndex: 1,
    explanation: 'Yes! Your employment contract and HR administration are with Nalfem Consult, while you are deployed to work on the quayside at MPS.',
  },
  {
    id: 'quiz-9',
    prompt: 'How should your Ghana Card photocopy be attached to your CV when submitting at Nalfem Consult?',
    options: [
      'Front on page 1 and back on page 2',
      'Only the front side is needed',
      'Front and back photocopied together onto ONE single page',
      'Sent only as a screenshot on WhatsApp',
    ],
    correctIndex: 2,
    explanation: 'Spot on! Both the front and back of your Ghana Card must be copied onto a single page and attached to your CV.',
  },
  {
    id: 'quiz-10',
    prompt: 'What kind of heavy cranes does MPS Terminal 3 mainly use on the quay wall and in the yard?',
    options: [
      'Small warehouse forklifts only',
      'Ship to Shore (STS) quay cranes and electric Rubber Tyred Gantry (eRTG) yard cranes',
      'Farm tractors',
      'Helicopters',
    ],
    correctIndex: 1,
    explanation: 'Brilliant! Knowing that Terminal 3 uses STS cranes on the berth, ITVs on the quay, and eco friendly eRTGs in the yard shows real research.',
  },
];
