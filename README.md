# ⌨️ Missão Acessibilidade: Skip Link & Keyboard Focus

Este projeto faz parte de um desafio técnico focado em **Acessibilidade Web (A11y)** e **UX Design**. O objetivo foi implementar uma navegação por teclado fluida, garantindo que usuários que dependem de tecnologias assistivas ou teclados tenham uma experiência tão elegante quanto quem utiliza o mouse.

![Preview do Projeto](assets/img/image.png)

## 🎯 O Desafio

Implementar recursos críticos de acessibilidade que são frequentemente negligenciados em aplicações modernas:

1. **Skip Link**: Um atalho oculto que permite pular a navegação repetitiva (menus/headers).
2. **Gerenciamento de Foco**: Controle programático do foco para garantir que a navegação não se perca após ações de pulo.
3. **Indicador Visual (`:focus-visible`)**: Destaque claro e estético para elementos focados via teclado.

## 🛠️ Tecnologias Utilizadas

* **HTML5 Semântico**
* **Tailwind CSS**: Estilização moderna e responsiva via CDN.
* **JavaScript Vanilla**: Lógica de manipulação de foco (`focus()`).

## 🧠 Conceitos Aplicados (Nível Técnico)

### 1. Skip Navigation Link

Implementei um link posicionado de forma absoluta que permanece fora da tela (`-translate-y-20`). Ele só se torna visível quando recebe foco via `Tab`. Isso limpa a interface para usuários visuais enquanto provê utilidade real para quem precisa.

### 2. Atributo `tabindex="-1"`

O container principal (`<main>`) recebeu `tabindex="-1"`. Isso é fundamental porque:
* Permite que o elemento receba foco via JavaScript (`element.focus()`).
* Impede que ele seja um ponto de parada extra na navegação por teclado padrão, mantendo o fluxo natural.

### 3. A Pseudo-classe `:focus-visible`

Diferente do `:focus` padrão, o `:focus-visible` só aplica o anel de destaque quando o navegador detecta que a entrada vem de um teclado. Isso evita o "contorno azul" indesejado em cliques de mouse, mantendo o design limpo sem sacrificar a acessibilidade.

---

## 💻 Como visualizar

1. Clone o repositório:

   ```bash
   git clone https://github.com/Alicia-Alexia/skip_link_foco_teclado.git

2. Abra o arquivo index.html no seu navegador.

## 🔗 Deploy

O projeto está disponível online através do GitHub Pages:

[[github pages](https://alicia-alexia.github.io/skip_link_foco_teclado)]

---

## 📂 Estrutura de Arquivos

A estrutura foi pensada para projetos estáticos, mantendo a raiz limpa e os recursos organizados:

/skip_link_foco_teclado

    │
    ├── assets/              <-- Pasta principal de recursos
    │   ├── js/              <-- Pasta específica para Scripts
    │   │   └── script.js
    │   │
    │   │
    │   └── img/ 
    |        └── image.png     
    │
    ├── index.html           
    └── README.md         <-- Documentação

---

## 🤝 Autor

Desenvolvido por Alicia como parte de estudos em Frontend Development.
