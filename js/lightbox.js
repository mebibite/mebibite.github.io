// Image lightbox: click a hero or content image to view it enlarged in a
// centered modal. Click anywhere or press Escape to close.

(function() {
    document.addEventListener('DOMContentLoaded', function() {
        var images = document.querySelectorAll('.note-hero img, .note-content img');
        if (!images.length || typeof HTMLDialogElement !== 'function') return;

        var dialog = document.createElement('dialog');
        dialog.className = 'lightbox';
        var full = document.createElement('img');
        dialog.appendChild(full);
        document.body.appendChild(dialog);

        dialog.addEventListener('click', function() { dialog.close(); });

        images.forEach(function(img) {
            // Images that are already links keep their link behaviour
            if (img.closest('a')) return;
            img.classList.add('lightbox-trigger');
            img.setAttribute('tabindex', '0');
            img.setAttribute('role', 'button');

            function open() {
                full.src = img.currentSrc || img.src;
                full.alt = img.alt;
                dialog.showModal();
            }

            img.addEventListener('click', open);
            img.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    open();
                }
            });
        });
    });
})();
