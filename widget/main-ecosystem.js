/* ==========================================================================
   INJEÇÃO AUTOMÁTICA DE ESTILOS CSS (Limpeza, Caramelo & Autocomplete)
   ========================================================================== */
(function() {
    // Remove qualquer estilo antigo para evitar conflitos visuais (como o "urso" antigo)
    const oldStyles = document.querySelectorAll('style[id*="consolidated"], style[id*="legacy"], style[id*="pet-styles"]');
    oldStyles.forEach(st => st.remove());

    if (document.getElementById("pet-styles-consolidated-v11")) return;
    var style = document.createElement('style');
    style.id = "pet-styles-consolidated-v11";
    style.innerHTML = `
        /* Estilos do Avatar Flutuante (Vetor Animado Realista) */
        #caramelo-floating-avatar {
            position: fixed !important;
            bottom: 15px !important;
            z-index: 2147483647 !important;
            cursor: pointer;
            width: 80px;
            height: 80px;
            display: flex;
            align-items: center;
            justify-content: center;
            pointer-events: auto;
            background: none !important;
            border: none !important;
            box-shadow: none !important;
        }

        lottie-player, #caramelo-lottie-container {
            width: 100% !important;
            height: 100% !important;
            display: block !important;
            background: transparent !important;
            transition: transform 0.2s ease;
        }

        /* Estilos do Autocomplete e Form */
        .pet-autocomplete-suggestions {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 0 0 12px 12px;
            z-index: 2147483647 !important;
            max-height: 180px;
            overflow-y: auto;
            box-shadow: 0 10px 15px rgba(0,0,0,0.05);
        }
        .autocomplete-item {
            padding: 12px 16px;
            cursor: pointer;
            text-align: left;
            font-size: 14px;
            color: #1a1850;
            transition: background 0.2s;
        }
        .autocomplete-item:hover { background: #f8fafc; font-weight: bold; }

        body.modal-open-circle { overflow: hidden !important; }
        #pet-floating-widget { position: fixed !important; z-index: 2147483647 !important; touch-action: none; user-select: none; display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
        .pet-widget-container { display: flex !important; align-items: center !important; background: rgba(255, 255, 255, 0.95) !important; backdrop-filter: blur(10px); border-radius: 50px !important; padding: 6px !important; box-shadow: 0 10px 30px rgba(0,0,0,0.2) !important; border: 2px solid #1a1850 !important; }
        .pet-drag-handle { cursor: grab !important; padding: 0 8px 0 10px !important; color: #94a3b8 !important; font-size: 16px !important; display: flex; align-items: center; border-right: 1px solid #e2e8f0; margin-right: 4px; }
        .pet-widget-main-content { display: flex !important; align-items: center !important; gap: 12px !important; cursor: pointer !important; padding-right: 10px; }
        .pet-widget-badge { width: 44px !important; height: 44px !important; border-radius: 50% !important; }
        .pet-widget-info { display: flex !important; flex-direction: column !important; }
        .pet-widget-label { font-size: 9px !important; color: #94a3b8 !important; text-transform: uppercase !important; font-weight: 800 !important; }
        .pet-widget-value { font-size: 18px !important; color: #1a1850 !important; font-weight: 800 !important; }
        #pet-form-modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(26, 24, 80, 0.5); backdrop-filter: blur(66px); z-index: 2147483646 !important; display: flex; align-items: center; justify-content: center; font-family: sans-serif; }
        .pet-form-card { background: #ffffff; width: 92%; max-width: 460px; border-radius: 24px; box-shadow: 0 20px 40px rgba(0,0,0,0.2); overflow: hidden; }
        .pet-form-header { background: #1a1850; color: white; padding: 24px; text-align: center; position: relative; }
        .pet-form-header h3 { margin: 0; font-size: 20px; font-weight: 700; }
        .close-form-btn { position: absolute; top: 20px; right: 20px; background: none; border: none; color: white; font-size: 18px; cursor: pointer; }
        .pet-form-body { padding: 28px; }
        .form-step { display: none; }
        .form-step.active { display: block; }
        .pet-input-group { margin-bottom: 20px; text-align: left; }
        .pet-input-group label { display: block; font-size: 13px; font-weight: 600; color: #4a5568; margin-bottom: 6px; }
        .pet-field { width: 100%; padding: 14px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 15px; box-sizing: border-box; }
        .pet-form-footer { display: flex; justify-content: space-between; margin-top: 24px; gap: 12px; }
        .btn-pet { padding: 14px 24px; border-radius: 12px; font-weight: 700; cursor: pointer; border: none; flex: 1; }
        .btn-pet-next { background: #1a1850; color: white; }
        .btn-pet-prev { background: #f1f5f9; color: #64748b; }
        .pet-progress-dots { display: flex; justify-content: center; gap: 8px; margin-bottom: 20px; }
        .pet-dot { width: 8px; height: 8px; background: #e2e8f0; border-radius: 50%; }
        .pet-dot.active { background: #1a1850; width: 20px; border-radius: 4px; }
    `;
    document.head.appendChild(style);
})();

