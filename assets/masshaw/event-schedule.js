(function () {
  var VIZAG_URL = 'https://www.district.in/events/shreya-ghoshal-the-unstoppable-india-tour-vizag-buy-tickets';
  var HYD_URL = 'https://www.district.in/events/shreya-ghoshal-the-unstoppable-india-tour-hyderabad-buy-tickets';
  var VIZAG_END_MS = Date.parse('2027-01-23T23:59:59+05:30');
  var FEMINA_END_MS = Date.parse('2027-01-31T23:59:59+05:30');

  function getNowMs() {
    try {
      var params = new URLSearchParams(location.search);
      var preview = params.get('previewDate');
      if (preview) {
        var parsed = Date.parse(preview + 'T12:00:00+05:30');
        if (Number.isFinite(parsed)) return parsed;
      }
    } catch (e) {}
    return Date.now();
  }

  function replaceTrailingText(el, newText) {
    if (!el) return;
    for (var i = el.childNodes.length - 1; i >= 0; i--) {
      var node = el.childNodes[i];
      if (node.nodeType === 3 && node.nodeValue.trim()) {
        node.nodeValue = ' ' + newText;
        return;
      }
    }
    el.appendChild(document.createTextNode(' ' + newText));
  }

  function applyEventSchedule() {
    var now = getNowMs();
    var afterVizag = now > VIZAG_END_MS;
    var afterFemina = now > FEMINA_END_MS;

    if (!afterVizag) return;

    // 1. Update all Vizag ticket links across navbars, footers, drawers, and buttons
    document.querySelectorAll('a[href="' + VIZAG_URL + '"]').forEach(function (a) {
      a.href = HYD_URL;
    });

    // 2. Hero Upcoming Event Card
    var heroCard = document.querySelector('.ml-event-card');
    if (heroCard) {
      heroCard.setAttribute('aria-label', 'Upcoming Event: Shreya Ghoshal Live in Hyderabad');
      var sub = heroCard.querySelector('.ml-card-sub');
      if (sub) sub.innerHTML = 'LIVE IN<br>HYDERABAD';
      var metaSpans = heroCard.querySelectorAll('.ml-card-meta > span');
      if (metaSpans[0]) replaceTrailingText(metaSpans[0], '20 FEB 2027');
      if (metaSpans[1]) replaceTrailingText(metaSpans[1], 'Gachibowli Stadium, Hyderabad');
    }

    // 3. 01 NEXT EVENT section
    var nextEvent = document.getElementById('next-event');
    if (nextEvent) {
      nextEvent.setAttribute('aria-label', 'Next Event: Shreya Ghoshal Live in Hyderabad');
      var cells = nextEvent.querySelectorAll('.ml-ne-top-row .ml-ne-cell strong');
      if (cells[0]) cells[0].textContent = '20 FEB';
      if (cells[1]) cells[1].textContent = '2027';
      if (cells[2]) cells[2].textContent = 'HYDERABAD';

      var botItems = nextEvent.querySelectorAll('.ml-ne-bot-row .ml-ne-bot-item span');
      if (botItems[1]) botItems[1].innerHTML = 'Gachibowli Stadium,<br>Hyderabad.';

      var posterImg = nextEvent.querySelector('.ml-ne-poster img');
      if (posterImg) {
        posterImg.src = '/assets/images/about-events/shreya-ghoshal-hyderabad-1122.webp';
        posterImg.alt = 'The Unstoppable Tour — Shreya Ghoshal Live in Hyderabad, 20 Feb 2027';
      }
    }

    // 4. Search modal entry
    var searchLinks = document.querySelectorAll('#mlSearchResults a');
    searchLinks.forEach(function (a) {
      if (a.textContent.indexOf('Vizag') !== -1) {
        a.innerHTML = '<span>Shreya Ghoshal — Hyderabad (20 Feb 2027)</span><span>Upcoming Events ↗</span>';
      }
    });

    // 5. /upcoming-events page: hide completed Vizag (and Femina if past Jan 31)
    var ueCards = document.querySelectorAll('.ue-card');
    if (ueCards.length) {
      ueCards.forEach(function (card) {
        if (card.textContent.indexOf('Live in Vizag') !== -1) {
          card.style.display = 'none';
        }
      });
      var announcedSec = document.querySelector('section[aria-label="Announced Upcoming Events"]');
      if (announcedSec && afterFemina) {
        announcedSec.style.display = 'none';
      }
      var pill = document.querySelector('.ue-pill');
      if (pill) {
        var remaining = afterFemina ? 1 : 2;
        pill.textContent = remaining + (remaining === 1 ? ' UPCOMING EVENT · 2027' : ' UPCOMING EVENTS · 2027');
      }
    }
  }

  window.__mlApplyEventSchedule = applyEventSchedule;
  applyEventSchedule();
})();
