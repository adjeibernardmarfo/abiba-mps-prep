import { CV_SECTIONS, DEGREE_BRIDGE_ANSWER } from '../data/cvBreakdown';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { INTERVIEW_QUESTIONS, QUIZ_QUESTIONS } from '../data/practice';
import {
  CONTAINER_ID_PARTS,
  DEVICE_GUIDES,
  DISCHARGE_STEPS,
  LOADING_STEPS,
} from '../data/roleAndDevices';
import {
  CORPORATE_CONCEPTS,
  FATAL_FIVE_HAZARDS,
  FIRST_PRINCIPLES_PORT,
  HIRING_JOURNEY,
  MPS_OWNERSHIP,
  MPS_STATS,
  OFFICIAL_WEAR_REASONS,
  SUBMISSION_CHECKLIST,
} from '../data/startAndCompany';
import type { GlossaryCategory } from '../types';
import { escapeHtml } from '../utils/escapeHtml';
import { CHECK_ICON, CHEVRON_ICON, PLAY_ICON, renderDeviceIllustration } from './icons';

export interface AppRenderState {
  readonly checkedItems: ReadonlySet<string>;
  readonly masteredBullets: ReadonlySet<string>;
  readonly openCvBullets: ReadonlySet<string>;
  readonly activeContainerSegment: number;
  readonly glossaryQuery: string;
  readonly glossaryCategory: GlossaryCategory;
  readonly openQuestions: ReadonlySet<string>;
  readonly quizAnswers: Readonly<Record<string, number>>;
}

export function renderStartSection(state: AppRenderState): string {
  const completedCount = state.checkedItems.size;
  const totalCount = SUBMISSION_CHECKLIST.length;

  const reasonsHtml = OFFICIAL_WEAR_REASONS.map(
    (item) => `
      <article class="card soft-card">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.body)}</p>
      </article>
    `,
  ).join('');

  const checklistHtml = SUBMISSION_CHECKLIST.map((item) => {
    const isChecked = state.checkedItems.has(item.id);
    const checkedClass = isChecked ? ' checked' : '';
    const ariaChecked = isChecked ? 'true' : 'false';
    return `
      <button
        type="button"
        class="check-row${checkedClass}"
        data-action="toggle-check"
        data-id="${escapeHtml(item.id)}"
        role="checkbox"
        aria-checked="${ariaChecked}"
      >
        <span class="check-box">${isChecked ? CHECK_ICON : ''}</span>
        <span class="check-copy">
          <strong>${escapeHtml(item.label)}</strong>
          <span>${escapeHtml(item.note)}</span>
        </span>
      </button>
    `;
  }).join('');

  const journeyHtml = HIRING_JOURNEY.map(
    (step) => `
      <li class="timeline-item">
        <div class="timeline-badge">${step.stepNumber}</div>
        <div class="timeline-content">
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.detail)}</p>
        </div>
      </li>
    `,
  ).join('');

  return `
    <section class="section-stack">
      <div class="callout-banner">
        <p class="eyebrow">First things first, Abiba</p>
        <h2>Why did reception tell you to go wear official wear?</h2>
        <p>
          Take that as a very good sign, not a setback. They want your application inside their system, and they wanted you looking ready before letting you submit. Here is why recruitment offices like Nalfem Consult do that:
        </p>
      </div>

      <div class="grid-3">
        ${reasonsHtml}
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Tap each item as you pack</p>
            <h2>Your Checklist Before Going Back to Community 1</h2>
          </div>
          <span class="pill-counter">${completedCount} of ${totalCount} ready</span>
        </div>
        <div class="checklist-list">
          ${checklistHtml}
        </div>
      </div>

      <div class="panel">
        <p class="eyebrow">What happens next</p>
        <h2>The 5 Step Path from Nalfem Consult to MPS Quayside</h2>
        <ol class="timeline">
          ${journeyHtml}
        </ol>
      </div>

      <div class="next-row">
        <button type="button" class="btn-primary" data-action="go-tab" data-tab="mps">
          Next: Learn Everything About MPS
        </button>
      </div>
    </section>
  `;
}

