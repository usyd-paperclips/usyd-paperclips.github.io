// Keeps our email address away from spam bots. The pages only show "contact [at] ... [dot] org",
// and the real address is put together when someone points at, tabs to or clicks an email link.
(function () {
    function address(link) {
        var mail = ['contact', ['usydpaperclips', 'org'].join('.')].join(String.fromCharCode(64));
        var subject = link.getAttribute('data-subject');
        link.href = 'mail' + 'to:' + mail + (subject ? '?subject=' + encodeURIComponent(subject) : '');
    }
    ['pointerover', 'touchstart', 'focusin', 'click'].forEach(function (type) {
        document.addEventListener(type, function (event) {
            var link = event.target.closest && event.target.closest('a[data-email]');
            if (link) address(link);
        }, { capture: true, passive: true });
    });
})();
