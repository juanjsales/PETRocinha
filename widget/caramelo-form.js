/* ==========================================================================
   MÓDULO: FORMULÁRIO DO CARAMELO - PET VIRTUAL INTERATIVO
   ========================================================================== */
window.PetCarameloForm = {
    currentStep: 1,
    webhookUrl: "https://hook.eu1.make.com/clput5qjl61dnyoy3nf2vsloc86zhhfn", 
    emailAluna: null,
    racesCache: { cachorro: [], gato: [] },

    // Configurações do Pet Virtual que anda pela tela
    petState: {
        x: window.innerWidth - 100,
        y: 20, // Distância do fundo da tela (bottom)
        speed: 1.5,
        direction: -1, // -1 para esquerda, 1 para direita
        status: 'idle', // 'walk' ou 'idle' (sentado)
        targetX: window.innerWidth - 100,
        actionTimer: 0
    },

    // Assets de alta fidelidade de um cachorrinho caramelo (GIFs transparentes realistas)
    assets: {
        walk: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZtMTcxYnFhN3gza3BmeWttZXB5ZmJ4d3pqamoxYWwxeXg2Y2t1NyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/WvD296NisKfbVf3U6O/giphy.gif", // Caramelo andando
        idle: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3RiaHBkaXBhNWU5N2t1MDdrMXo5b3Azd3phZGdyNGMxeXpxejQ5NyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/3oz8xOnY1837eI6m9a/giphy.gif"  // Caramelo sentado/olhando
    },

    init: function(email) {
        this.emailAluna = email;
        this.buildFloatingAvatar();
        this.preloadRaces();
        this.startPetAI(); // Inicializa a inteligência de movimento
    },

    buildFloatingAvatar: function() {
        if (document.getElementById("caramelo-floating-avatar")) return;
        
        const avatar = document.createElement("div");
        avatar.id = "caramelo-floating-avatar";
        
        // Estilização inicial via JS para garantir que não quebre no CSS legado
        avatar.style.position = "fixed";
        avatar.style.bottom = this.petState.y + "px";
        avatar.style.left = this.petState.x + "px";
        avatar.style.zIndex = "2147483647";
        avatar.style.cursor = "pointer";
        avatar.style.transition = "transform 0.2s ease, bottom 0.5s ease";
        
        avatar.innerHTML = `<img id="caramelo-pet-img" src="${this.assets.idle}" style="width: 80px; height: auto; display: block;" />`;
        document.body.appendChild(avatar);
        
        avatar.addEventListener("click", () => this.renderPetModal());
    },

    // Inteligência Artificial de passeio do Caramelo
    startPetAI: function() {
        const self = this;
        const petEl = document.getElementById("caramelo-floating-avatar");
        const petImg = document.getElementById("caramelo-pet-img");

        function updatePhysics() {
            if (!petEl || !petImg) return;

            // Gerenciador de decisões aleatórias do cachorro (andar, sentar, cheirar)
            self.petState.actionTimer--;
            if (self.petState.actionTimer <= 0) {
                const decidirAndar = Math.random() > 0.4;
                if (decidirAndar) {
                    self.petState.status = 'walk';
                    self.petState.targetX = Math.random() * (window.innerWidth - 120);
                    self.petState.direction = self.petState.targetX > self.petState.x ? 1 : -1;
                    petImg.src = self.assets.walk;
                    // Define tempo limite para tentar chegar ao destino
                    self.petState.actionTimer = 200 + Math.random() * 150; 
                } else {
                    self.petState.status = 'idle';
                    petImg.src = self.assets.idle;
                    self.petState.actionTimer = 150 + Math.random() * 200; // Tempo sentado
                }
            }

            // Movimentação física na tela
            if (self.petState.status === 'walk') {
                const distancia = Math.abs(self.petState.x - self.petState.targetX);
                if (distancia > 5) {
                    self.petState.x += self.petState.speed * self.petState.direction;
                    petEl.style.left = self.petState.x + "px";
                    
                    // Rotaciona a imagem para olhar para o lado que está andando (Espelhamento)
                    if (self.petState.direction === 1) {
                        petImg.style.transform = "scaleX(-1)"; // Olha para a direita
                    } else {
                        petImg.style.transform = "scaleX(1)";  // Olha para a esquerda
                    }
                } else {
                    // Chegou no destino, senta para descansar
                    self.petState.status = 'idle';
                    petImg.src = self.assets.idle;
                    self.petState.actionTimer = 100 + Math.random() * 100;
                }
            }

            requestAnimationFrame(updatePhysics);
        }

        // Delay rápido para inicialização limpa
        setTimeout(() => {
            requestAnimationFrame(updatePhysics);
        }, 1000);
    },

    preloadRaces: function() {
        const self = this;
        fetch('https://api.allorigins.win/get?url=' + encodeURIComponent('https://api.thedogapi.com/v1/breeds'))
            .then(res => res.json())
            .then(data => {
                const list = JSON.parse(data.contents);
                self.racesCache.cachorro = ["Vira-lata Caramelo 🐾", "Vira-lata / Sem raça definida"].concat(list.map(b => b.name));
            }).catch(() => {
                self.racesCache.cachorro = ["Vira-lata Caramelo 🐾", "Vira-lata", "Poodle", "Pinscher", "Golden Retriever"];
            });

        fetch('https://api.allorigins.win/get?url=' + encodeURIComponent('https://api.thecatapi.com/v1/breeds'))
            .then(res => res.json())
            .then(data => {
                const list = JSON.parse(data.contents);
                self.racesCache.gato = ["Vira-lata / SRD 🐾"].concat(list.map(b => b.name));
            }).catch(() => {
                self.racesCache.gato = ["Vira-lata / SRD 🐾", "Persa", "Siamês", "Angorá"];
            });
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
            alert("Informações salvas! O Caramelo realista adorou! 🐾");
            document.getElementById("pet-form-modal-overlay")?.remove();
            this.currentStep = 1;
        })
        .catch(() => {
            alert("Erro ao salvar. Tente de novo!");
            nextBtn.innerText = "Enviar Família 🐾"; nextBtn.disabled = false;
        });
    }
};
