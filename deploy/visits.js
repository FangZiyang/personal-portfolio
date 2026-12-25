// Served only on the self-hosted site. No identifiers, page URLs or storage.
(() => {
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl ||
      navigator.webdriver || /bot|crawler|spider|preview/i.test(navigator.userAgent)) return;

  const record = event => {
    fetch('/_count/' + event, {
      method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
    }).catch(() => {});
  };
  const source = () => {
    if (!document.referrer) return 'direct';
    const host = new URL(document.referrer).hostname;
    if (host === location.hostname) return 'direct';
    if (/(^|\.)linkedin\.com$|^lnkd\.in$/.test(host)) return 'linkedin';
    if (/(^|\.)github\.(com|io)$/.test(host)) return 'github';
    if (/(^|\.)(google|bing|duckduckgo)\./.test(host)) return 'search';
    return 'other';
  };

  function start() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', start);
    record('page-' + source());
    document.addEventListener('click', e => {
      const link = e.target.closest('a');
      if (!link) return;
      if (link.hostname === 'www.linkedin.com') record('click-linkedin');
      if (link.hostname === 'github.com') record('click-github');
    });
    if (!('IntersectionObserver' in window)) return;
    const timers = new Map();
    const stop = heading => {
      clearTimeout(timers.get(heading));
      timers.delete(heading);
    };
    const observer = new IntersectionObserver(entries => {
      for (const { target, intersectionRatio } of entries) {
        stop(target);
        if (intersectionRatio < 0.5 || document.hidden) continue;
        timers.set(target, setTimeout(() => {
          observer.unobserve(target);
          timers.delete(target);
          if (!document.hidden && unread.delete(target)) record('read-' + target.closest('article').id);
        }, 1000));
      }
    }, {threshold: 0.5});
    const unread = new Set(document.querySelectorAll('main article[id] h3'));
    const update = () => {
      observer.disconnect();
      for (const heading of timers.keys()) stop(heading);
      if (!document.hidden) unread.forEach(heading => observer.observe(heading));
    };
    document.addEventListener('visibilitychange', update);
    update();
  }
  window.addEventListener('load', () => {
    document.addEventListener('visibilitychange', start);
    start();
  }, {once: true});
})();
