# Melany R. | Designer de Unhas — Versão Express (Alta Conversão)

Versão refatorada e otimizada com foco em **leitura ultra rápida, praticidade e conversão direta no celular**. 

---

## ⚡ O que mudou nesta versão

1. **Estrutura Enxuta (Fluxo de 3 telas):**
   - **1º Topo (`#hero`):** Imagem de destaque, badge de João Pessoa - PB (Rangel), título, botões de ação e 3 bullet points escaneáveis (`⚡ Técnica Molde F1`, `💎 Dura +25 dias`, `🛡️ Saúde da unha natural`).
   - **2º Galeria de Trabalhos (`#galeria`):** Logo abaixo do hero com filtros dinâmicos, fotos reais do Instagram `@melanyrnails`, lightbox com zoom e botão *"Quero esse modelo"*.
   - **3º Tabela de Valores Clicável (`#valores`):** Cada linha de procedimento é um botão interativo que abre o WhatsApp diretamente com a mensagem pré-preenchida do procedimento desejado.
   - **4º FAQ Enxuto (`#faq`):** 4 dúvidas essenciais com respostas de no máximo 2 linhas.
   - **5º Rodapé (`#contato`):** Sem rascunhos, contendo formas de pagamento aceitas, localização no bairro Rangel, contatos e mapa.

2. **Menu de Navegação:**
   - Contém apenas as abas essenciais: *Início, Galeria, Valores, Dúvidas e Contato*.

3. **Limpeza de Rascunhos:**
   - Removidos completamente os placeholders `[R$ confirmar valores vigentes]` e `[confirmar nome do estúdio]`.

---

## 📁 Estrutura de Pastas

```text
melany-nails-express/
│
├── index.html                  # HTML5 semântico de alta performance
├── css/
│   └── style.css               # Estilos com design system nude, dourado e itens clicáveis
├── js/
│   └── main.js                 # Scripts de navegação, Lightbox, filtros e Accordion
├── images/                     # Fotos reais em alta resolução do Instagram @melanyrnails
│   ├── hero-banner.jpg
│   ├── melany-foto.jpg
│   ├── og-image.jpg
│   └── trabalho-01.jpg a 09.jpg
└── README.md
```

---

## 🚀 Como Rodar e Hospedar

```bash
# Rodar localmente
npx serve .

# Deploy na Vercel
vercel --prod
```
