// The 500 Trap — vanilla JS

document.addEventListener('DOMContentLoaded', function () {

  // 1. Mobile nav toggle
  var navToggle = document.getElementById('nav-toggle');
  var sidebar = document.getElementById('sidebar-cell');
  if (navToggle && sidebar) {
    navToggle.addEventListener('click', function () {
      sidebar.classList.toggle('open');
    });
  }

  // 2. Timeline row click -> highlight yellow (toggle)
  var timelineRows = document.querySelectorAll('.timeline-table tbody tr');
  timelineRows.forEach(function (row) {
    row.addEventListener('click', function () {
      var wasHighlighted = row.classList.contains('highlight');
      timelineRows.forEach(function (r) { r.classList.remove('highlight'); });
      if (!wasHighlighted) {
        row.classList.add('highlight');
      }
    });
  });

  // 3. Expandable cards "Show more"
  var toggles = document.querySelectorAll('[data-toggle]');
  toggles.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var targetId = btn.getAttribute('data-toggle');
      var el = document.getElementById(targetId);
      if (el) {
        el.classList.toggle('show');
        btn.textContent = el.classList.contains('show') ? 'Show less ↑' : 'Show more →';
      }
    });
  });

  // 4. Checklist counter + progress bar
  var checkboxes = document.querySelectorAll('.checklist input[type="checkbox"]');
  var counterLabel = document.getElementById('check-counter');
  var progressBar = document.getElementById('progress-bar');
  var progressLabel = document.getElementById('progress-label');
  var total = checkboxes.length;

  function updateChecklist() {
    var done = 0;
    checkboxes.forEach(function (cb) {
      if (cb.checked) done++;
    });
    if (counterLabel) {
      counterLabel.textContent = done + ' of ' + total + ' done';
    }
    if (progressBar) {
      progressBar.style.width = (total ? (done / total * 100) : 0) + '%';
    }
    if (progressLabel) {
      progressLabel.textContent = (total ? Math.round(done / total * 100) : 0) + '%';
    }
  }

  checkboxes.forEach(function (cb) {
    cb.addEventListener('change', updateChecklist);
  });
  updateChecklist();

  // 5. Copy summary button
  var copyBtn = document.getElementById('copy-summary-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var summary = [
        'THE 500 TRAP — Report Summary',
        '',
        'A suspicious Android APK promised Rs. 500 in 24 hours.',
        'It asked for WhatsApp Linked Devices access and call/SMS forwarding.',
        'No payment was ever observed. Operator identity unknown.',
        '',
        'Red flags: unrealistic reward, sideloaded APK, WhatsApp linking,',
        'forwarding request, unclear developer, no payment trail.',
        '',
        'Educational awareness only. Verify before you trust.'
      ].join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary).then(function () {
          showCopied(copyBtn);
        }).catch(function () {
          fallbackCopy(summary, copyBtn);
        });
      } else {
        fallbackCopy(summary, copyBtn);
      }
    });
  }

  function fallbackCopy(text, btn) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    showCopied(btn);
  }

  function showCopied(btn) {
    var original = btn.textContent;
    btn.textContent = '\u2713 Copied!';
    setTimeout(function () { btn.textContent = original; }, 2000);
  }

  // 6. Back to top button
  var backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 7. Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (href && href.length > 1) {
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Evidence ideas toggle
  var evToggle = document.getElementById('evidence-toggle');
  var evBox = document.getElementById('evidence-box');
  if (evToggle && evBox) {
    evToggle.addEventListener('click', function (e) {
      e.preventDefault();
      evBox.classList.toggle('show');
      evToggle.textContent = evBox.classList.contains('show') ? 'Hide evidence ideas ↑' : 'See what evidence would look like →';
    });
  }

  // Guestbook placeholder
  var gb = document.getElementById('guestbook-btn');
  if (gb) {
    gb.addEventListener('click', function (e) {
      e.preventDefault();
      alert('Guestbook coming soon!');
    });
  }

});
