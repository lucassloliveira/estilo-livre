const fs = require('fs');
const { execSync } = require('child_process');

// 1. Cria as pastas de saída (se já existirem, não faz nada)
fs.mkdirSync('dist/css', { recursive: true });
fs.mkdirSync('dist/img', { recursive: true });

// 2. Copia as imagens
for (const arquivo of fs.readdirSync('img')) {
    fs.copyFileSync(`img/${arquivo}`, `dist/img/${arquivo}`);
}

// 3. Minifica o HTML e o CSS
execSync('html-minifier-terser --collapse-whitespace --remove-comments -o dist/index.html index.html', { stdio: 'inherit' });
execSync('cleancss -o dist/css/style.css css/style.css', { stdio: 'inherit' });