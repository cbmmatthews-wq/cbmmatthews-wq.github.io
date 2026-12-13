// =============================================================================
// nav.js — TEMPORARY exam-prep menu. Top navigation + back-to-top button,
//          rendered on every page automatically.
// To add a unit: add to the Class Units dropdown.
// To add a Core / Project Context / Creativity / Social item: add to the
// relevant column in the Resources mega menu.
// To add a Quick Hit or Example: add to the relevant column in the
// Quick Hits / Examples mega menu. Quick Hits is split into two columns
// for layout balance — put new items in Quick Hits 2 until it fills up.
// =============================================================================

const navConfig = {
  brand: {
    label: '<span style="color:var(--blue);">/</span><span style="color:var(--red);">/</span>cbmatthe',
    href: 'index.html'
  },
  // TEMPORARY EXAM-PREP MENU. The full menu (units, resources, quick hits)
  // is in the saved original nav.js. No pages were deleted; they're just
  // not listed here for now.
  // A separator with a `label` shows a short dashed line followed by that
  // label (e.g. "- - - - -  Extras").
  items: [
    { label: 'Home', href: 'index.html' },
    {
      label: 'Media Planning',
      dropdown: [
        { label: 'Media Planning Basics', href: 'media-planning.html' },
        { separator: true, label: 'Extras, if needed?' },
        { label: 'Traditional Media',     href: 'media-planning-traditional.html' },
        { label: 'Digital Media',         href: 'media-planning-digital.html' }
      ]
    },
    {
      label: 'PR',
      dropdown: [
        { label: 'PR Basics',             href: 'pr-basics.html' },
        { separator: true, label: 'Also needed' },
        { label: 'Earning Earned',        href: 'earning-earned.html' },
        { label: 'Share-Worthy',          href: 'share-worthy.html' },
        { separator: true, label: 'Extras' },
        { label: 'Crises & Rumors',       href: 'crisis-and-rumors-examprep.html' },
        { label: 'Cause Marketing',       href: 'cause-marketing-examprep.html' },
        { label: 'Do Celebrities Sell?',  href: 'celebrity-effectiveness-examprep.html' },
        { label: 'Sponsorship & Ambush',  href: 'sponsorship-ambush-examprep.html' },
        { label: 'Earned Media & AI',     href: 'earned-media-ai-examprep.html' }
      ]
    },
    {
      // Placeholder for the next piece of content. Rename the label and swap
      // the disabled item for real links when the page is ready.
      label: 'Coming Soon',
      dropdown: [
        { label: 'Coming soon', href: '#', disabled: true }
      ]
    }
  ]
};