export function renderMpsSection(): string {
  const firstPrinciplesHtml = FIRST_PRINCIPLES_PORT.map(
    (item) => `
      <article class="card">
        <h3>${escapeHtml(item.heading)}</h3>
        <p>${escapeHtml(item.story)}</p>
      </article>
    `,
  ).join('');

  const ownershipBarsHtml = MPS_OWNERSHIP.map(
    (stake) => `
      <div class="share-card">
        <div class="share-top">
          <strong>${escapeHtml(stake.name)}</strong>
          <span class="share-pct">${stake.percentage}%</span>
        </div>
        <div class="share-bar-track">
          <div class="share-bar-fill" style="width: ${stake.percentage}%; background: ${stake.colorHex};"></div>
        </div>
        <p>${escapeHtml(stake.role)}</p>
      </div>
    `,
  ).join('');

  const conceptsHtml = CORPORATE_CONCEPTS.map(
    (card) => `
      <article class="card">
        <h3>${escapeHtml(card.term)}</h3>
        <p>${escapeHtml(card.simpleMeaning)}</p>
        <p class="why-note"><strong>Why it matters for you:</strong> ${escapeHtml(card.whyItMatters)}</p>
      </article>
    `,
  ).join('');

  const statsHtml = MPS_STATS.map(
    (stat) => `
      <article class="stat-card">
        <div class="stat-value">${escapeHtml(stat.value)}</div>
        <div class="stat-label">${escapeHtml(stat.label)}</div>
        <p>${escapeHtml(stat.context)}</p>
      </article>
    `,
  ).join('');

  const fatalFiveHtml = FATAL_FIVE_HAZARDS.map(
    (hazard) => `
      <article class="hazard-card">
        <div class="hazard-num">${hazard.number}</div>
        <div>
          <h3>${escapeHtml(hazard.title)}</h3>
          <p>${escapeHtml(hazard.plainExplanation)}</p>
          <p class="safe-rule"><strong>Your rule:</strong> ${escapeHtml(hazard.howYouStaySafe)}</p>
        </div>
      </article>
    `,
  ).join('');

  return `
    <section class="section-stack">
      <div class="panel">
        <p class="eyebrow">Start from zero</p>
        <h2>How a Container Port Actually Works</h2>
        <p class="lead">
          Never memorize big words without understanding the simple reality behind them. Once these three ideas click, every maritime term makes instant sense.
        </p>
        <div class="grid-3">
          ${firstPrinciplesHtml}
        </div>
      </div>

      <div class="panel">
        <p class="eyebrow">Who owns Meridian Port Services</p>
        <h2>The 3 Partners Behind MPS Terminal 3</h2>
        <p class="lead">
          MPS is not owned by one single organization. Ghana public port authority (GPHA) teamed up with two global maritime giants (APM Terminals and AGL, holding their 70% together through Meridian Port Holdings) to build Terminal 3 at Tema Port.
        </p>
        <div class="share-stack">
          ${ownershipBarsHtml}
        </div>
        <div class="callout-tip">
          <strong>How Nalfem Consult fits in:</strong> MPS outsources contract operational roles like Tally Clerks through Nalfem Consult. Your contract and HR paperwork sit with Nalfem Consult, while your daily work, supervisors, and safety standards are right inside MPS Terminal 3.
        </div>
      </div>

      <div class="panel">
        <p class="eyebrow">Plain English definitions</p>
        <h2>Business Terms You Might Hear in the Interview</h2>
        <div class="grid-2">
          ${conceptsHtml}
        </div>
      </div>

      <div class="panel">
        <p class="eyebrow">Key numbers to know naturally</p>
        <h2>MPS Terminal 3 at a Glance</h2>
        <p class="lead">
          MPS vision is to make Tema Port the leading maritime and transshipment hub for West and Central Africa, powering regional trade under AfCFTA and serving landlocked neighbors Burkina Faso, Mali, and Niger.
        </p>
        <div class="grid-3">
          ${statsHtml}
        </div>
      </div>

      <div class="panel safety-panel">
        <p class="eyebrow safety-eyebrow">The number one topic in port interviews</p>
        <h2>MPS Safety Culture (HSSE) & The Fatal 5</h2>
        <p class="lead">
          At MPS, safety comes before speed every single time. Port teams focus heavily on five major risks known as the Fatal 5. Knowing these five hazards and respecting the zero tolerance drug and alcohol policy will immediately earn interviewers respect.
        </p>
        <div class="hazard-grid">
          ${fatalFiveHtml}
        </div>
      </div>

      <div class="next-row">
        <button type="button" class="btn-primary" data-action="go-tab" data-tab="role">
          Next: Understand Your Tally Clerk Role
        </button>
      </div>
    </section>
  `;
}

