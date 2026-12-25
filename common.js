// Create a guest number and reuse it on every page
(function () {
  var name;
  try { name = localStorage.getItem('guestName'); } catch (e) {}
  if (!name) {
    name = 'Guest ' + Math.floor(1000 + Math.random() * 9000);
    try { localStorage.setItem('guestName', name); } catch (e) {}
  }
  document.querySelectorAll('.guest-name').forEach(function (el) { el.textContent = name; });
})();
