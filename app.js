/* OmniMind AI - Interactive Client Logic & Simulation Engines */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initHeroMockup();
  initIntegrations();
  initPlayground();
  initPricing();
  initNewsletter();
  initSmoothScroll();
});

/* 1. Dark/Light Theme Switching */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggleBtn');
  const currentTheme = localStorage.getItem('omnimind-theme') || 'dark';

  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('omnimind-theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme.toUpperCase()} mode`);
    });
  }
}

function updateThemeIcon(theme) {
  const iconSpan = document.getElementById('themeIcon');
  if (!iconSpan) return;
  if (theme === 'dark') {
    iconSpan.innerHTML = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`;
  } else {
    iconSpan.innerHTML = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`;
  }
}

/* 2. Hero Interactive Workspace Mockup Simulator Data & Logic */
const mockPlatformData = {
  gmail: {
    platform: 'Gmail',
    sender: 'Sarah Jenkins (VP Product)',
    subject: 'Re: Q3 Product Roadmap & Budget Approval',
    time: '10:42 AM',
    unreadCount: '3 New',
    summary: [
      'Sarah approved the $45K budget for the Q3 AI integration sprint.',
      'Requested updated Figma wireframes and security audit report before Friday.',
      'Offered to loop in DevOps team for API key provisioning.'
    ],
    actionItem: 'Send security audit report & finalized Figma link',
    reminder: {
      text: 'Follow up with Sarah re: DevOps API keys',
      due: 'Friday, 3:00 PM'
    },
    quickReply: 'Hi Sarah, thank you! I will send over the audit report and Figma link by Thursday EOD.'
  },
  whatsapp: {
    platform: 'WhatsApp',
    sender: 'Alex Riviera (Design Lead)',
    subject: 'Design System Sprint Group',
    time: '11:15 AM',
    unreadCount: '7 New',
    summary: [
      'Alex completed the dark mode color palette tokens and icons.',
      'Team agreed to test the Bento grid component on staging today at 4 PM.',
      'Need sign-off on the typography scale.'
    ],
    actionItem: 'Review Bento grid build on staging server',
    reminder: {
      text: 'Join Design Review Call on Google Meet',
      due: 'Today, 4:00 PM'
    },
    quickReply: 'Awesome work Alex! Testing staging build now and joining at 4 PM.'
  },
  outlook: {
    platform: 'Outlook',
    sender: 'Enterprise Client (Acme Corp)',
    subject: 'Contract Renewal & SLA Inquiries',
    time: '09:05 AM',
    unreadCount: '1 New',
    summary: [
      'Acme Corp wants to renew annual enterprise tier with 99.9% SLA guarantee.',
      'Requested custom data residency in EU region.',
      'Proposing a kickoff call on Monday next week.'
    ],
    actionItem: 'Draft EU Data Residency Addendum',
    reminder: {
      text: 'Schedule Acme Corp Enterprise Kickoff Meeting',
      due: 'Monday, 10:00 AM'
    },
    quickReply: 'Thank you for reaching out! We support EU residency natively. Let’s schedule Monday at 10 AM.'
  },
  telegram: {
    platform: 'Telegram',
    sender: 'Crypto & AI Devs Community',
    subject: 'Agentic Workflow Discussion Thread',
    time: '11:58 AM',
    unreadCount: '12 New',
    summary: [
      'Community discussion on low-latency LLM agent function calling.',
      'Recommended using local vector database indexing for message privacy.',
      'Shared open-source benchmark for multi-agent synthesis.'
    ],
    actionItem: 'Bookmark LLM vector indexing benchmark paper',
    reminder: {
      text: 'Review Agentic Benchmarks whitepaper',
      due: 'Tomorrow, 11:00 AM'
    },
    quickReply: 'Thanks for sharing! Reading the vector indexing paper now.'
  }
};

function initHeroMockup() {
  const tabs = document.querySelectorAll('.platform-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const platformKey = tab.dataset.platform;
      updateHeroMockupView(platformKey);
    });
  });

  // Setup Quick Reply Copy Button inside mockup
  const replyBtn = document.getElementById('mockupReplyBtn');
  if (replyBtn) {
    replyBtn.addEventListener('click', () => {
      const text = document.getElementById('mockupReplyText').innerText;
      navigator.clipboard.writeText(text).then(() => {
        showToast('AI Draft copied to clipboard!');
      });
    });
  }
}