export function renderRoleSection(state: AppRenderState): string {
  const dischargeHtml = DISCHARGE_STEPS.map(
    (item) => `
      <li class="flow-step">
        <h4>${escapeHtml(item.step)}</h4>
        <p>${escapeHtml(item.detail)}</p>
      </li>
    `,
  ).join('');

  const loadingHtml = LOADING_STEPS.map(
    (item) => `
      <li class="flow-step">
        <h4>${escapeHtml(item.step)}</h4>
        <p>${escapeHtml(item.detail)}</p>
      </li>
    `,
  ).join('');

  const activePart = CONTAINER_ID_PARTS[state.activeContainerSegment] ?? CONTAINER_ID_PARTS[0];
  const segmentButtonsHtml = CONTAINER_ID_PARTS.map((part, index) => {
    const activeClass = index === state.activeContainerSegment ? ' is-selected' : '';
    return `
      <button
        type="button"
        class="iso-seg ${part.colorClass}${activeClass}"
        data-action="select-iso-seg"
        data-index="${index}"
      >
        ${escapeHtml(part.segment)}
      </button>
    `;
  }).join('');

  return `
    <section class="section-stack">
      <div class="callout-banner">
        <p class="eyebrow">What your contact meant in the voice note</p>
        <h2>As a Tally Clerk, you are the eyes of MPS on the ground</h2>
        <p>
          Think about a giant ship carrying thousands of steel containers worth millions of dollars. The crane operator sits over 40 meters high in a glass cabin and cannot read small serial numbers, inspect seals, or spot rust holes from way up there. You stand safely on the quayside verifying every single box so the real world matches the computer system 100%.
        </p>
      </div>

      <div class="grid-2">
        <div class="panel">
          <p class="eyebrow">Operation 1 (Imports)</p>
          <h3>Vessel Discharge (Offloading)</h3>
          <ol class="flow-list">
            ${dischargeHtml}
          </ol>
        </div>

        <div class="panel">
          <p class="eyebrow">Operation 2 (Exports)</p>
          <h3>Vessel Loading (Shipping Out)</h3>
          <ol class="flow-list">
            ${loadingHtml}
          </ol>
        </div>
      </div>

      <div class="panel">
        <p class="eyebrow">Interactive mini trainer</p>
        <h2>How to Read Any Container Number (ISO 6346)</h2>
        <p class="lead">
          Every shipping container in the world carries an 11 character ID painted on its doors and sides. Tap any colored part of the container code below to see what it means.
        </p>
        <div class="iso-playground">
          <div class="iso-code-row" role="group" aria-label="ISO container number segments">
            ${segmentButtonsHtml}
          </div>
          ${
            activePart
              ? `<div class="iso-explainer">
                  <h4>${escapeHtml(activePart.label)}: <code>${escapeHtml(activePart.segment)}</code></h4>
                  <p>${escapeHtml(activePart.meaning)}</p>
                </div>`
              : ''
          }
        </div>
      </div>

      <div class="next-row">
        <button type="button" class="btn-primary" data-action="go-tab" data-tab="cv">
          Next: Master Every Single Bullet on Your CV
        </button>
      </div>
    </section>
  `;
}

