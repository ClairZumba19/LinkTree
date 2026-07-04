 (function () {
      const overlay = document.getElementById('overlay');
      const btnOpen = document.getElementById('btnAbout');
      const btnClose = document.getElementById('btnClose');
      const drawer = document.getElementById('drawerAbout');

      let lastFocusedElement = null;

      function openDrawer() {
        lastFocusedElement = document.activeElement;
        overlay.classList.add('is-open');
        document.body.style.overflow = 'hidden'; // impede scroll de fundo
        // pequena espera para a transição CSS começar antes de mover o foco
        setTimeout(() => btnClose.focus(), 50);
        document.addEventListener('keydown', handleKeydown);
      }

      function closeDrawer() {
        overlay.classList.remove('is-open');
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleKeydown);
        if (lastFocusedElement) lastFocusedElement.focus();
      }

      function handleKeydown(e) {
        if (e.key === 'Escape') {
          closeDrawer();
        }
      }

      btnOpen.addEventListener('click', openDrawer);
      btnClose.addEventListener('click', closeDrawer);

      // Fecha ao clicar fora da gaveta (no fundo escurecido)
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) {
          closeDrawer();
        }
      });

      // Impede que cliques dentro da gaveta "vazem" e fechem o modal
      drawer.addEventListener('click', function (e) {
        e.stopPropagation();
      });

    })();