function updateHeroMockupView(key) {
  const data = mockPlatformData[key];
  if (!data) return;

  const senderEl = document.getElementById('mockupSender');
  const subjectEl = document.getElementById('mockupSubject');
  const timeEl = document.getElementById('mockupTime');
  const summaryList = document.getElementById('mockupSummaryList');
  const actionEl = document.getElementById('mockupActionText');
  const reminderText = document.getElementById('mockupReminderText');
  const reminderDue = document.getElementById('mockupReminderDue');
  const replyText = document.getElementById('mockupReplyText');

  if (senderEl) senderEl.textContent = data.sender;
  if (subjectEl) subjectEl.textContent = data.subject;
  if (timeEl) timeEl.textContent = data.time;

  if (summaryList) {
    summaryList.innerHTML = data.summary.map(bullet => `
      <li>
        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        <span>${bullet}</span>
      </li>
    `).join('');
  }

  if (actionEl) actionEl.textContent = data.actionItem;
  if (reminderText) reminderText.textContent = data.reminder.text;
  if (reminderDue) reminderDue.textContent = `⏰ ${data.reminder.due}`;
  if (replyText) replyText.textContent = `"${data.quickReply}"`;
}

/* 3. Integration Hub Toggle States */
function initIntegrations() {
  const toggles = document.querySelectorAll('.integration-toggle');
  toggles.forEach(toggle => {
    toggle.addEventListener('change', (e) => {
      const name = e.target.dataset.name;
      const statusSpan = document.getElementById(`status-${name.toLowerCase()}`);
      if (e.target.checked) {
        if (statusSpan) {
          statusSpan.innerHTML = `<span class="status-dot"></span> Connected & Syncing`;
          statusSpan.style.color = 'var(--accent-emerald)';
        }
        showToast(`${name} connected successfully! Live sync activated.`);
      } else {
        if (statusSpan) {
          statusSpan.innerHTML = `<span class="status-dot" style="background: var(--text-muted); box-shadow: none;"></span> Paused`;
          statusSpan.style.color = 'var(--text-muted)';
        }
        showToast(`${name} connection paused.`);
      }
    });
  });
}

/* 4. Live Interactive Playground Engine */
const scenarios = {
  client: {
    rawMessage: "From: Client (Mark @ TechCorp)\n'Hey Rishabh, we hit a roadblock with the API payment gateway deployment. Can we postpone the demo to Thursday 2:00 PM EST? Also please confirm if the refund endpoint is tested.'",
    platform: "Gmail",
    summary: "Mark requested postponing the API payment gateway demo to Thursday at 2:00 PM EST due to deployment blockers and asked for refund endpoint test confirmation.",
    reminder: "Payment Gateway Demo with Mark (TechCorp) - Thursday @ 2:00 PM EST",
    urgency: "HIGH PRIORITY",
    urgencyClass: "tag-urgent",
    reply: "Hi Mark, no problem at all! I've rescheduled the demo for Thursday 2:00 PM EST. The refund endpoint is fully tested and green."
  },
  whatsapp_plan: {
    rawMessage: "WhatsApp Group: Weekend Product Hackathon\n'Hey team, let's meet at Hubba Workspace tomorrow at 10 AM. Don't forget to bring your updated API keys and pitch slides.'",
    platform: "WhatsApp",
    summary: "Hackathon team meetup scheduled for tomorrow at 10 AM at Hubba Workspace. Attendees must bring updated API keys and pitch decks.",
    reminder: "Hackathon Meetup @ Hubba Workspace - Tomorrow @ 10:00 AM",
    urgency: "CALENDAR EVENT",
    urgencyClass: "tag-calendar",
    reply: "Got it! See everyone tomorrow at 10 AM at Hubba Workspace with pitch slides ready."
  },
  flight: {
    rawMessage: "From: Outlook Confirmations\n'Flight Booking Confirmed: Flight BA-204 to London Heathrow departing Sun July 30 at 08:45 AM. Terminal 5. Check-in opens 24h prior.'",
    platform: "Outlook",
    summary: "Flight BA-204 confirmed to London Heathrow (LHR) on Sun July 30, 08:45 AM from Terminal 5. Online check-in opens 24h prior.",
    reminder: "Flight BA-204 to London (LHR) - Sun Jul 30 @ 08:45 AM (Check-in Sat 08:45 AM)",
    urgency: "TRAVEL ALERT",
    urgencyClass: "tag-done",
    reply: "Add to Calendar & Set Alarm 3 hours prior to departure."
  },
  crypto_telegram: {
    rawMessage: "Telegram Channel: AI Developers Alpha\n'Reminder: AMA session with DeepMind researchers today at 6:00 PM UTC regarding stateful AI agents. Submit questions in thread.'",
    platform: "Telegram",
    summary: "DeepMind researchers hosting AMA session on stateful AI agents today at 6:00 PM UTC with community Q&A thread.",
    reminder: "DeepMind Stateful AI Agents AMA - Today @ 6:00 PM UTC",
    urgency: "COMMUNITY EVENT",
    urgencyClass: "tag-calendar",
    reply: "Set reminder 15 minutes before AMA starts."
  }
};