export function renderCvSection(state: AppRenderState): string {
  const totalBullets = CV_SECTIONS.reduce((sum, sec) => sum + sec.bullets.length, 0);
  const masteredCount = state.masteredBullets.size;

  const sectionsHtml = CV_SECTIONS.map((section) => {
    const bulletsHtml = section.bullets
      .map((bullet) => {
        const isOpen = state.openCvBullets.has(bullet.id);
        const isMastered = state.masteredBullets.has(bullet.id);
        const openClass = isOpen ? ' is-open' : '';
        const masteredClass = isMastered ? ' is-mastered' : '';

        const termsHtml = bullet.termsInside
          .map(
            (termItem) => `
              <li>
                <strong>${escapeHtml(termItem.term)}:</strong> ${escapeHtml(termItem.explanation)}
              </li>
            `,
          )
          .join('');

        return `
          <article class="cv-bullet-card${openClass}${masteredClass}">
            <button
              type="button"
              class="cv-bullet-trigger"
              data-action="toggle-cv-bullet"
              data-id="${escapeHtml(bullet.id)}"
              aria-expanded="${isOpen ? 'true' : 'false'}"
            >
              <span class="cv-bullet-text">
                ${isMastered ? '<span class="done-tag">Mastered</span>' : ''}
                <span>${escapeHtml(bullet.exactBullet)}</span>
              </span>
              <span class="chevron">${CHEVRON_ICON}</span>
            </button>
            ${
              isOpen
                ? `<div class="cv-bullet-body">
                    <div class="cv-block">
                      <h4>What this actually means</h4>
                      <p>${escapeHtml(bullet.whatItMeans)}</p>
                    </div>
                    <div class="cv-block">
                      <h4>Every term inside this bullet</h4>
                      <ul class="term-list">${termsHtml}</ul>
                    </div>
                    <div class="cv-block say-block">
                      <h4>How to explain it naturally in the interview</h4>
                      <p>"${escapeHtml(bullet.howToSayIt)}"</p>
                    </div>
                    <div class="cv-actions">
                      <button
                        type="button"
                        class="btn-master${masteredClass}"
                        data-action="toggle-master-bullet"
                        data-id="${escapeHtml(bullet.id)}"
                      >
                        ${isMastered ? `${CHECK_ICON} Got this bullet down` : 'Mark bullet as understood'}
                      </button>
                    </div>
                  </div>`
                : ''
            }
          </article>
        `;
      })
      .join('');

    return `
      <div class="panel">
        <div class="cv-section-head">
          <div>
            <p class="eyebrow">${escapeHtml(section.period)}</p>
            <h3>${escapeHtml(section.roleTitle)}</h3>
            <p class="org-line">${escapeHtml(section.organization)}</p>
          </div>
        </div>
        <div class="callout-tip">${escapeHtml(section.bigPictureTip)}</div>
        <div class="cv-bullets-stack">
          ${bulletsHtml}
        </div>
      </div>
    `;
  }).join('');

  return `
    <section class="section-stack">
      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Every word on your CV explained</p>
            <h2>Know Your Own Story Inside Out</h2>
          </div>
          <span class="pill-counter">${masteredCount} of ${totalBullets} bullets mastered</span>
        </div>
        <p class="lead">
          Interviewers love picking one random line off a CV and asking you to explain it. Tap every bullet below to read the plain English meaning, every technical term inside it, and a natural way to say it out loud.
        </p>
        <div class="bridge-box">
          <h4>Expected question: "${escapeHtml(DEGREE_BRIDGE_ANSWER.question)}"</h4>
          <p>"${escapeHtml(DEGREE_BRIDGE_ANSWER.answer)}"</p>
        </div>
      </div>

      ${sectionsHtml}

      <div class="panel">
        <p class="eyebrow">Education & Skills note</p>
        <h3>Your Languages & Local Advantage</h3>
        <p>
          Your CV lists <strong>English (Fluent)</strong> and <strong>Twi (Conversational)</strong>, plus schooling at <strong>Methodist Day SHS in Tema Community 11</strong> and living in <strong>Lashibi</strong>. At Tema Port, speaking both clear English with supervisors and friendly Twi with local truck drivers makes communication effortless, and living close to Tema proves you can reliably make early morning and night shifts.
        </p>
      </div>

      <div class="next-row">
        <button type="button" class="btn-primary" data-action="go-tab" data-tab="devices">
          Next: See the Devices & Watch Videos
        </button>
      </div>
    </section>
  `;
}

