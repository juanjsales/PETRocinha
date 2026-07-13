(function() {
    // URL Apps Script do saldo/cadastro antigo
    var urlApp = "https://script.google.com/macros/s/AKfycbyCtBQ_wVDEpyKybzHgo9eFswc6tczQuFs53VLzg3t9HuoFbLOVVY_zrVScPxIwG2b0/exec";

    if (window.location.href.indexOf('/socio') !== -1) return;

    var memoryStorage = {};
    function safeStorage(action, key, value) {
        try {
            if (action === 'get') return localStorage.getItem(key) || memoryStorage[key];
            if (action === 'set') { localStorage.setItem(key, value); memoryStorage[key] = value; }
            if (action === 'remove') { localStorage.removeItem(key); delete memoryStorage[key]; }
        } catch (e) {
            if (action === 'get') return memoryStorage[key];
            if (action === 'set') memoryStorage[key] = value;
        }
    }

    var emailAluna = null;
    try {
        var punditContext = localStorage.getItem('V1-PunditUserContext');
        if (punditContext) {
            var parsedContext = JSON.parse(punditContext);
            if (parsedContext?.current_user?.email) emailAluna = parsedContext.current_user.email.toLowerCase().trim();
        }
        if (!emailAluna && window.Circle?.currentUser?.email) emailAluna = window.Circle.currentUser.email.toLowerCase().trim();
    } catch (e) {}

    if (!emailAluna) return;

    function setupDraggable(elmnt) {
        var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
        const savedX = safeStorage('get', 'petX'), savedY = safeStorage('get', 'petY');
        if (savedX && savedY) { elmnt.style.left = savedX; elmnt.style.top = savedY; } 
        else { elmnt.style.bottom = "25px"; elmnt.style.right = "25px"; }
        const handle = elmnt.querySelector('.pet-drag-handle') || elmnt;
        handle.onmousedown = dragMouseDown; handle.ontouchstart = dragMouseDown;

        function dragMouseDown(e) {
            pos3 = e.clientX || (e.touches ? e.touches[0].clientX : 0);
            pos4 = e.clientY || (e.touches ? e.touches[0].clientY : 0);
            document.onmouseup = closeDragElement; document.onmousemove = elementDrag;
            document.ontouchend = closeDragElement; document.ontouchmove = elementDrag;
        }
        function elementDrag(e) {
            let cx = e.clientX || (e.touches ? e.touches[0].clientX : 0);
            let cy = e.clientY || (e.touches ? e.touches[0].clientY : 0);
            pos1 = pos3 - cx; pos2 = pos4 - cy; pos3 = cx; pos4 = cy;
            let newTop = elmnt.offsetTop - pos2; let newLeft = elmnt.offsetLeft - pos1;
            elmnt.style.top = newTop + "px"; elmnt.style.left = newLeft + "px";
        }
        function closeDragElement() {
            document.onmouseup = null; document.onmousemove = null;
            safeStorage('set', 'petX', elmnt.style.left); safeStorage('set', 'petY', elmnt.style.top);
        }
    }

    function renderizarWidget(data) {
        let widget = document.getElementById('pet-floating-widget');
        const isMinimized = safeStorage('get', 'petMinimized') === 'true';
        const hasSocioeconomico = safeStorage('get', 'userSocioeconomico') === 'true';
        const hasBadge = safeStorage('get', 'userBadge');

        if (!hasSocioeconomico || !hasBadge || hasBadge === "0") {
            if (widget) widget.style.display = 'none';
            return; 
        }

        if (!widget) {
            widget = document.createElement('div');
            widget.id = 'pet-floating-widget';
            widget.classList.add('pet-widget-first-show');
            document.body.appendChild(widget);
            setupDraggable(widget);
        }
        widget.style.display = 'flex';

        if (isMinimized) {
            widget.innerHTML = `<div class="pet-minimized-icon" id="pet-btn-maximize">🐾</div>`;
        } else {
            const getBadgeImg = (b) => {
                if (!b) return "";
                const s = String(b).toLowerCase();
                if (s.includes("mulher")) return "https://raw.githubusercontent.com/juanjsales/PETRocinha/main/Mulher.webp";
                if (s.includes("fera")) return "https://raw.githubusercontent.com/juanjsales/PETRocinha/main/Fera.webp";
                return "";
            };
            const badgeImgUrl = getBadgeImg(safeStorage('get', 'userBadge'));
            const badgeHtml = badgeImgUrl ? `<img src="${badgeImgUrl}" class="pet-widget-badge">` : `<div class="pet-widget-badge">🐾</div>`;

            widget.innerHTML = `
                <div class="pet-widget-container">
                    <div class="pet-drag-handle">⠿</div>
                    <div class="pet-widget-main-content" id="pet-main-content">
                        ${badgeHtml}
                        <div class="pet-widget-info">
                            <span class="pet-widget-label">Saldo</span>
                            <span class="pet-widget-value" id="pet-val">${data.arrasas} Arrasas</span>
                        </div>
                    </div>
                    <button class="pet-btn-minimize" id="pet-btn-minimize">✕</button>
                </div>
            `;
        }

        document.getElementById('pet-btn-minimize')?.addEventListener('click', function() {
            safeStorage('set', 'petMinimized', 'true'); renderizarWidget(data);
        });
        document.getElementById('pet-btn-maximize')?.addEventListener('click', function() {
            safeStorage('set', 'petMinimized', 'false'); renderizarWidget(data);
        });
    }

    function renderizarPopupEstrutural() {
        if (document.getElementById("circle-popup-socoeco") || sessionStorage.getItem('pet_popup_ignorado_sessao') === 'true') return;
        var modalHtml = `
            <div id="circle-popup-socoeco" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); z-index: 2147483647 !important; display: flex; align-items: center; justify-content: center;">
                <div style="background: white; width: 92%; max-width: 480px; border-radius: 20px; text-align: center; padding: 32px; position: relative;">
                    <h3 style="color: #1a1850;">🚀 Ative suas Medalhas e Auxílio!</h3>
                    <p>Falta preencher seu formulário socioeconômico institucional.</p>
                    <a href="/socio" style="display: block; background: #1a1850; color: white; padding: 16px; border-radius: 12px; font-weight: bold; text-decoration: none;">Preencher Agora 🐾</a>
                    <button id="close-circle-popup-btn" style="margin-top: 15px; background: none; border: none; text-decoration: underline; cursor: pointer; color: #94a3b8;">Ignorar temporariamente</button>
                </div>
            </div>`;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        document.getElementById("close-circle-popup-btn").addEventListener("click", function() {
            document.getElementById("circle-popup-socoeco")?.remove();
            sessionStorage.setItem('pet_popup_ignorado_sessao', 'true');
        });
    }

    function dispararChecagemSocioeconomica() {
        var ts = new Date().getTime();
        window.respostaCallbackPopupGlobal = function(data) {
            if (data && data.encontrado) {
                safeStorage('set', 'userSaldo', parseInt(data.arrasas || 0));
                safeStorage('set', 'userBadge', data.badge || "");
                var isSocioValido = data.socioeconomico === true || data.socioeconomico === 'true' || data.socioeconomico === 'Sim';
                safeStorage('set', 'userSocioeconomico', isSocioValido ? 'true' : 'false');

                if (!isSocioValido) { renderizarPopupEstrutural(); } 
                else {
                    renderizarWidget({ encontrado: true, arrasas: parseInt(data.arrasas || 0) });
                    // Se estiver tudo OK, ativa a feature do Vira-lata Caramelo!
                    if (window.PetCarameloForm) window.PetCarameloForm.init(emailAluna);
                }
            }
        };
        var scriptJsonp = document.createElement('script');
        scriptJsonp.src = urlApp + "?email=" + encodeURIComponent(emailAluna) + "&action=widget&callback=respostaCallbackPopupGlobal&t=" + ts;
        document.body.appendChild(scriptJsonp);
    }

    dispararChecagemSocioeconomica();
    setInterval(dispararChecagemSocioeconomica, 15000);
})();
