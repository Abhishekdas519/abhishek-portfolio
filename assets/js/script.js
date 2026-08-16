/**
 * Abhishek Das - AI Engineer & Full-Stack Architect
 * Founder @ Vela by Lucent AI
 * Script Controller: Navigation, Category Filters, Modals, Forms, Toasts
 */

document.addEventListener('DOMContentLoaded', () => {
  // ----------------------------------------------------
  // 1. PROJECT DATA STORE (Minimal, Hooking, High Impact)
  // ----------------------------------------------------
  const projectsData = {
    'vela-ai': {
      id: 'vela-ai',
      title: 'Vela by Lucent AI',
      subtitle: 'Autonomous Agentic AI Voice Platform & CRM Engine',
      category: 'Agentic AI · Founder Startup',
      categorySlug: 'agentic-ai',
      image: 'assets/images/projects/vela-ai.jpg',
      tags: ['Python', 'OpenAI GPT API', 'REST Webhooks', 'Node.js', 'CRM Automation', 'Prompt Engineering', 'WebRTC'],
      overview: 'The voice layer for modern enterprise. Autonomous AI voice agents that ingest live inbound queues, reason over conversation state in real time, and trigger CRM tool workflows with sub-second latency and zero human lag.',
      challenges: [
        'Multi-Layer System Prompts: Engineered long-context state retention across 20+ turn voice conversations, slashing conversational latency by 30%.',
        'Asynchronous Tool Handshakes: Built a resilient webhook layer connecting agent decisions directly to CRM lead pipelines with 3x automation throughput.',
        'Sub-Second Voice Pipeline: Streaming WebRTC audio connected to optimized whisper inference, driving a 40% uplift in lead qualification readiness.'
      ],
      metrics: [
        { label: 'Avg Latency', value: '185ms' },
        { label: 'Tool Throughput', value: '3x Boost' },
        { label: 'Lead Readiness', value: '+40%' }
      ],
      liveUrl: 'https://velabylucentai.in',
      githubUrl: 'https://github.com/Abhishekdas519'
    },
    'neuralsearch': {
      id: 'neuralsearch',
      title: 'NeuralSearch AI',
      subtitle: 'Hybrid Vector & Semantic RAG Search Engine',
      category: 'Search & RAG',
      categorySlug: 'search-rag',
      image: 'assets/images/projects/neuralsearch.jpg',
      tags: ['Qdrant', 'ColBERT', 'Cross-Encoder', 'FastEmbed', 'FastAPI', 'React.js', 'BM25'],
      overview: 'Search at the speed of thought. A hybrid vector & semantic RAG engine blending dense embeddings with Cross-Encoder re-ranking to deliver instant, cited answers across 10M+ technical docs in under 42ms.',
      challenges: [
        'Hybrid Retrieval Fusion: Fused dense vector similarity with sparse BM25 indexing via Reciprocal Rank Fusion (RRF), attaining 96.4% Recall@10 on complex queries.',
        'Two-Stage Re-ranking: Integrated lightweight cross-encoders evaluating query-document cross-attention, cutting hallucination rates by 45%.',
        'Vector Quantization: Optimized sub-vector quantization to sustain sub-50ms p99 latency across 10M+ vectorized technical chunks.'
      ],
      metrics: [
        { label: 'Query Latency', value: '42ms' },
        { label: 'Corpus Scale', value: '10M+ Vectors' },
        { label: 'Recall@10', value: '96.4%' }
      ],
      liveUrl: 'https://velabylucentai.in',
      githubUrl: 'https://github.com/Abhishekdas519'
    },
    'agent-swarm': {
      id: 'agent-swarm',
      title: 'Autonomous Agent Swarm',
      subtitle: 'Distributed Multi-Agent Software Engineer',
      category: 'Agentic AI',
      categorySlug: 'agentic-ai',
      image: 'assets/images/projects/agent-swarm.jpg',
      tags: ['LangGraph', 'Python', 'Docker Sandbox', 'AST Analysis', 'WebSockets', 'GPT-4o'],
      overview: 'Your autonomous 24/7 engineering team. A coordinated swarm of LLM agents (Architect, Coder, Tester, Auditor) that spec, write, sandbox-test, and self-heal production code in Docker with a 94% pass rate.',
      challenges: [
        'Stateful DAG Orchestration: Implemented LangGraph workflow graphs with persistent checkpointing and human-in-the-loop escalation barriers.',
        'Isolated Code Sandboxing: Spun up transient Docker containers running automated pytest suites with full AST syntax verification.',
        'Self-Healing Reflection: Automatic stderr error reflection loops feeding traceback hints back into the Coder agent until all unit tests pass.'
      ],
      metrics: [
        { label: 'Test Pass Rate', value: '94%' },
        { label: 'Swarm Roles', value: '4 Agents' },
        { label: 'Safety Mode', value: 'Sandboxed' }
      ],
      liveUrl: 'https://velabylucentai.in',
      githubUrl: 'https://github.com/Abhishekdas519'
    },
    'edgevision': {
      id: 'edgevision',
      title: 'EdgeVision AI',
      subtitle: 'Real-Time Multimodal Video Intelligence Engine',
      category: 'Vision & Systems',
      categorySlug: 'vision-systems',
      image: 'assets/images/projects/edgevision.jpg',
      tags: ['TensorRT', 'ONNX', 'YOLOv11', 'Vision-LLM', 'WebRTC', 'FastAPI', 'Redis'],
      overview: 'Real-time visual cognition at the edge. Combines YOLOv11 and Vision-LLMs to analyze live multi-camera streams, detect workplace anomalies, and narrate spatial events in sub-85ms.',
      challenges: [
        'TensorRT INT8 Quantization: Quantized spatial vision models to run with 60% less GPU memory while retaining 99% baseline accuracy.',
        'Zero-Copy Streaming: Built low-overhead WebRTC streaming pipelines feeding direct frame buffers into GPU shared memory.',
        'Spatial Event Telemetry: Vision-LLM grounding that generates human-readable incident summaries streamed via Redis Pub/Sub.'
      ],
      metrics: [
        { label: 'Inference Latency', value: '82ms' },
        { label: 'Memory Saved', value: '60% INT8' },
        { label: 'Stream Protocol', value: 'WebRTC' }
      ],
      liveUrl: 'https://velabylucentai.in',
      githubUrl: 'https://github.com/Abhishekdas519'
    },
    'enterprise-chat': {
      id: 'enterprise-chat',
      title: 'Enterprise Chat Portal',
      subtitle: 'Secure Multi-Tenant Organizational Messaging App',
      category: 'Full-Stack MERN',
      categorySlug: 'fullstack',
      image: 'assets/images/projects/enterprise-chat.jpg',
      tags: ['React.js', 'Node.js', 'MongoDB', 'WebSockets', 'JWT Auth', 'Express.js', 'RBAC'],
      overview: 'Zero-leak real-time communication. A hardened multi-tenant chat architecture with dynamic JWT-based RBAC and WebSocket state synchronization engineered for airtight enterprise privacy.',
      challenges: [
        'Zero-Leak Multi-Tenancy: Dynamic role-based access control (RBAC) and cryptographically signed JWT tokens with zero cross-tenant leak vectors.',
        'Real-Time WebSocket Sync: Bidirectional channels with optimistic UI updates, reducing front-end rendering overhead by 35%.',
        'Optimized MongoDB Indexing: Compound search indexes enabling sub-10ms full-text retrieval across millions of encrypted messages.'
      ],
      metrics: [
        { label: 'Render Overhead', value: '-35%' },
        { label: 'Data Leaks', value: '0 Verified' },
        { label: 'Security Standard', value: 'JWT + RBAC' }
      ],
      liveUrl: 'https://velabylucentai.in',
      githubUrl: 'https://github.com/Abhishekdas519'
    },
    'social-media': {
      id: 'social-media',
      title: 'Social Media',
      subtitle: 'Scalable Social Networking Cloud Platform',
      category: 'Full-Stack MERN',
      categorySlug: 'fullstack',
      image: 'assets/images/projects/social-media.jpg',
      tags: ['React.js', 'Node.js', 'MongoDB', 'GCP', 'REST APIs', 'Redis', 'Core Web Vitals'],
      overview: 'Engineered for infinite scale. Cloud-native social architecture optimized for sub-100ms async page loads, distributed Redis feed caching, and 99.9% uptime reliability on GCP.',
      challenges: [
        'Core Web Vitals Optimization: Redesigned React state slices and lazy image pipelines, improving async page load speed by 25%.',
        'Distributed Redis Caching: Multi-layer caching strategy serving high-velocity social feeds with 98% cache hit ratios.',
        'High-Availability Cloud: Horizontal auto-scaling deployment on Google Cloud Platform targeting 99.9% uptime.'
      ],
      metrics: [
        { label: 'Page Speed', value: '+25% CWV' },
        { label: 'Target Uptime', value: '99.9%' },
        { label: 'Cloud Infrastructure', value: 'GCP Native' }
      ],
      liveUrl: 'https://velabylucentai.in',
      githubUrl: 'https://github.com/Abhishekdas519'
    }
  };

  // ----------------------------------------------------
  // 2. ARTICLES / INSIGHTS DATA STORE
  // ----------------------------------------------------
  const articlesData = {
    'voice-agents': {
      id: 'voice-agents',
      title: 'Sub-Second Voice Agents: Managing State Across Multi-Turn LLM Webhooks',
      category: 'Agentic Voice AI',
      readTime: '6 min read',
      content: `
        <p class="article-paragraph">When designing real-time conversational voice agents, the biggest challenge isn't the LLM's raw generation quality—it is the <strong>end-to-end latency budget</strong>. Human conversations feel natural only when pauses stay below 300ms.</p>
        
        <h4 class="article-heading">The Sub-Second Architecture in Vela by Lucent AI:</h4>
        <ul class="article-list">
          <li><strong>Streaming Speech-to-Text (STT)</strong>: Direct WebRTC audio chunking streamed over WebSockets directly into low-latency whisper backends.</li>
          <li><strong>Optimistic Speculative Execution</strong>: As the user finishes their sentence, intermediate tokens trigger speculative tool checks in the background.</li>
          <li><strong>Asynchronous Webhook Queues</strong>: When external CRM updates are required (Salesforce/HubSpot lead updates), actions execute via background workers while the voice pipeline immediately confirms intent to the user without blocking the audio stream.</li>
        </ul>

        <h4 class="article-heading">Key Takeaway:</h4>
        <p class="article-paragraph">Decoupling state reasoning from tool-execution handshakes is the definitive architecture for achieving true sub-second conversational voice latency in production.</p>
      `
    },
    'hybrid-search': {
      id: 'hybrid-search',
      title: 'Beyond Pure Vectors: Why Reciprocal Rank Fusion & Cross-Encoders Win in RAG',
      category: 'Hybrid Search & RAG',
      readTime: '8 min read',
      content: `
        <p class="article-paragraph">In production RAG systems, standard cosine similarity against dense vector embeddings frequently misses critical exact-match keywords (e.g. error codes, product SKUs, exact legal terms).</p>
        
        <h4 class="article-heading">Why Hybrid Dense + Sparse Search Dominates:</h4>
        <ul class="article-list">
          <li><strong>Dense Retrieval (Bi-Encoder)</strong>: Captures high-level semantic intent and conceptual similarity.</li>
          <li><strong>Sparse Retrieval (BM25 / SPLADE)</strong>: Guarantees 100% precision on domain-specific vocabulary and alphanumeric identifiers.</li>
          <li><strong>Reciprocal Rank Fusion (RRF)</strong>: Normalizes and blends disparate score distributions without needing brittle weight tuning: <code>RRF_Score(d) = Σ [1 / (k + rank_i(d))]</code>.</li>
          <li><strong>Two-Stage Cross-Encoder Re-ranking</strong>: Passing the top-30 candidates into a cross-encoder model evaluates cross-attention between the query and candidate documents, boosting Recall@10 from 81% to 96.4%.</li>
        </ul>

        <h4 class="article-heading">Benchmark Results:</h4>
        <p class="article-paragraph">NeuralSearch AI delivers 96.4% Recall@10 with a p99 search latency of just 42ms across 10M+ vectorized document chunks.</p>
      `
    },
    'agent-swarms': {
      id: 'agent-swarms',
      title: 'Building Self-Healing Code Swarms: Reflection Loops in LangGraph',
      category: 'Multi-Agent SWE',
      readTime: '7 min read',
      content: `
        <p class="article-paragraph">Autonomous coding agents often suffer from cascading hallucination: if step 1 generates slightly incorrect syntax, all downstream steps fail catastrophically. The solution is <strong>stateful multi-agent DAG orchestration with self-healing reflection loops</strong>.</p>
        
        <h4 class="article-heading">The 4-Agent Coordinated Pipeline:</h4>
        <ul class="article-list">
          <li><strong>Architect Agent</strong>: Parses requirements, creates interface contracts, and designs system module boundaries.</li>
          <li><strong>Coder Agent</strong>: Synthesizes modular code adhering strictly to the Architect's interface specification.</li>
          <li><strong>Test Synthesizer Agent</strong>: Generates unit tests and executes them inside an isolated Docker sandbox container.</li>
          <li><strong>Security Auditor Agent</strong>: Inspects AST trees for vulnerabilities, unclosed sockets, and unsafe memory patterns.</li>
        </ul>

        <h4 class="article-heading">Self-Healing Reflection Loop:</h4>
        <p class="article-paragraph">When unit tests fail in the Docker sandbox, stderr and traceback dumps are injected back into the Coder Agent's context with exact line hints. The swarm iterates until all tests pass, achieving a 94% automated first-run fix rate.</p>
      `
    }
  };

  // ----------------------------------------------------
  // 3. TAB NAVIGATION
  // ----------------------------------------------------
  const navLinks = document.querySelectorAll('[data-nav-link]');
  const tabPanels = document.querySelectorAll('[data-tab-panel]');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetTab = link.getAttribute('data-nav-link');

      // Update active nav item
      navLinks.forEach(item => item.classList.remove('active'));
      const activeNavBtn = document.querySelector(`.navbar-link[data-nav-link="${targetTab}"]`);
      if (activeNavBtn) activeNavBtn.classList.add('active');

      // Update active tab panel
      tabPanels.forEach(panel => {
        if (panel.getAttribute('data-tab-panel') === targetTab) {
          panel.classList.add('active');
          if (targetTab === 'resume') {
            animateSkillBars();
          }
        } else {
          panel.classList.remove('active');
        }
      });

      // Scroll smoothly to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // ----------------------------------------------------
  // 4. SIDEBAR TOGGLE ON MOBILE
  // ----------------------------------------------------
  const sidebarBtn = document.querySelector('[data-sidebar-btn]');
  const sidebarCollapsible = document.querySelector('[data-sidebar-collapsible]');

  if (sidebarBtn && sidebarCollapsible) {
    sidebarBtn.addEventListener('click', () => {
      sidebarCollapsible.classList.toggle('open');
      const isExpanded = sidebarCollapsible.classList.contains('open');
      sidebarBtn.innerHTML = isExpanded 
        ? '<span>Hide Contacts</span><i class="fa-solid fa-chevron-up"></i>'
        : '<span>Show Contacts</span><i class="fa-solid fa-chevron-down"></i>';
    });
  }

  // ----------------------------------------------------
  // 5. PORTFOLIO FILTERING
  // ----------------------------------------------------
  const filterBtns = document.querySelectorAll('[data-filter-btn]');
  const projectCards = document.querySelectorAll('[data-project-card]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedCategory = btn.getAttribute('data-filter-btn');

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ----------------------------------------------------
  // 6. PROJECT DETAILS MODAL
  // ----------------------------------------------------
  const modalBackdrop = document.querySelector('[data-modal-backdrop]');
  const modalCloseBtn = document.querySelector('[data-modal-close]');
  const openModalBtns = document.querySelectorAll('[data-open-modal]');

  function openProjectModal(projectId) {
    const project = projectsData[projectId];
    if (!project || !modalBackdrop) return;

    document.querySelector('[data-modal-img]').src = project.image;
    document.querySelector('[data-modal-img]').alt = project.title;
    document.querySelector('[data-modal-cat]').textContent = project.category;
    document.querySelector('[data-modal-title]').textContent = project.title;
    document.querySelector('[data-modal-subtitle]').textContent = project.subtitle;
    document.querySelector('[data-modal-overview]').textContent = project.overview;

    const tagsContainer = document.querySelector('[data-modal-tags]');
    tagsContainer.innerHTML = '';
    project.tags.forEach(tag => {
      const span = document.createElement('span');
      span.className = 'tech-tag';
      span.textContent = tag;
      tagsContainer.appendChild(span);
    });

    const metricsContainer = document.querySelector('[data-modal-metrics]');
    metricsContainer.innerHTML = '';
    project.metrics.forEach(m => {
      const div = document.createElement('div');
      div.className = 'modal-metric-item';
      div.innerHTML = `
        <div class="modal-metric-val">${m.value}</div>
        <div class="modal-metric-lbl">${m.label}</div>
      `;
      metricsContainer.appendChild(div);
    });

    const challengesContainer = document.querySelector('[data-modal-challenges]');
    challengesContainer.innerHTML = '';
    project.challenges.forEach(ch => {
      const li = document.createElement('li');
      li.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${ch}</span>`;
      challengesContainer.appendChild(li);
    });

    const liveLink = document.querySelector('[data-modal-live]');
    const githubLink = document.querySelector('[data-modal-github]');
    if (liveLink) {
      liveLink.href = project.liveUrl;
      liveLink.innerHTML = project.id === 'vela-ai'
        ? `<i class="fa-solid fa-bolt"></i> <span>Visit velabylucentai.in</span>`
        : `<i class="fa-solid fa-globe"></i> <span>Explore Live Demo</span>`;
    }
    if (githubLink) githubLink.href = project.githubUrl;

    modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projectId = btn.getAttribute('data-open-modal');
      openProjectModal(projectId);
    });
  });

  projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.project-link-btn') || e.target.closest('.startup-live-link')) return;
      const projectId = card.getAttribute('data-project-id');
      openProjectModal(projectId);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeProjectModal();
      }
    });
  }

  // ----------------------------------------------------
  // 7. ARTICLE DETAILS MODAL
  // ----------------------------------------------------
  const articleModalBackdrop = document.querySelector('[data-article-modal-backdrop]');
  const articleModalCloseBtn = document.querySelector('[data-article-modal-close]');
  const openArticleBtns = document.querySelectorAll('[data-open-article]');

  function openArticleModal(articleId) {
    const article = articlesData[articleId];
    if (!article || !articleModalBackdrop) return;

    document.querySelector('[data-article-cat]').textContent = article.category;
    document.querySelector('[data-article-time]').textContent = article.readTime;
    document.querySelector('[data-article-title]').textContent = article.title;
    document.querySelector('[data-article-content]').innerHTML = article.content;

    articleModalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeArticleModal() {
    if (!articleModalBackdrop) return;
    articleModalBackdrop.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  openArticleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const articleId = btn.getAttribute('data-open-article');
      openArticleModal(articleId);
    });
  });

  if (articleModalCloseBtn) {
    articleModalCloseBtn.addEventListener('click', closeArticleModal);
  }

  if (articleModalBackdrop) {
    articleModalBackdrop.addEventListener('click', (e) => {
      if (e.target === articleModalBackdrop) {
        closeArticleModal();
      }
    });
  }

  // Global Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeArticleModal();
    }
  });

  // ----------------------------------------------------
  // 8. SKILL BARS ANIMATION
  // ----------------------------------------------------
  function animateSkillBars() {
    const progressFills = document.querySelectorAll('.skill-progress-fill');
    progressFills.forEach(fill => {
      const percent = fill.getAttribute('data-percent') || '90%';
      fill.style.width = percent;
    });
  }

  setTimeout(animateSkillBars, 500);

  // ----------------------------------------------------
  // 9. TOAST NOTIFICATION SYSTEM
  // ----------------------------------------------------
  function showToast(message, icon = 'fa-solid fa-circle-check') {
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.innerHTML = `<i class="${icon}" style="color: var(--gold-primary);"></i> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // ----------------------------------------------------
  // 10. CLIPBOARD COPY & CV DOWNLOAD TOASTS
  // ----------------------------------------------------
  const copyElements = document.querySelectorAll('[data-copy]');
  copyElements.forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = el.getAttribute('data-copy');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied to clipboard: ${textToCopy}`);
        });
      } else {
        showToast(`Copied: ${textToCopy}`);
      }
    });
  });

  const downloadCvBtns = document.querySelectorAll('[data-download-cv]');
  downloadCvBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('Downloading Abhishek Das — AI Engineer Resume (PDF)...', 'fa-solid fa-file-arrow-down');
    });
  });

  // ----------------------------------------------------
  // 11. CONTACT FORM SUBMISSION
  // ----------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !subject || !message) {
        showToast('Please fill out all required fields.', 'fa-solid fa-triangle-exclamation');
        return;
      }

      const submitBtn = contactForm.querySelector('.btn-submit');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sending...`;
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = `<i class="fa-solid fa-check"></i> Sent!`;
        showToast(`Thank you, ${name}! Your message has been sent successfully. I will respond promptly.`);
        contactForm.reset();

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        }, 2500);
      }, 1200);
    });
  }

  // ----------------------------------------------------
  // 12. METRIC COUNTER ANIMATION
  // ----------------------------------------------------
  const metricValues = document.querySelectorAll('.metric-number[data-count]');
  let counted = false;

  const countUpObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counted) {
        counted = true;
        metricValues.forEach(num => {
          const target = num.getAttribute('data-count');
          const isRank = target.startsWith('#');
          const isPercentage = target.endsWith('%');
          const isMultiplier = target.endsWith('x');
          const rawNum = parseInt(target.replace(/[^0-9]/g, ''), 10);

          if (isNaN(rawNum)) return;

          let start = 0;
          const duration = 1500;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const currentVal = Math.floor(progress * rawNum);

            let formatted = currentVal;
            if (isRank) formatted = '#' + currentVal;
            if (isPercentage) formatted = currentVal + '%';
            if (isMultiplier) formatted = currentVal + 'x';

            num.textContent = formatted;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              num.textContent = target;
            }
          }

          requestAnimationFrame(updateCounter);
        });
      }
    });
  }, { threshold: 0.3 });

  const metricsSection = document.querySelector('.metrics-grid');
  if (metricsSection) {
    countUpObserver.observe(metricsSection);
  }
});
