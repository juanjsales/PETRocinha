/* ==========================================================================
   MÓDULO: FORMULÁRIO DO CARAMELO INTELIGENTE E REALISTA
   ========================================================================== */
window.PetCarameloForm = {
    currentStep: 1,
    webhookUrl: "https://hook.eu1.make.com/clput5qjl61dnyoy3nf2vsloc86zhhfn", // ⚠️ Insira aqui sua URL do Make
    emailAluna: null,
    racesCache: { cachorro: [], gato: [] },

    init: function(email) {
        this.emailAluna = email;
        this.buildFloatingAvatar();
        this.preloadRaces();
    },

    getCarameloHTML: function() {
        return `
            <div class="caramelo-virtual-pet">
                <div class="caramelo-ear-left"></div>
                <div class="caramelo-ear-right"></div>
                <div class="caramelo-head">
                    <div class="caramelo-eyes">
                        <div class="caramelo-eye left"><div class="pupil"></div></div>
                        <div class="caramelo-eye right"><div class="pupil"></div></div>
                    </div>
                    <div class="caramelo-snout">
                        <div class="caramelo-nose"></div>
                        <div class="caramelo-mouth"></div>
                    </div>
                </div>
                <div class="caramelo-body">
                    <div class="caramelo-paws">
                        <div class="caramelo-paw"></div>
                        <div class="caramelo-paw"></div>
                    </div>
                </div>
                <div class="caramelo-tail"></div>
            </div>
        `;
    },

    buildFloatingAvatar: function() {
        if (document.getElementById("caramelo-floating-avatar")) return;
        const avatar = document.createElement("div");
        avatar.id = "caramelo-floating-avatar";
        avatar.innerHTML = this.getCarameloHTML();
        document.body.appendChild(avatar);
        avatar.addEventListener("click", () => this.renderPetModal());
        
        document.addEventListener("mousemove", (e) => this.animateEyes(e));
    },

    animateEyes: function(e) {
        const eyes = document.querySelectorAll(".caramelo-eye .pupil");
        eyes.forEach(pupil => {
            const rect = pupil.getBoundingClientRect();
            const x = (rect.left + rect.width / 2);
            const y = (rect.top + rect.height / 2);
            const rad = Math.atan2(e.clientX - x, e.clientY - y);
            const rot = (rad * (180 / Math.PI) * -1) + 180;
            pupil.style.transform = `rotate(${rot}deg) translateY(-2px)`;
        });
    },

    preloadRaces: function() {
        const self = this;
        // Consulta as raças via proxy para passar direto pelo CSP da Circle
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
