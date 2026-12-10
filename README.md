# 🍣 Nami Sushi Bar — MVP

![Status](https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-Django-092E20?style=for-the-badge&logo=django&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

> **Projeto Final — Engenharia de Software (UNIUBE)**  
> **Professor:** Clenio Silva  
> **Objetivo:** Desenvolvimento de um Produto Mínimo Viável (MVP) de cardápio digital e pedidos online para o **Nami Sushi Bar**, aplicando práticas de levantamento de requisitos, metodologias ágeis, prototipação, modelagem UML, arquitetura em camadas e versionamento colaborativo.

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades do MVP](#-funcionalidades-do-mvp)
- [Arquitetura e Estrutura de Pastas](#-arquitetura-e-estrutura-de-pastas)
- [Como Executar o Projeto](#-como-executar-o-projeto)
- [Fluxo de Versionamento (Git Flow)](#-fluxo-de-versionamento-git-flow)

---

## 🎯 Sobre o Projeto

O **Nami Sushi Bar** é uma aplicação web desenvolvida para modernizar o atendimento e a visualização do cardápio de um restaurante de culinária japonesa. A plataforma permite que os clientes naveguem pelas categorias de produtos, consultem detalhes e valores, adicionem itens ao carrinho e gerenciem suas informações de entrega de forma simples e responsiva.

---

## ✨ Funcionalidades do MVP

- [x] **Catálogo por Categorias:** Navegação dedicada para Comidas (`index.html`), Combos (`combos.html`), Bebidas (`bebidas.html`) e Molhos (`molhos.html`).
- [x] **Detalhes do Produto:** Visualização individual de cada item (`produto.html`) com descrição, imagem e preço.
- [x] **Carrinho de Compras:** Adição, visualização e gerenciamento de itens selecionados (`carrinho.html`).
- [x] **Perfil do Cliente:** Área para visualização e edição de dados básicos e endereço de entrega (`perfil.html`).
- [x] **API & Backend Django:** Estrutura modular preparada com roteamento de API (`api_router`) e gerenciamento de cardápio (`cardapio`).

---

## 🗂️ Arquitetura e Estrutura de Pastas

O projeto segue a separação de responsabilidades entre **Frontend** (interface e interatividade) e **Backend** (arquitetura MVT/MVC com Django):

```text
projeto-nami-sushi-bar/
├── apps/                  # Aplicações do backend Django
│   ├── api_router/        # Configuração e rotas da API
│   └── cardapio/          # Regras de negócio e modelos do cardápio
├── config/                # Configurações globais do projeto Django (settings, urls, wsgi/asgi)
├── frontend/              # Camada de apresentação (Interface Web)
│   ├── src/
│   │   ├── img/           # Imagens dos produtos e identidade visual
│   │   ├── js/            # Lógica de interação e carrinho (app.js)
│   │   └── style/         # Estilização responsiva (style.css)
│   ├── index.html         # Página inicial / Comidas
│   ├── combos.html        # Página de Combos
│   ├── bebidas.html       # Página de Bebidas
│   ├── molhos.html        # Página de Molhos
│   ├── produto.html       # Detalhes do produto
│   ├── carrinho.html      # Carrinho de compras
│   └── perfil.html        # Perfil do usuário
├── .gitignore             # Arquivos ignorados pelo controle de versão
├── manage.py              # Utilitário de linha de comando do Django
└── README.md              # Documentação do projeto