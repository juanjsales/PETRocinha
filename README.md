<div align="center">

<img src="assets/ProfissaoPet.webp" alt="Selo Profissão Pet: Aprender e Cuidar, 3ª edição 2026" width="220">

# Profissão Pet Rocinha

**Cuidar é o novo futuro.** 🐾

Capacitação profissional e geração de renda para mulheres da Rocinha no mercado pet.

![3ª edição](https://img.shields.io/badge/edi%C3%A7%C3%A3o-3%C2%AA%20%C2%B7%202026-1A1B4B)
![Instituto Impacto Criativo](https://img.shields.io/badge/Instituto-Impacto%20Criativo-F8A5C2)
![FAPERJ](https://img.shields.io/badge/apoio-FAPERJ-E8B931)
![Apps Script](https://img.shields.io/badge/backend-Google%20Apps%20Script-4285F4?logo=google&logoColor=white)
![Vercel](https://img.shields.io/badge/deploy-Vercel-000000?logo=vercel&logoColor=white)

[Sobre](#sobre-o-projeto) · [Jornada](#como-funciona-a-jornada) · [Impacto](#impacto-e-ods) · [Módulos](#módulos) · [Arquitetura](#arquitetura) · [Rodar localmente](#como-rodar-localmente)

</div>

---

Plataforma web do projeto **Profissão Pet Rocinha 2026**, que capacita alunas da Rocinha para trabalhar no mercado pet (dog walker, pet sitter e afins). O sistema reúne o painel gamificado das alunas, um painel de gestão de impacto para a equipe, o mapeamento socioeconômico das participantes, uma loja de recompensas e um widget integrado à comunidade no Circle.so.

O backend roda em **Google Apps Script** sobre uma planilha do Google Sheets, e o frontend é HTML, CSS e JavaScript puro, publicado na **Vercel**.

## Sobre o projeto

O **Profissão Pet Rocinha** é um projeto do **Instituto Impacto Criativo**, com apoio da **FAPERJ (2026)**, voltado à geração de renda e à capacitação profissional de mulheres da favela da Rocinha, no Rio de Janeiro, no mercado pet.

O mercado pet não para de crescer, e muita gente na Rocinha já vive desse "corre" ou quer começar. O projeto quer transformar esse potencial em trabalho digno e renda, conectando quem já atua na área, quem quer entrar, tutores e protetores de animais da comunidade.

### Objetivos

- **Capacitar** alunas com cursos práticos de **Dog Walker** e **Pet Sitter**.
- **Gerar renda** durante a formação, com um auxílio financeiro mensal.
- **Mapear** o ecossistema pet da Rocinha para dar visibilidade a quem trabalha na área e atrair oportunidades e parceiros para a comunidade.
- **Conectar** as alunas a clientes, vagas e uma rede de apoio.
- **Medir o impacto social** do projeto com dados e indicadores transparentes.

### Como funciona a jornada

A jornada de formação dura **3 meses** e é gamificada:

- As alunas ganham **Arrasas (A$)**, a moeda do projeto, e **XP** ao assistir aulas, acertar quizzes, participar de eventos e interagir na comunidade.
- A cada mês, quem junta **100 Arrasas** pode resgatar um **auxílio de R$ 100,00** em dinheiro (A$ 100 = R$ 100). O resgate desconta do saldo, mas o XP acumulado nunca diminui.
- Badges, ranking e a **Profissão Pet Store** incentivam a participação contínua.
- As alunas que se destacam ficam com **recomendação preferencial para vagas**.
- A comunidade das alunas fica na plataforma **Aprender e Cuidar** (Circle.so).

<div align="center">

<img src="assets/Aprendiz.webp" alt="Badge Aprendiz Curiosa" width="150">
<img src="assets/Fera.webp" alt="Badge Fera da Técnica" width="150">
<img src="assets/Prof.webp" alt="Badge Profissional que Arrasas" width="150">
<img src="assets/Embaixadora.webp" alt="Badge Embaixadora Pet Rocinha" width="150">

<sub>Alguns dos badges conquistados ao longo da jornada</sub>

</div>

### Impacto e ODS

O Painel de Impacto acompanha indicadores alinhados aos **Objetivos de Desenvolvimento Sustentável (ODS)** da ONU:

| ODS | Como o projeto contribui |
|---|---|
| **ODS 1**: Erradicação da Pobreza | Auxílio financeiro e geração de renda para famílias em situação de vulnerabilidade (critérios do CadÚnico) |
| **ODS 4**: Educação de Qualidade | Capacitação profissional gratuita, com horas de formação registradas |
| **ODS 5**: Igualdade de Gênero | Foco na autonomia econômica e na inserção produtiva de mulheres |
| **ODS 8**: Trabalho Decente | Formalização e fortalecimento do trabalho no mercado pet (referências da PNAD Contínua/IBGE) |

O painel também calcula o **retorno social sobre o investimento (sROI)** segundo as diretrizes da Social Value International. Ele estima o valor social da formação e do auxílio a partir de parâmetros públicos, como o salário mínimo vigente e o custo-hora de educação do FNDE/MEC.

## Módulos

| Módulo | Caminho | O que faz |
|---|---|---|
| **Painel da Aluna** | `index.html`, `script.js`, `style.css` | Login por CPF, jornada com XP, badges e saldo de "Arrasas", ranking, quizzes, vídeos e resgate de recompensas, com confetes nas conquistas |
| **Painel de Impacto (gestão)** | `dash _gestao/` | Dashboard protegido por PIN com indicadores gerais, socioeconômicos e de impacto, mapa de calor das alunas (Leaflet), gestão de eventos e lista de presença, e exportação em PDF |
| **Mapeamento** | `mapeamento/` | Formulário de mapeamento socioeconômico das alunas |
| **Profissão Pet Store** | `pet_store/` | Loja de recompensas, com acesso restrito a alunas cadastradas |
| **Widget Circle.so** | `widget/` | Formulário do Caramelo e motor do ecossistema, compilados num único snippet para colar na comunidade |

## Arquitetura

```
 Circle.so (comunidade) ──┐
                          ├──►  Páginas na Vercel  ──►  Google Apps Script (doGet)  ──►  Google Sheets
 Navegador da aluna ──────┘     (HTML/CSS/JS)            backend/*.gs                     community_members, Log, ...
```

- **`backend/doGet.gs`**: backend principal (v6.0). Lê e grava na planilha via `SpreadsheetApp`, com ações como `widget`, `logAcertoQuiz` e `updateNotif`.
- **`backend/doGetWidget.gs`**: endpoint leve para o widget, com cache (`CacheService`) e detecção de novas conquistas.
- **`dash _gestao/doGet.gs`**: backend do painel de gestão.
- As páginas falam com o Apps Script por JSONP/fetch.

### Planilha

As abas principais são:

- **`community_members`**: nome, e-mail, foto, CPF, Arrasas, badge, notificações e XP de cada aluna.
- **`Log`**: histórico de pontos e ações (data, tipo, CPF, e-mail, pontos, descrição).

O mapeamento das colunas fica no objeto `CONFIG` em `backend/doGet.gs`.

## Tecnologias

- HTML, CSS e JavaScript (sem framework)
- [Tailwind CSS](https://tailwindcss.com) (CDN) no mapeamento e na loja
- [Chart.js](https://www.chartjs.org), [Leaflet](https://leafletjs.com) + MarkerCluster, [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) e [canvas-confetti](https://github.com/catdad/canvas-confetti)
- Google Apps Script + Google Sheets
- Vercel (hospedagem) e GitHub Actions (build do widget)

## Como rodar localmente

São páginas estáticas, então basta servir a pasta:

```bash
npx serve .
# ou
python -m http.server 8000
```

Depois abra `http://localhost:8000` (painel da aluna), `/dash _gestao/`, `/mapeamento/` ou `/pet_store/`.

> Os dados vêm do Apps Script publicado. Para usar outra planilha, publique os arquivos `.gs` como **App da Web** num projeto do Apps Script e troque as URLs `script.google.com/macros/s/...` no frontend.

### Configuração do backend (Apps Script)

Nenhum identificador ou segredo fica no código. Em cada projeto do Apps Script, vá em **Configurações do projeto → Propriedades do script** e defina:

| Propriedade | Usada em | Descrição |
|---|---|---|
| `SS_ID` | todos os `.gs` | ID da planilha do Google Sheets |
| `GEMINI_API_KEY` | `backend/doGet.gs` | Chave da API do Gemini (gera o quiz diário) |

Na aba **`Config`** da planilha, defina a linha `ADMIN_PIN` com o PIN do Painel de Impacto. Sem ela, ninguém consegue acessar o painel.

## Widget do Circle.so

O widget é escrito em módulos dentro de `widget/` e compilado num único arquivo HTML com `<style>` e `<script>`, pronto para colar num bloco de código do Circle.so:

```bash
node build.js
# gera widget/dist-circle-snippet.html
```

O workflow `.github/workflows/compile-widget.yml` roda esse build sozinho a cada push na `main` que altere a pasta `widget/` e faz o commit do arquivo gerado.

## Deploy

O projeto é publicado na Vercel. O `vercel.json` define um `Content-Security-Policy` com `frame-ancestors` que permite embutir as páginas apenas no próprio domínio, no `circle.so` e em `*.aprenderecuidar.com.br`.

## Estrutura

```
.
├── index.html, script.js, style.css   # Painel da Aluna
├── dash _gestao/                      # Painel de Impacto (gestão)
├── mapeamento/                        # Formulário de mapeamento
├── pet_store/                         # Loja de recompensas
├── widget/                            # Fontes do widget Circle.so
├── backend/                           # Google Apps Script
├── assets/                            # Vídeos e mídias
├── build.js                           # Compilador do widget
└── vercel.json                        # Headers de segurança
```

---

<div align="center">

Feito com 💜 para a Rocinha · **Instituto Impacto Criativo** · FAPERJ 2026

</div>
