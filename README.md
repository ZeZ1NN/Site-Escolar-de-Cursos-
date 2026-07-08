# 🎓 Site Escolar de Cursos

Site institucional (landing page) para uma **escola técnica de cursos profissionalizantes**, feito com **HTML, CSS e JavaScript puro** — sem frameworks e sem build. É só abrir no navegador. Apresenta a escola, lista os cursos, mostra estrutura/resultados e leva o interessado direto para o WhatsApp para se matricular.

> ℹ️ **Versão de demonstração com dados genéricos.** Nome da instituição ("Instituto Modelo"), logo, endereço, telefones, redes sociais, fotos e vídeo são **fictícios/placeholder**, apenas para demonstrar o layout e as funcionalidades. Nenhum dado real de escola ou de aluno está incluído. Edite os arquivos `.html` para colocar as informações da sua escola.

![HTML5](https://img.shields.io/badge/HTML5-e34f26) ![CSS3](https://img.shields.io/badge/CSS3-1572b6) ![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e)

---

## ✨ Funcionalidades

- 🏠 **Página inicial** com hero, carrossel de fotos automático, seções de estrutura, resultados e contato.
- 📚 **Catálogo de cursos** — 11 cursos, cada um com sua própria página de detalhes (valor, horários, carga horária e descrição).
- 💬 **Botões de WhatsApp** — CTA "Matricule-se" e botões flutuantes de Instagram, Facebook e WhatsApp em todas as páginas.
- 📝 **Formulário de interesse** — ao enviar, monta uma mensagem e abre o WhatsApp já com o nome e o curso escolhidos.
- 🎬 **Animações ao rolar** — elementos aparecem suavemente via `IntersectionObserver`, e um vídeo institucional em destaque.
- 📱 **Responsivo** — layout adaptado para desktop, tablet e celular.
- ⚡ **Zero dependências** — HTML/CSS/JS puro; só usa Google Fonts (Fraunces + Sora) via CDN.

---

## 📚 Cursos incluídos

Mecânica Básica Industrial · Técnico em Mecânica · Aprendiz de Mecânica Industrial · Soldador Industrial · Informática · Assistente ADM · Assistente de Logística · Assistente de Qualidade · Operador de Empilhadeira · Programador de CNC · Elétrica Industrial e Automação — além de um card para uma plataforma de **cursos EAD**.

---

## 🗂️ Estrutura do projeto

```
.
├── index.html                    # Página principal
├── styles.css                    # Todo o estilo do site
├── script.js                     # Carrossel, animações e formulário → WhatsApp
├── logo.png                      # Logo (placeholder)
├── <curso>.html                  # 11 páginas de curso (ex.: tecnico-mecanica.html)
├── *.png                         # Imagens/cartões dos cursos (placeholders)
├── alunos *.jpg                  # Imagens do carrossel do hero (placeholders)
└── video alunos.mp4              # Vídeo institucional (placeholder)
```

---

## 🚀 Como usar

Por ser um site estático, basta abrir o `index.html` no navegador — não precisa instalar nada.

Para servir localmente (recomendado, evita bloqueios de alguns navegadores com vídeo/arquivos locais):

```bash
# com Python
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

### Publicar no GitHub Pages
1. No repositório, vá em **Settings → Pages**.
2. Em *Source*, selecione a branch `main` e a pasta `/ (root)`.
3. Salve — em alguns minutos o site fica no ar em `https://SEU-USUARIO.github.io/<repositorio>/`.

---

## ⚙️ Personalização

- **Nome, endereço, telefones e redes sociais** → estão no topo (header), no rodapé e nos botões flutuantes de cada arquivo `.html`. Procure por "Instituto Modelo", "RUA EXEMPLO", os links `wa.me/...`, `instagram.com/...` e `facebook.com/...` e troque pelos dados reais.
- **Número do WhatsApp do formulário** → em `script.js` (variável da URL `wa.me`).
- **Cursos, valores e horários** → cada página `<curso>.html`.
- **Cores e fontes** → variáveis no início do `styles.css` (`--primary`, `--accent`, etc.).
- **Logo, imagens e vídeo** → substitua os arquivos mantendo os mesmos nomes.

---

## 📄 Licença

Projeto disponibilizado para fins de estudo e portfólio.