export function renderDevicesSection(): string {
  const cardsHtml = DEVICE_GUIDES.map((device) => {
    const stepsHtml = device.howItWorks
      .map((step) => `<li>${escapeHtml(step)}</li>`)
      .join('');

    const linksHtml = device.videoLinks
      .map(
        (video) => `
          <a
            class="video-link-card"
            href="${escapeHtml(video.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span class="play-badge">${PLAY_ICON}</span>
            <span class="video-copy">
              <strong>${escapeHtml(video.title)}</strong>
              <span>${escapeHtml(video.watchFor)}</span>
            </span>
          </a>
        `,
      )
      .join('');

    return `
      <article class="panel device-card">
        <div class="device-header">
          <div class="device-art">
            ${renderDeviceIllustration(device.iconKey)}
          </div>
          <div>
            <p class="eyebrow">${escapeHtml(device.category)}</p>
            <h3>${escapeHtml(device.name)}</h3>
            <p>${escapeHtml(device.summary)}</p>
          </div>
        </div>

        <div class="device-body">
          <h4>How it works step by step</h4>
          <ul class="clean-list">
            ${stepsHtml}
          </ul>
          <div class="callout-tip">
            <strong>Interview tip:</strong> ${escapeHtml(device.interviewTip)}
          </div>
          <div class="video-links">
            ${linksHtml}
          </div>
        </div>
      </article>
    `;
  }).join('');

  return `
    <section class="section-stack">
      <div class="callout-banner">
        <p class="eyebrow">See the machines with your own eyes</p>
        <h2>Every Port Device on Your CV and at MPS</h2>
        <p>
          Reading about a Reach Stacker or an NII X ray scanner is helpful, but watching a 2 minute video makes it stick forever. Tap any YouTube button below to watch real port footage right on your phone.
        </p>
      </div>

      ${cardsHtml}

      <div class="next-row">
        <button type="button" class="btn-primary" data-action="go-tab" data-tab="glossary">
          Next: Browse Every Abbreviation
        </button>
      </div>
    </section>
  `;
}

export function renderGlossarySection(state: AppRenderState): string {
  const categories: readonly GlossaryCategory[] = [
    'All',
    'MPS and Port',
    'Machines and Tech',
    'Safety',
    'Your CV',
  ];

  const normalizedQuery = state.glossaryQuery.trim().toLowerCase();
  const filtered = GLOSSARY_ENTRIES.filter((entry) => {
    const matchesCategory =
      state.glossaryCategory === 'All' || entry.category === state.glossaryCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      entry.acronym.toLowerCase().includes(normalizedQuery) ||
      entry.fullName.toLowerCase().includes(normalizedQuery) ||
      entry.explanation.toLowerCase().includes(normalizedQuery)
    );
  });

  const filterChipsHtml = categories
    .map((cat) => {
      const activeClass = cat === state.glossaryCategory ? ' is-active' : '';
      return `
        <button
          type="button"
          class="filter-chip${activeClass}"
          data-action="filter-glossary"
          data-category="${escapeHtml(cat)}"
        >
          ${escapeHtml(cat)}
        </button>
      `;
    })
    .join('');

  const cardsHtml =
    filtered.length > 0
      ? filtered
          .map(
            (entry) => `
              <article class="glossary-card">
                <div class="glossary-top">
                  <span class="acronym-badge">${escapeHtml(entry.acronym)}</span>
                  <span class="cat-tag">${escapeHtml(entry.category)}</span>
                </div>
                <h3>${escapeHtml(entry.fullName)}</h3>
                <p>${escapeHtml(entry.explanation)}</p>
              </article>
            `,
          )
          .join('')
      : `<div class="empty-state">No abbreviation matched "${escapeHtml(state.glossaryQuery)}". Try clearing your search.</div>`;

  return `
    <section class="section-stack">
      <div class="panel">
        <p class="eyebrow">Zero jargon left unexplained</p>
        <h2>Every Abbreviation Broken Down</h2>
        <p class="lead">
          Search any acronym from MPS or from your CV to refresh your memory in seconds.
        </p>

        <div class="glossary-controls">
          <input
            type="search"
            id="glossary-search"
            class="search-input"
            placeholder="Type an acronym like NII, TOS, AGL, GMP, or TTFPP..."
            value="${escapeHtml(state.glossaryQuery)}"
            aria-label="Search abbreviations"
          />
          <div class="filter-row">
            ${filterChipsHtml}
          </div>
        </div>

        <div class="glossary-grid">
          ${cardsHtml}
        </div>
      </div>

      <div class="next-row">
        <button type="button" class="btn-primary" data-action="go-tab" data-tab="practice">
          Next: Practice Interview Questions & Quiz
        </button>
      </div>
    </section>
  `;
}

