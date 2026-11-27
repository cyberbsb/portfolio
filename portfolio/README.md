# Portfólio de Natanael Ribeiro da Cruz

Site estático feito com HTML, CSS, JavaScript e Bootstrap 5 (via CDN).

## Estrutura

```
portfolio/
├── index.html          página única com todas as seções
├── css/
│   └── style.css       estilos próprios (cores, tipografia, layout)
├── js/
│   └── main.js         demonstração da rotina de Kaprekar e ano do rodapé
└── imagens/
    ├── favicon.svg
    ├── foto-perfil.svg       troque pela sua foto
    ├── projeto-kaprekar.svg
    ├── projeto-algoritmos.svg
    └── projeto-calculadora.svg
```

## Como abrir

Dê dois cliques em `index.html`. É preciso internet para carregar Bootstrap e as fontes.

## Como personalizar

- **Foto:** coloque `foto.jpg` em `imagens/` e, no `index.html`, troque `imagens/foto-perfil.svg` por `imagens/foto.jpg`.
- **Projetos:** edite os textos dentro de `<section id="projetos">`.
- **Cores:** altere as variáveis no começo de `css/style.css`.
- **Publicar:** envie a pasta para um repositório no GitHub e ative o GitHub Pages.
