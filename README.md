# MuseDelas — Museu Virtual de Mulheres na Ciência

## Como executar
Abra `index.html` em um navegador moderno. O projeto usa HTML, CSS e JavaScript sem dependências de instalação.

## O que há no projeto
- Página inicial com seis salas de exposição e 36 pesquisadoras.
- Seis páginas temáticas completas: Física e Química; Matemática e Computação; Biologia e Medicina; Astronomia e Espaço; Ciência no Brasil; Inovação e Descobertas.
- Página de bibliografia com fontes organizadas por pesquisadora.
- Seletor Português / English e preferências de tema, tamanho do texto e tipografia.
- Preferências mantidas no navegador por meio de `localStorage`.

## Arquivos principais
- `index.html`: início do museu.
- `content.js`: conteúdo bilíngue das salas e perfis.
- `script.js`: salas interativas da página inicial.
- `room-page.js`: renderização das seis páginas temáticas.
- `bibliography.js`: lista de referências.
- `site.js`: idioma, preferências e carregamento de imagens.
- `style.css`: identidade visual e regras responsivas.

As imagens são carregadas de Wikimedia Commons ou consultadas por nome na API da Wikipédia quando não há uma imagem direta; é necessário acesso à internet para esses recursos e para as fontes externas.
