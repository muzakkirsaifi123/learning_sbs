/* ═══════════════════════════════════════════════════════════════════════════
   Recently Visited Pages — Enhanced with better UX
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  var MAX = 8;
  var KEY = "muz_recent_pages";

  // Icon mapping based on content type
  function getIcon(url, title) {
    var lowerUrl = url.toLowerCase();
    var lowerTitle = title.toLowerCase();
    
    if (lowerUrl.includes('kubernetes') || lowerTitle.includes('k8s')) return '☸️';
    if (lowerUrl.includes('kafka')) return '📨';
    if (lowerUrl.includes('python')) return '🐍';
    if (lowerUrl.includes('helm')) return '⎈';
    if (lowerUrl.includes('istio') || lowerUrl.includes('network')) return '🔷';
    if (lowerUrl.includes('operator')) return '⚙️';
    if (lowerUrl.includes('exercise')) return '📝';
    if (lowerUrl.includes('radar')) return '📡';
    if (lowerUrl.includes('keycloak')) return '🔐';
    if (lowerUrl.includes('notion/')) return '📝';
    if (lowerUrl.includes('self/')) return '✍️';
    return '📄';
  }

  // Format relative time
  function timeAgo(timestamp) {
    var seconds = Math.floor((Date.now() - timestamp) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
    if (seconds < 86400) return Math.floor(seconds / 3600) + 'h ago';
    if (seconds < 604800) return Math.floor(seconds / 86400) + 'd ago';
    return new Date(timestamp).toLocaleDateString();
  }

  function track() {
    var url = window.location.pathname;
    var title = document.title.replace(/ - MuzOps Learning Zone$/, "").replace(/ - .*$/, "").trim();
    
    // Don't track home page or tags page
    if (url === '/' || url.endsWith('/index.html') || url.includes('/tags')) {
      var pages = JSON.parse(localStorage.getItem(KEY) || "[]");
      return;
    }
    
    var pages = JSON.parse(localStorage.getItem(KEY) || "[]");
    pages = pages.filter(function (p) { return p.url !== url; });
    pages.unshift({ 
      url: url, 
      title: title || 'Untitled', 
      time: Date.now() 
    });
    pages = pages.slice(0, MAX);
    localStorage.setItem(KEY, JSON.stringify(pages));
  }

  function render() {
    var container = document.getElementById("recent-pages");
    if (!container) return;

    var current = window.location.pathname;
    var pages = JSON.parse(localStorage.getItem(KEY) || "[]");
    var others = pages.filter(function (p) { return p.url !== current; });

    if (others.length === 0) {
      container.innerHTML = '<div class="recent-empty">' +
        '<span style="font-size: 2rem; opacity: 0.5;">📚</span>' +
        '<p><em>Your reading history will appear here as you explore.</em></p>' +
        '</div>';
      container.className = '';
      return;
    }

    var items = others.map(function (p) {
      var icon = getIcon(p.url, p.title);
      var time = timeAgo(p.time);
      
      return '<div class="recent-card">' +
        '<a href="' + p.url + '">' +
        '<span class="recent-icon">' + icon + '</span>' +
        '<div class="recent-content">' +
        '<span class="recent-title">' + p.title + '</span>' +
        '<span class="recent-time">' + time + '</span>' +
        '</div>' +
        '</a></div>';
    }).join("");

    container.innerHTML = items;
    container.className = 'recent-grid';
  }

  function init() {
    track();
    render();
  }

  /* Normal first load */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  /* Material instant navigation — fires on every SPA page switch */
  document.addEventListener("DOMContentLoaded", function () {
    if (typeof document$ !== "undefined") {
      document$.subscribe(function () { 
        setTimeout(init, 100); // Small delay for DOM update
      });
    }
  });
})();
