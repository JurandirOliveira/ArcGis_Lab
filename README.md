# ArcGIS Lab

> Laboratório prático para estudo da arquitetura do ecossistema ArcGIS através de experimentos independentes.

---

## 📖 Sobre o projeto

O **ArcGIS Lab** foi criado para documentar minha jornada de aprendizado sobre o ecossistema ArcGIS, explorando desde os conceitos fundamentais até recursos avançados utilizados em ambientes corporativos.

Diferentemente de um projeto tradicional focado apenas em desenvolvimento, este repositório funciona como uma coleção de laboratórios independentes, onde cada experimento aborda um único conceito da plataforma.

O principal objetivo não é apenas aprender a utilizar o ArcGIS Maps SDK for JavaScript, mas compreender toda a arquitetura que envolve a criação, publicação, compartilhamento e consumo de dados geográficos.

---

## 🎯 Objetivos

- Compreender a arquitetura do ecossistema ArcGIS.
- Explorar os principais componentes da plataforma ESRI.
- Entender o ciclo de vida de um dado geográfico.
- Documentar conceitos, boas práticas e decisões arquiteturais.
- Criar pequenos laboratórios independentes e reutilizáveis.
- Relacionar cada recurso com cenários reais encontrados em ambientes corporativos.

---

# Filosofia do projeto

Todo laboratório segue cinco princípios fundamentais.

## 1. Um conceito por laboratório

Cada experimento aborda apenas um recurso ou conceito do ArcGIS.

O objetivo é manter os laboratórios pequenos, objetivos e fáceis de compreender.

---

## 2. Independência

Todos os laboratórios podem ser estudados individualmente.

Não é necessário executar todos os exemplos para compreender um determinado recurso.

---

## 3. Código mínimo

O foco do projeto é compreender a arquitetura da plataforma ArcGIS.

O código JavaScript existe apenas para demonstrar o funcionamento dos conceitos estudados.

---

## 4. Cenário corporativo

Cada laboratório procura responder à seguinte pergunta:

> Como este recurso é utilizado em ambientes corporativos, como órgãos públicos e grandes organizações?

---

## 5. Documentação em primeiro lugar

Todo laboratório documenta:

- problema que o recurso resolve;
- conceitos fundamentais;
- arquitetura;
- implementação;
- boas práticas;
- limitações;
- aplicações reais.

---

# Estrutura do projeto

```text
ArcGIS-Lab
│
├── README.md
│
├── docs
│   ├── arquitetura.md
│   ├── glossario.md
│   └── roadmap.md
│
└── labs
    ├── lab-01-anatomia-feature-service
    ├── lab-02-feature-layer
    ├── lab-03-query
    ├── lab-04-renderers
    ├── lab-05-labels
    ├── lab-06-domains
    ├── lab-07-editing
    └── ...
```

---

# Roadmap

## Módulo 1 — Fundamentos dos Serviços ArcGIS

| Status | Laboratório |
|---------|-------------|
| 🚧 | Lab 01 — Anatomia de um Feature Service |
| ⬜ | Lab 02 — FeatureLayer |
| ⬜ | Lab 03 — Query |
| ⬜ | Lab 04 — Popup |
| ⬜ | Lab 05 — Renderers |
| ⬜ | Lab 06 — Labels |

---

## Módulo 2 — Camadas

| Status | Laboratório |
|---------|-------------|
| ⬜ | MapServer |
| ⬜ | TileLayer |
| ⬜ | VectorTileLayer |
| ⬜ | ImageryLayer |

---

## Módulo 3 — Modelagem de Dados

| Status | Laboratório |
|---------|-------------|
| ⬜ | Domains |
| ⬜ | Relationship Classes |
| ⬜ | Attachments |
| ⬜ | Editing |
| ⬜ | Apply Edits |

---

## Módulo 4 — Plataforma ArcGIS

| Status | Laboratório |
|---------|-------------|
| ⬜ | ArcGIS Online |
| ⬜ | ArcGIS Enterprise |
| ⬜ | Portal |
| ⬜ | Authentication |

---

## Módulo 5 — Performance

| Status | Laboratório |
|---------|-------------|
| ⬜ | Escalas |
| ⬜ | Cache |
| ⬜ | Clustering |
| ⬜ | Generalização |
| ⬜ | Performance em aplicações GIS |

---

# Como estudar este repositório

Cada laboratório segue exatamente a mesma estrutura.

```
Introdução

↓

Conceitos

↓

Exploração

↓

Implementação

↓

Análise

↓

Aplicação em ambiente corporativo

↓

Conclusões
```

Essa padronização facilita tanto o aprendizado quanto futuras consultas.

---

# Público-alvo

Este projeto é direcionado para:

- Desenvolvedores Front-end;
- Desenvolvedores Full Stack;
- Profissionais de TI iniciando no ecossistema ArcGIS;
- Analistas GIS interessados na arquitetura da plataforma;
- Equipes de órgãos públicos que utilizam soluções ESRI.

---

# Tecnologias

- HTML5
- CSS3
- JavaScript (ES6+)
- ArcGIS Maps SDK for JavaScript
- ArcGIS REST API

---

# Diferenciais deste projeto

Ao contrário da maioria dos materiais disponíveis, este repositório procura explicar primeiro **o motivo da existência de cada componente da plataforma** e somente depois sua implementação.

A proposta é compreender:

- por que determinado recurso foi criado;
- qual problema ele resolve;
- quando deve ser utilizado;
- quando não deve ser utilizado;
- como ele se encaixa na arquitetura completa do ecossistema ArcGIS.

---

# Autor

Projeto desenvolvido como laboratório de estudos sobre ArcGIS e Arquitetura de Sistemas de Informação Geográfica (SIG), documentando uma jornada prática de aprendizado baseada em experimentos independentes.