export function renderPracticeSection(state: AppRenderState): string {
  const qaHtml = INTERVIEW_QUESTIONS.map((item, idx) => {
    const isOpen = state.openQuestions.has(item.id);
    const openClass = isOpen ? ' is-open' : '';
    return `
      <article class="qa-card${openClass}">
        <button
          type="button"
          class="qa-trigger"
          data-action="toggle-qa"
          data-id="${escapeHtml(item.id)}"
          aria-expanded="${isOpen ? 'true' : 'false'}"
        >
          <span class="qa-q">
            <span class="qa-num">Q${idx + 1}</span>
            <span>${escapeHtml(item.question)}</span>
          </span>
          <span class="chevron">${CHEVRON_ICON}</span>
        </button>
        ${
          isOpen
            ? `<div class="qa-body">
                <p class="qa-why"><strong>Why they ask this:</strong> ${escapeHtml(item.whyTheyAsk)}</p>
                <div class="say-block">
                  <h4>Strong natural answer</h4>
                  <p>"${escapeHtml(item.sampleAnswer)}"</p>
                </div>
              </div>`
            : ''
        }
      </article>
    `;
  }).join('');

  const answeredKeys = Object.keys(state.quizAnswers);
  const score = QUIZ_QUESTIONS.reduce((acc, q) => {
    const chosen = state.quizAnswers[q.id];
    if (chosen === q.correctIndex) return acc + 1;
    return acc;
  }, 0);

  const quizHtml = QUIZ_QUESTIONS.map((q, qIdx) => {
    const chosen = state.quizAnswers[q.id];
    const hasAnswered = chosen !== undefined;

    const optionsHtml = q.options
      .map((opt, optIdx) => {
        let stateClass = '';
        if (hasAnswered) {
          if (optIdx === q.correctIndex) {
            stateClass = ' is-correct';
          } else if (optIdx === chosen) {
            stateClass = ' is-wrong';
          }
        }
        return `
          <button
            type="button"
            class="quiz-option${stateClass}"
            data-action="answer-quiz"
            data-qid="${escapeHtml(q.id)}"
            data-option="${optIdx}"
          >
            ${escapeHtml(opt)}
          </button>
        `;
      })
      .join('');

    const feedbackHtml = hasAnswered
      ? `<div class="quiz-feedback ${chosen === q.correctIndex ? 'fb-good' : 'fb-retry'}">
          <strong>${chosen === q.correctIndex ? 'Correct!' : 'Good try!'}</strong> ${escapeHtml(q.explanation)}
        </div>`
      : '';

    return `
      <article class="quiz-card">
        <h4>${qIdx + 1}. ${escapeHtml(q.prompt)}</h4>
        <div class="quiz-options">
          ${optionsHtml}
        </div>
        ${feedbackHtml}
      </article>
    `;
  }).join('');

  return `
    <section class="section-stack">
      <div class="panel">
        <p class="eyebrow">Practice saying these out loud</p>
        <h2>10 Realistic Interview Questions Tailored to You</h2>
        <p class="lead">
          Try answering each question in your own words first, then tap it to compare with a strong, natural sample answer.
        </p>
        <div class="qa-stack">
          ${qaHtml}
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Test yourself before you walk in</p>
            <h2>Quick 10 Question Readiness Quiz</h2>
          </div>
          <span class="pill-counter">Score: ${score} / ${QUIZ_QUESTIONS.length}</span>
        </div>

        <div class="quiz-stack">
          ${quizHtml}
        </div>

        ${
          answeredKeys.length > 0
            ? `<div class="quiz-footer">
                <p class="quiz-summary">
                  You answered ${answeredKeys.length} of ${QUIZ_QUESTIONS.length} questions (${score} right so far). Aim for 9 or 10 out of 10 before heading to Community 1!
                </p>
                <button type="button" class="btn-secondary" data-action="reset-quiz">
                  Reset Quiz and Try Again
                </button>
              </div>`
            : ''
        }
      </div>
    </section>
  `;
}