/* ==========================================================================
   MÓDULO: MOTOR DE ANIMAÇÃO NATIVO (Garantia de Execução)
   ========================================================================== */
(function() {
    // Injeção Síncrona do motor Lottie minificado (cdnjs aceita pelo CSP da Circle)
    if (document.getElementById("lottie-core-script")) return;
    var script = document.createElement('script');
    script.id = "lottie-core-script";
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js";
    
    // 🔥 Só inicializa o avatar flutuante após o motor Lottie carregar totalmente
    script.onload = function() {
        if (window.PetCarameloForm && window.PetCarameloForm.emailAluna) {
            window.PetCarameloForm.buildFloatingAvatar();
            window.PetCarameloForm.startPetAI();
        }
    };
    document.head.appendChild(script);
})();

/* ==========================================================================
   MÓDULO: FORMULÁRIO DO CARAMELO - BANCO DE DADOS LOCAL CONSOLIDADO
   ========================================================================== */
window.PetCarameloForm = {
    currentStep: 1,
    webhookUrl: "https://hook.eu1.make.com/clput5qjl61dnyoy3nf2vsloc86zhhfn", 
    emailAluna: null,
    lottieInstance: null,
    
    // 🐾 Banco de dados de raças estático incorporado localmente
    racesCache: {
        cachorro: ["Vira-lata Caramelo 🐾", "Vira-lata / Sem raça definida", "Akita", "Beagle", "Border Collie", "Bulldog Francês", "Golden Retriever", "Labrador", "Pastor Alemão", "Pinscher", "Poodle", "Pug", "Rottweiler", "Shih Tzu", "Yorkshire Terrier"],
        gato: ["Vira-lata / SRD 🐾", "Angorá Turco", "Bengal", "British Shorthair", "Maine Coon", "Persa", "Ragdoll", "Siamês", "Sphynx"]
    },

    petState: {
        x: window.innerWidth - 120,
        y: 15, 
        speed: 1.2,
        direction: -1, 
        status: 'idle', 
        targetX: window.innerWidth - 120,
        actionTimer: 0
    },

    init: function(email) {
        this.emailAluna = email;
        
        // Se o motor Lottie já estiver pronto, constrói o avatar immediately
        if (window.lottie) {
            this.buildFloatingAvatar();
            this.startPetAI();
        }
    },

    buildFloatingAvatar: function() {
        // Blindagem contra CSP: Carrega a animação estrutural direto da memória, sem fetch externo
        if (document.getElementById("caramelo-floating-avatar") || !window.lottie || !window.carameloLottieData) return;
        
        const avatar = document.createElement("div");
        avatar.id = "caramelo-floating-avatar";
        
        avatar.style.position = "fixed";
        avatar.style.bottom = this.petState.y + "px";
        avatar.style.left = this.petState.x + "px";
        avatar.style.zIndex = "2147483647";
        avatar.style.cursor = "pointer";
        avatar.style.transition = "transform 0.1s ease";
        
        avatar.innerHTML = `<div id="caramelo-lottie-container"></div>`;
        document.body.appendChild(avatar);
        
        // Renderiza a animação vetorial direto da variável local
        this.lottieInstance = window.lottie.loadAnimation({
            container: document.getElementById("caramelo-lottie-container"),
            renderer: 'svg',
            loop: true,
            autoplay: true,
            animationData: window.carameloLottieData // 🔥 Carrega da memória local
        });
        
        avatar.addEventListener("click", () => this.renderPetModal());
    },

    startPetAI: function() {
        const self = this;
        const petEl = document.getElementById("caramelo-floating-avatar");

        function updatePhysics() {
            if (!petEl) return;

            self.petState.actionTimer--;
            if (self.petState.actionTimer <= 0) {
                const decidirAndar = Math.random() > 0.4;
                if (decidirAndar) {
                    self.petState.status = 'walk';
                    self.petState.targetX = Math.random() * (window.innerWidth - 100);
                    self.petState.direction = self.petState.targetX > self.petState.x ? 1 : -1;
                    self.petState.actionTimer = 150 + Math.random() * 150; 
                } else {
                    self.petState.status = 'idle';
                    self.petState.actionTimer = 100 + Math.random() * 150;
                }
            }

            if (self.petState.status === 'walk') {
                const distancia = Math.abs(self.petState.x - self.petState.targetX);
                if (distancia > 5) {
                    self.petState.x += self.petState.speed * self.petState.direction;
                    petEl.style.left = self.petState.x + "px";
                    
                    // Inverte o vetor horizontalmente de forma nativa e fluida
                    if (self.petState.direction === 1) {
                        petEl.style.transform = "scaleX(-1)"; 
                    } else {
                        petEl.style.transform = "scaleX(1)";  
                    }
                } else {
                    self.petState.status = 'idle';
                    self.petState.actionTimer = 60 + Math.random() * 60;
                }
            }

            requestAnimationFrame(updatePhysics);
        }

        setTimeout(() => {
            requestAnimationFrame(updatePhysics);
        }, 1000);
    },

    renderPetModal: function() {
        if (document.getElementById("pet-form-modal-overlay")) return;
        const modalHtml = `
            <div id="pet-form-modal-overlay">
                <div class="pet-form-card">
                    <div class="pet-form-header">
                        <h3>Contar sobre meus Pets 🐾</h3>
                        <p>Me ajuda a conhecer a sua família de patinhas</p>
                        <button class="close-form-btn" id="close-pet-modal">✕</button>
                    </div>
                    <div class="pet-form-body">
                        <div class="pet-progress-dots">
                            <div class="pet-dot active" data-step="1"></div>
                            <div class="pet-dot" data-step="2"></div>
                            <div class="pet-dot" data-step="3"></div>
                        </div>
                        <form id="pet-wizard-form">
                            <div class="form-step active" data-step="1">
                                <div class="pet-input-group">
                                    <label>Quantos pets você tem em casa atualmente?</label>
                                    <input type="number" id="pet-qtd" class="pet-field" min="1" placeholder="Ex: 2" required>
                                </div>
                                <div class="pet-input-group">
                                    <label>Qual é o nome do seu principal companheiro?</label>
                                    <input type="text" id="pet-nome" class="pet-field" placeholder="Ex: Mel, Bob..." required>
                                </div>
                            </div>
                            <div class="form-step" data-step="2">
                                <div class="pet-input-group">
                                    <label>Que tipo de animal ele é?</label>
                                    <select id="pet-tipo" class="pet-field" required>
                                        <option value="Cachorro">Cachorro 🐶</option>
                                        <option value="Gato">Gato 🐱</option>
                                        <option value="Outro">Outro 🐾</option>
                                    </select>
                                </div>
                                <div class="pet-input-group" style="position:relative;">
                                    <label>Qual a raça dele? (Digite para buscar)</label>
                                    <input type="text" id="pet-raca" class="pet-field" placeholder="Busque a raça..." autocomplete="off" required>
                                    <div id="raca-autocomplete-list" class="pet-autocomplete-suggestions"></div>
                                </div>
                            </div>
                            <div class="form-step" data-step="3">
                                <div class="pet-input-group">
                                    <label>Quanto você gasta por mês com esse pet?</label>
                                    <input type="number" id="pet-gasto-unitario" class="pet-field" placeholder="Valor em R$" required>
                                </div>
                                <div class="pet-input-group">
                                    <label>E qual o gasto total somando todos os animais?</label>
                                    <input type="number" id="pet-gasto-total" class="pet-field" placeholder="Valor total em R$" required>
                                </div>
                            </div>
                            <div class="pet-form-footer">
                                <button type="button" class="btn-pet btn-pet-prev" id="pet-prev-btn" style="display:none;">Voltar</button>
                                <button type="button" class="btn-pet btn-pet-next" id="pet-next-btn">Avançar</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        this.setupWizardListeners();
        this.setupAutocomplete();
    },

    setupAutocomplete: function() {
        const self = this;
        const racaInput = document.getElementById("pet-raca");
        const tipoSelect = document.getElementById("pet-tipo");
        const suggestionsContainer = document.getElementById("raca-autocomplete-list");

        function updateSuggestions() {
            if (!racaInput) return;
            const val = racaInput.value.toLowerCase();
            const tipo = tipoSelect.value.toLowerCase() === "gato" ? "gato" : "cachorro";
            if (!suggestionsContainer) return;
            suggestionsContainer.innerHTML = "";
            
            if (!val) {
                const defaults = self.racesCache[tipo].slice(0, 2);
                defaults.forEach(raca => renderItem(raca));
                return;
            }

            const filtered = self.racesCache[tipo].filter(raca => raca.toLowerCase().includes(val));
            filtered.slice(0, 5).forEach(raca => renderItem(raca));
        }

        function renderItem(raca) {
            const div = document.createElement("div");
            div.className = "autocomplete-item";
            div.innerText = raca;
            div.addEventListener("click", () => {
                racaInput.value = raca;
                suggestionsContainer.innerHTML = "";
            });
            suggestionsContainer.appendChild(div);
        }

        racaInput.addEventListener("input", updateSuggestions);
        racaInput.addEventListener("focus", updateSuggestions);
        tipoSelect.addEventListener("change", () => { racaInput.value = ""; updateSuggestions(); });
        
        document.addEventListener("click", (e) => {
            if (e.target !== racaInput && suggestionsContainer) suggestionsContainer.innerHTML = "";
        });
    },

    updateStep: function(next) {
        if (next && !this.validateCurrentStep()) return;
        document.querySelector(`.form-step[data-step="${this.currentStep}"]`).classList.remove("active");
        document.querySelector(`.pet-dot[data-step="${this.currentStep}"]`).classList.remove("active");

        this.currentStep = next ? this.currentStep + 1 : this.currentStep - 1;

        document.querySelector(`.form-step[data-step="${this.currentStep}"]`).classList.add("active");
        document.querySelector(`.pet-dot[data-step="${this.currentStep}"]`).classList.add("active");

        document.getElementById("pet-prev-btn").style.display = this.currentStep === 1 ? "none" : "block";
        document.getElementById("pet-next-btn").innerText = this.currentStep === 3 ? "Enviar Família 🐾" : "Avançar";
    },

    validateCurrentStep: function() {
        const activeFields = document.querySelectorAll(`.form-step[data-step="${this.currentStep}"] .pet-field`);
        for (let field of activeFields) {
            if (!field.checkValidity()) { field.reportValidity(); return false; }
        }
        return true;
    },

    setupWizardListeners: function() {
        const self = this;
        document.getElementById("pet-next-btn").addEventListener("click", function() {
            if (self.currentStep < 3) { self.updateStep(true); } 
            else { if (self.validateCurrentStep()) self.enviarDados(); }
        });
        document.getElementById("pet-prev-btn").addEventListener("click", () => self.updateStep(false));
        document.getElementById("close-pet-modal").addEventListener("click", function() {
            document.getElementById("pet-form-modal-overlay")?.remove();
            self.currentStep = 1;
        });
    },

    enviarDados: function() {
        const nextBtn = document.getElementById("pet-next-btn");
        nextBtn.innerText = "Enviando..."; nextBtn.disabled = true;

        const payload = {
            email: this.emailAluna,
            quantidade_pets: document.getElementById("pet-qtd").value,
            nome_principal: document.getElementById("pet-nome").value,
            tipo_pet: document.getElementById("pet-tipo").value,
            raca_pet: document.getElementById("pet-raca").value,
            gasto_por_pet: document.getElementById("pet-gasto-unitario").value,
            gasto_total: document.getElementById("pet-gasto-total").value,
            data_envio: new Date().toISOString()
        };

        fetch(this.webhookUrl, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        })
        .then(() => {
            alert("Informações salvas! O Caramelo adorou conhecer sua família! 🐾");
            document.getElementById("pet-form-modal-overlay")?.remove();
            this.currentStep = 1;
        })
        .catch(() => {
            alert("Erro ao salvar. Tente de novo!");
            nextBtn.innerText = "Enviar Família 🐾"; nextBtn.disabled = false;
        });
    }
};

/* ==========================================================================
   MÓDULO: MOTOR PRINCIPAL E VALIDAÇÕES (Legado Intacto)
   ========================================================================== */
(function() {
    var urlApp = "https://script.google.com/macros/s/AKfycbyCtBQ_wVDEpyKybzHgo9eFswc6tczQuFs53VLzg3t9HuoFbLOVVY_zrVScPxIwG2b0/exec";

    // Impede a execução na página de edição do formulário socioeconômico
    if (window.location.href.indexOf('/socio') !== -1) return;

    if (document.getElementById("pet-architecture-loaded")) return;
    var marker = document.createElement('div');
    marker.id = "pet-architecture-loaded";
    document.head.appendChild(marker);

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
