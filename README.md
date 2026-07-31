# 🏠 HabitaInvest

O **HabitaInvest** é um simulador financeiro interativo desenvolvido com **React**, **TypeScript** e **Tailwind CSS**, criado para ajudar na tomada de decisão entre **comprar um imóvel financiado** ou **alugar e investir a diferença**. O projeto oferece simulações detalhadas de financiamento (SAC e Price), investimentos com juros compostos e uma comparação lado a lado dos cenários.

Este projeto foi desenvolvido como parte dos meus estudos em React e TypeScript, explorando Context API, componentização, cálculos financeiros, gráficos interativos e arquitetura de projeto modular.

---

## ✨ Funcionalidades

- 🏦 Simulação de financiamento imobiliário (SAC e Price)
- 📊 Cálculo de juros compostos para investimentos
- ⚖️ Comparador: Comprar vs. Alugar e Investir
- 📈 Gráfico interativo de evolução patrimonial
- 🏷️ Veredito financeiro automático com diferença de patrimônio
- 📋 Tabelas detalhadas de evolução mensal e anual
- 🔢 Validação de formulários em tempo real
- 📱 Interface responsiva e Mobile First
- 🌙 Design dark mode com glassmorphism

---

## 🛠️ Tecnologias utilizadas

- React 19
- TypeScript 6
- Tailwind CSS 4
- Vite 8
- Recharts
- React Router DOM
- Vitest
- ESLint + Prettier

---

## 🚀 Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/vitorfelipedev/habitainvest.git
```

### 2. Acesse a pasta do projeto

```bash
cd habitainvest
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute o projeto

```bash
npm run dev
```

O Vite iniciará o servidor de desenvolvimento em `http://localhost:3250`.

---

## 📜 Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com Vite |
| `npm run build` | Compila TypeScript e gera a versão de produção |
| `npm run preview` | Visualiza a build de produção localmente |
| `npm run test` | Executa os testes unitários com Vitest |
| `npm run lint` | Executa o ESLint para verificar o código |

---

## 🧪 Testes

O projeto possui **51 testes unitários** cobrindo as funções financeiras críticas:

| Módulo | Testes |
| --- | --- |
| Financiamento SAC | 6 |
| Financiamento Price | 6 |
| Juros Compostos | 8 |
| Comparador Comprar vs. Alugar | 9 |
| Resumo do Financiamento | 5 |
| Resumo do Investimento | 5 |
| Taxa Mensal de Juros | 5 |
| Valorização Imobiliária | 1 |
| Ajuste de Inflação | 1 |
| Formatação de Moeda | 5 |

```bash
npm run test
```

---

## 🏗️ Estrutura do projeto

```
src/
├── components/
│   ├── comparison/      # Página de comparação (formulário, gráfico, tabela, veredito)
│   ├── financing/       # Página de financiamento (formulário, resumo, tabela)
│   ├── investment/      # Página de investimento (formulário, resumo, tabela)
│   └── ui/              # Componentes reutilizáveis (Input, TabNav, ToggleGroup)
├── contexts/            # Context API (Financing, Investment, Comparison)
├── core/
│   ├── comparison/      # Lógica de comparação comprar vs. alugar
│   ├── financing/       # Cálculos SAC, Price e resumo
│   ├── investment/      # Cálculo de juros compostos e resumo
│   └── utils/           # Utilitários (taxa mensal, valorização, inflação)
├── types/               # Interfaces e tipos TypeScript
└── utils/               # Utilitários gerais (formatação de moeda)
```

---

## 👨‍💻 Autor

**Vitor Felipe**

- 💼 Desenvolvedor Frontend
- GitHub: https://github.com/vitorfelipedev
- LinkedIn: https://www.linkedin.com/in/vitor-felipe-733892245/

---

> Projeto desenvolvido para fins de estudo e aprendizado em React, TypeScript e cálculos financeiros.
