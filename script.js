/* ============================================
   ConfiCall Legal Center - Scripts
   ============================================ */

// Search functionality
function initSearch(containerId = 'main-content') {
  const searchInput = document.querySelector('.search-box input');
  if (!searchInput) return;

  searchInput.addEventListener('input', function () {
    const query = this.value.toLowerCase().trim();
    if (query.length < 2) {
      document.querySelector('.search-results').classList.remove('active');
      return;
    }

    const content = document.getElementById(containerId);
    if (!content) return;

    const text = content.innerText;
    const lines = text.split('\n');
    const results = [];

    lines.forEach((line, index) => {
      if (line.toLowerCase().includes(query) && line.trim().length > 10) {
        results.push(line.trim());
      }
    });

    displaySearchResults(results, query);
  });
}

function displaySearchResults(results, query) {
  const resultsContainer = document.querySelector('.search-results');
  if (!resultsContainer) return;

  if (results.length === 0) {
    resultsContainer.innerHTML = '<p style="color: #888; padding: 16px;">No results found for "' + query + '"</p>';
    resultsContainer.classList.add('active');
    return;
  }

  let html = '<p style="color: #888; font-size: 14px; margin-bottom: 16px;">Found ' + results.length + ' result(s)</p>';

  results.slice(0, 10).forEach((result) => {
    const highlighted = result.replace(
      new RegExp(query, 'gi'),
      '<strong style="color: #2ecc71;">$&</strong>'
    );
    html += '<div class="search-result-item">' + highlighted + '</div>';
  });

  resultsContainer.innerHTML = html;
  resultsContainer.classList.add('active');
}

// Table of Contents functionality
function initTableOfContents() {
  const tocToggle = document.querySelector('.toc-toggle');
  const tocSidebar = document.querySelector('.toc-sidebar');

  if (tocToggle && tocSidebar) {
    tocToggle.addEventListener('click', function () {
      tocSidebar.classList.toggle('hidden');
    });
  }

  // Smooth scroll and highlight active
  const tocLinks = document.querySelectorAll('.toc-list a');
  tocLinks.forEach((link) => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const target = this.getAttribute('href');
      const element = document.querySelector(target);

      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        updateActiveTOC(target);
      }
    });
  });

  // Update active TOC on scroll
  window.addEventListener('scroll', updateActiveTOCOnScroll);
}

function updateActiveTOC(id) {
  const tocLinks = document.querySelectorAll('.toc-list a');
  tocLinks.forEach((link) => {
    link.classList.remove('active');
  });
  const activeLink = document.querySelector('.toc-list a[href="' + id + '"]');
  if (activeLink) {
    activeLink.classList.add('active');
  }
}

function updateActiveTOCOnScroll() {
  const sections = document.querySelectorAll('h2[id], h3[id]');
  let currentSection = null;

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 150) {
      currentSection = section;
    }
  });

  if (currentSection) {
    updateActiveTOC('#' + currentSection.id);
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
  initSearch();
  initTableOfContents();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// Highlight search terms in URL
function getSearchParam() {
  const params = new URLSearchParams(window.location.search);
  return params.get('search');
}

function highlightTerm(term) {
  if (!term) return;
  const content = document.getElementById('main-content');
  if (!content) return;

  const regex = new RegExp(term, 'gi');
  const walker = document.createTreeWalker(
    content,
    NodeFilter.SHOW_TEXT,
    null,
    false
  );

  const nodesToReplace = [];
  let node;
  while ((node = walker.nextNode())) {
    if (regex.test(node.textContent)) {
      nodesToReplace.push(node);
    }
  }

  nodesToReplace.forEach((node) => {
    const span = document.createElement('span');
    span.innerHTML = node.textContent.replace(
      new RegExp(term, 'gi'),
      '<mark style="background-color: #fff3cd;">$&</mark>'
    );
    node.parentNode.replaceChild(span, node);
  });
}

// Search highlighting on page load
const searchTerm = getSearchParam();
if (searchTerm) {
  document.addEventListener('DOMContentLoaded', function () {
    highlightTerm(searchTerm);
  });
}
