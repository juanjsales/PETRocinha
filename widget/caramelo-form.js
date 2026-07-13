window.PetCarameloForm = {
    currentStep: 1,
    webhookUrl: "SUA_URL_DO_MAKE_OU_WEBHOOK_AQUI", // Insira o destino dos dados do pet
    emailAluna: null,

    init: function(email) {
        this.emailAluna = email;
        this.buildFloatingAvatar();
    },

    getCarameloSVG: function() {
        return `
            <svg class="caramelo-dog-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path class="dog-tail" d="M30 65 Q15 55 20 40" stroke="#d97706" stroke-width="6" stroke-linecap="round" fill="none"/>
                <ellipse cx="45" cy="65" rx="22" ry="18" fill="#f59e0b"/>
                <ellipse cx="65" cy="55" rx="18" ry="22" fill="#d97706"/>
                <circle cx="70" cy="32" r="16" fill="#f59e0b"/>
                <path d="M70 32 L86 36 L82 44 L70 38 Z" fill="#d97706"/>
                <circle cx="85" cy="38" r="3.5" fill="#1e293b"/>
                <g class="dog-eyes" fill="#1e293b"><circle cx="74" cy="28" r="2.5"/></g>
                <path d="M58 24 Q52 36 60 42 Z" fill="#b45309"/>
                <path d="M74 22 Q72 34 78 38 Z" fill="#b45309"/>
            </svg>
        `;
    },

    buildFloatingAvatar: function() {
        if (document.getElementById("caramelo-floating-avatar")) return;
        const avatar = document.createElement("div");
        avatar.id = "caramelo-floating-avatar";
        avatar.innerHTML = this.getCarameloSVG();
        document.body.appendChild(avatar);
        avatar.addEventListener("click", () => this.renderPetModal());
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
                                        <option value="Cachorro">Cachorro</option>
                                        <option value="Gato">Gato</option>
                                        <option value="Outro">Outro</option>
                                    </select>
                                </div>
                                <div class="pet-input-group">
                                    <label>Sabe informar a raça? (Se não souber, digite Vira-lata)</label>
                                    <input type="text" id="pet-raca" class="pet-field" placeholder="Ex: Vira-lata..." required>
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
        this.triggerDogExcited(true);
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
        this.triggerDogExcited(this.currentStep > 1);
    },

    validateCurrentStep: function() {
        const activeFields = document.querySelectorAll(`.form-step[data-step="${this.currentStep}"] .pet-field`);
        for (let field of activeFields) {
            if (!field.checkValidity()) { field.reportValidity(); return false; }
        }
        return true;
    },

    triggerDogExcited: function(isExcited) {
        const tail = document.querySelector(".dog-tail");
        if (tail) {
            if (isExcited) tail.classList.add("excited");
            else tail.classList.remove("excited");
        }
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
            self.triggerDogExcited(false);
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
            alert("Informações salvas! O Caramelo adorou conhecer sua família!! 🐾");
            document.getElementById("pet-form-modal-overlay")?.remove();
            this.currentStep = 1;
        })
        .catch(() => {
            alert("Erro ao salvar. Tente de novo!");
            nextBtn.innerText = "Enviar Família 🐾"; nextBtn.disabled = false;
        });
    }
};
