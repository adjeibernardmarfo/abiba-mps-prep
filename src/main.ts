import './styles/main.css';
import { NAV_ITEMS } from './data/startAndCompany';
import {
  type AppRenderState,
  renderCvSection,
  renderDevicesSection,
  renderGlossarySection,
  renderMpsSection,
  renderPracticeSection,
  renderRoleSection,
  renderStartSection,
} from './components/renderSections';
import type { GlossaryCategory, SectionId } from './types';
import { escapeHtml } from './utils/escapeHtml';
import {
  loadChecklistState,
  loadMasteredBullets,
  saveChecklistState,
  saveMasteredBullets,
} from './utils/storage';

interface AppState extends AppRenderState {
  activeTab: SectionId;
  checkedItems: Set<string>;
  masteredBullets: Set<string>;
  openCvBullets: Set<string>;
  activeContainerSegment: number;
  glossaryQuery: string;
  glossaryCategory: GlossaryCategory;
  openQuestions: Set<string>;
  quizAnswers: Record<string, number>;
}

const VALID_TABS: ReadonlySet<string> = new Set<SectionId>([
  'start',
  'mps',
  'role',
  'cv',
  'devices',
  'glossary',
  'practice',
]);

const VALID_GLOSSARY_CATS: ReadonlySet<string> = new Set<GlossaryCategory>([
  'All',
  'MPS and Port',
  'Machines and Tech',
  'Safety',
  'Your CV',
]);

const state: AppState = {
  activeTab: 'start',
  checkedItems: loadChecklistState(),
  masteredBullets: loadMasteredBullets(),
  openCvBullets: new Set<string>(['gpha-1']),
  activeContainerSegment: 0,
  glossaryQuery: '',
  glossaryCategory: 'All',
  openQuestions: new Set<string>(['q1']),
  quizAnswers: {},
};

function renderActiveContent(): string {
  switch (state.activeTab) {
    case 'start':
      return renderStartSection(state);
    case 'mps':
      return renderMpsSection();
    case 'role':
      return renderRoleSection(state);
    case 'cv':
      return renderCvSection(state);
    case 'devices':
      return renderDevicesSection();
    case 'glossary':
      return renderGlossarySection(state);
    case 'practice':
      return renderPracticeSection(state);
  }
}

function renderApp(): void {
  const root = document.querySelector<HTMLDivElement>('#app');
  if (!root) return;

  const navButtonsHtml = NAV_ITEMS.map((item) => {
    const activeClass = item.id === state.activeTab ? ' is-active' : '';
    return `
      <button
        type="button"
        class="nav-pill${activeClass}"
        data-action="go-tab"
        data-tab="${item.id}"
        aria-current="${item.id === state.activeTab ? 'page' : 'false'}"
      >
        <span class="nav-full">${escapeHtml(item.label)}</span>
        <span class="nav-short">${escapeHtml(item.shortLabel)}</span>
      </button>
    `;
  }).join('');

  root.innerHTML = `
    <header class="hero">
      <div class="container hero-inner">
        <span class="hero-tag">Tema Port Terminal 3 Prep Guide</span>
        <h1>Abiba Interview Prep for MPS Tally Clerk</h1>
        <p class="hero-sub">
          Everything you need to know about Meridian Port Services, Nalfem Consult, every single line on your CV, and the port machines you will talk about. Built simple, clear, and ready for your phone.
        </p>
      </div>
    </header>

    <nav class="sticky-nav" aria-label="Study guide sections">
      <div class="container nav-track">
        ${navButtonsHtml}
      </div>
    </nav>

    <main class="container main-content">
      ${renderActiveContent()}
    </main>

    <footer class="site-footer">
      <div class="container">
        <p>You already have real Port of Tema experience from your National Service. Walk in calm, sharp, and confident, Abiba. You have got this!</p>
      </div>
    </footer>
  `;
}

function bindEvents(): void {
  const root = document.querySelector<HTMLDivElement>('#app');
  if (!root) return;

  root.addEventListener('click', (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const button = target.closest<HTMLElement>('[data-action]');
    if (!button) return;

    const action = button.dataset.action;
    if (!action) return;

    if (action === 'go-tab') {
      const tab = button.dataset.tab;
      if (tab && VALID_TABS.has(tab)) {
        state.activeTab = tab as SectionId;
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (action === 'toggle-check') {
      const id = button.dataset.id;
      if (!id) return;
      if (state.checkedItems.has(id)) {
        state.checkedItems.delete(id);
      } else {
        state.checkedItems.add(id);
      }
      saveChecklistState(state.checkedItems);
      renderApp();
      return;
    }

    if (action === 'select-iso-seg') {
      const idx = Number(button.dataset.index);
      if (!Number.isNaN(idx)) {
        state.activeContainerSegment = idx;
        renderApp();
      }
      return;
    }

    if (action === 'toggle-cv-bullet') {
      const id = button.dataset.id;
      if (!id) return;
      if (state.openCvBullets.has(id)) {
        state.openCvBullets.delete(id);
      } else {
        state.openCvBullets.add(id);
      }
      renderApp();
      return;
    }

    if (action === 'toggle-master-bullet') {
      const id = button.dataset.id;
      if (!id) return;
      if (state.masteredBullets.has(id)) {
        state.masteredBullets.delete(id);
      } else {
        state.masteredBullets.add(id);
      }
      saveMasteredBullets(state.masteredBullets);
      renderApp();
      return;
    }

    if (action === 'filter-glossary') {
      const category = button.dataset.category;
      if (category && VALID_GLOSSARY_CATS.has(category)) {
        state.glossaryCategory = category as GlossaryCategory;
        renderApp();
      }
      return;
    }

    if (action === 'toggle-qa') {
      const id = button.dataset.id;
      if (!id) return;
      if (state.openQuestions.has(id)) {
        state.openQuestions.delete(id);
      } else {
        state.openQuestions.add(id);
      }
      renderApp();
      return;
    }

    if (action === 'answer-quiz') {
      const qid = button.dataset.qid;
      const optIdx = Number(button.dataset.option);
      if (qid && !Number.isNaN(optIdx)) {
        state.quizAnswers[qid] = optIdx;
        renderApp();
      }
      return;
    }

    if (action === 'reset-quiz') {
      state.quizAnswers = {};
      renderApp();
    }
  });

  root.addEventListener('input', (event: Event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.id !== 'glossary-search') return;

    const cursorPos = target.selectionStart ?? target.value.length;
    state.glossaryQuery = target.value;
    renderApp();

    const freshInput = document.querySelector<HTMLInputElement>('#glossary-search');
    if (freshInput) {
      freshInput.focus();
      freshInput.setSelectionRange(cursorPos, cursorPos);
    }
  });
}

renderApp();
bindEvents();