function initPlayground() {
  const scenarioBtns = document.querySelectorAll('.scenario-btn');
  scenarioBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      scenarioBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const scKey = btn.dataset.scenario;
      runPlaygroundSimulation(scKey);
    });
  });

  const copyPlaygroundReplyBtn = document.getElementById('playgroundCopyReply');
  if (copyPlaygroundReplyBtn) {
    copyPlaygroundReplyBtn.addEventListener('click', () => {
      const reply = document.getElementById('pgReply').innerText;
      navigator.clipboard.writeText(reply).then(() => {
        showToast('AI Draft reply copied!');
      });
    });
  }
}

function runPlaygroundSimulation(key) {
  const data = scenarios[key];
  if (!data) return;

  const rawEl = document.getElementById('pgRaw');
  const summaryEl = document.getElementById('pgSummary');
  const reminderEl = document.getElementById('pgReminder');
  const urgencyEl = document.getElementById('pgUrgency');
  const replyEl = document.getElementById('pgReply');
  const badgeEl = document.getElementById('pgPlatformBadge');

  if (rawEl) rawEl.textContent = data.rawMessage;
  if (summaryEl) summaryEl.textContent = data.summary;
  if (reminderEl) reminderEl.textContent = data.reminder;
  if (replyEl) replyEl.textContent = data.reply;
  if (badgeEl) badgeEl.textContent = data.platform;

  if (urgencyEl) {
    urgencyEl.textContent = data.urgency;
    urgencyEl.className = `tag-pill ${data.urgencyClass}`;
  }
}

/* 5. Pricing Plan Toggle (Monthly / Annual) */
function initPricing() {
  const billingToggle = document.getElementById('billingToggle');
  if (!billingToggle) return;

  const proPrice = document.getElementById('proPrice');
  const teamPrice = document.getElementById('teamPrice');
  const billingPeriodSpans = document.querySelectorAll('.billing-period');

  billingToggle.addEventListener('change', (e) => {
    const isAnnual = e.target.checked;
    if (isAnnual) {
      if (proPrice) proPrice.textContent = '$19';
      if (teamPrice) teamPrice.textContent = '$49';
      billingPeriodSpans.forEach(span => span.textContent = '/month (billed annually)');
      showToast('20% Annual Discount applied!');
    } else {
      if (proPrice) proPrice.textContent = '$24';
      if (teamPrice) teamPrice.textContent = '$59';
      billingPeriodSpans.forEach(span => span.textContent = '/month');
    }
  });
}

/* 6. Newsletter Subscription */
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletterEmail');
    if (input && input.value) {
      showToast(`Subscribed ${input.value} to updates!`);
      input.value = '';
    }
  });
}

/* 7. Smooth Nav Scroll */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* Toast Notification Helper */
function showToast(message) {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="20" height="20" fill="none" stroke="var(--accent-cyan)" stroke-width="2.5" viewBox="0 0 24 24">
      <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
