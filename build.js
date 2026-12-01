const fs = require('fs');
const path = require('path');

// Caminhos dos arquivos modulares dentro da pasta widget
const cssPath = path.join(__dirname, 'widget', 'styles.css');
const formJsPath = path.join(__dirname, 'widget', 'caramelo-form1.js');
const ecosystemJsPath = path.join(__dirname, 'widget', 'main-ecosystem1.js');
const outputPath = path.join(__dirname, 'widget', 'dist-circle-snippet.html');

try {
    console.log("🐾 Iniciando compilação automática do Ecossistema Profissão Pet...");

    const cssContent = fs.readFileSync(cssPath, 'utf8');
    const formJsContent = fs.readFileSync(formJsPath, 'utf8');
    const ecosystemJsContent = fs.readFileSync(ecosystemJsPath, 'utf8');

    const finalSnippet = `<!-- Bloco Unificado Compilado - Ecossistema Profissão Pet -->
<style>
${cssContent}
</style>

<script>
(function() {
    if (document.getElementById("pet-architecture-loaded")) return;

    var marker = document.createElement('div');
    marker.id = "pet-architecture-loaded";
    document.head.appendChild(marker);

    // Módulo: Formulário do Caramelo
    ${formJsContent}

    // Módulo: Motor Principal e Validações
    ${ecosystemJsContent}
})();
</script>`;

    fs.writeFileSync(outputPath, finalSnippet, 'utf8');
    console.log("✅ Compilação concluída! Arquivo gerado em: widget/dist-circle-snippet.html");

} catch (error) {
    console.error("❌ Erro ao compilar:", error.message);
    process.exit(1);
}