// -------- Build top nav -------------------------------------------------------
(function buildNav() {
  const mount = document.getElementById('topnav');
  if (!mount) return;

  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  const activeStyle = ' style="color:var(--red);border-left-color:var(--red);"';

  const itemsHTML = navConfig.items.map(item => {
    // Mega menu (multi-column dropdown)
    if (item.megaMenu) {
      const colsHTML = item.megaMenu.columns.map(col => {
        const body = col.items.length === 0
          ? '<div class="topnav-megamenu-empty">Coming soon</div>'
          : `<ul class="topnav-megamenu-list">${
              col.items.map(sub => {
                // A horizontal rule between groups of items.
                // Add `dashed: true` to a separator for a dashed rule instead of a solid one.
                if (sub.separator) {
                  const ruleStyle = sub.dashed ? '1px dashed var(--muted)' : '1px solid var(--rule)';
                  return `<li aria-hidden="true" style="border-top:${ruleStyle};margin:7px 0 6px;"></li>`;
                }
                // Muted items render grey and italic (companion readings).
                const mutedStyle = sub.muted ? 'font-style:italic;color:var(--muted);' : '';
                // Not-yet-built items render muted and don't navigate.
                if (sub.disabled) {
                  return `<li><a href="#" class="disabled" onclick="return false;" aria-disabled="true" style="${mutedStyle}opacity:0.6;cursor:default;pointer-events:none;">${sub.label}</a></li>`;
                }
                const isHere = sub.href.toLowerCase() === here;
                const style = isHere
                  ? ` style="${mutedStyle}color:var(--red);"`
                  : (mutedStyle ? ` style="${mutedStyle}"` : '');
                return `<li><a href="${sub.href}"${style}>${sub.label}</a></li>`;
              }).join('')
            }</ul>`;
        return `<div class="topnav-megamenu-col">
          <div class="topnav-megamenu-title">${col.title}</div>
          ${body}
        </div>`;
      }).join('');

      return `<li class="topnav-item">
        <a href="#" class="topnav-link has-dropdown" onclick="return false;">${item.label}</a>
        <div class="topnav-megamenu${item.megaMenu.columns.length > 4 ? ' cols-' + item.megaMenu.columns.length : ''}">${colsHTML}</div>
      </li>`;
    }

    // Simple flat dropdown
    if (item.dropdown) {
      const subItems = item.dropdown.map(sub => {
        // Nested flyout: a non-clickable parent that reveals its own
        // submenu (parts A/B/C) to the side on hover.
        if (sub.submenu) {
          const leaves = sub.submenu.map(leaf => {
            const isHere = leaf.href.toLowerCase() === here ? activeStyle : '';
            return `<li><a href="${leaf.href}"${isHere}>${leaf.label}</a></li>`;
          }).join('');
          // Highlight the parent if one of its children is the current page.
          const childActive = sub.submenu.some(leaf => leaf.href.toLowerCase() === here);
          const parentActive = childActive ? activeStyle : '';
          return `<li class="topnav-subitem">
            <a href="#" class="has-flyout" onclick="return false;"${parentActive}>${sub.label}</a>
            <ul class="topnav-flyout">${leaves}</ul>
          </li>`;
        }

        // Separator: a solid rule, or with `label`, a short dashed line
        // ("- - - - -") followed by a small muted label.
        if (sub.separator) {
          if (sub.label) {
            return `<li aria-hidden="true" style="padding:8px 23px 3px;font-size:12px;font-style:italic;color:var(--muted);white-space:nowrap;cursor:default;"><span style="letter-spacing:1px;font-style:normal;">- - - - -</span>&nbsp;&nbsp;${sub.label}</li>`;
          }
          return `<li aria-hidden="true" style="border-top:1px solid var(--rule);margin:7px 0 6px;"></li>`;
        }
        // Disabled items render greyed out and don't navigate anywhere.
        if (sub.disabled) {
          return `<li><a href="#" class="disabled" onclick="return false;" aria-disabled="true" style="opacity:0.45;cursor:default;pointer-events:none;">${sub.label}</a></li>`;
        }
        const isHere = sub.href.toLowerCase() === here ? activeStyle : '';
        return `<li><a href="${sub.href}"${isHere}>${sub.label}</a></li>`;
      }).join('');

      return `<li class="topnav-item">
        <a href="#" class="topnav-link has-dropdown" onclick="return false;">${item.label}</a>
        <ul class="topnav-dropdown">${subItems}</ul>
      </li>`;
    }

    // Plain link
    const isHere = item.href.toLowerCase() === here ? ' style="color:var(--red);"' : '';
    return `<li class="topnav-item">
      <a href="${item.href}" class="topnav-link"${isHere}>${item.label}</a>
    </li>`;
  }).join('');

  mount.outerHTML = `
    <nav class="topnav" id="topnav">
      <div class="topnav-inner">
        <a href="${navConfig.brand.href}" class="topnav-brand">${navConfig.brand.label}</a>
        <ul class="topnav-menu">${itemsHTML}</ul>
      </div>
    </nav>
  `;
})();

// -------- Build back-to-top button -------------------------------------------
// Injects a circular button into every page. Appears after the user scrolls
// down ~400px; smooth-scrolls to top on click.
(function buildBackToTop() {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>';

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function update() {
    if (window.scrollY > 400) btn.classList.add('visible');
    else btn.classList.remove('visible');
  }

  if (document.body) {
    document.body.appendChild(btn);
  } else {
    document.addEventListener('DOMContentLoaded', () => document.body.appendChild(btn));
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
