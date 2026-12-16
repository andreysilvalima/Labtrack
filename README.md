# LabTrack

Aplicação web simples para controlar equipamentos de laboratório — câmeras, roteadores e ONTs — durante teste e restauração. A ideia veio da minha rotina de laboratório: saber o que chegou, o que está em restauração, o que foi aprovado e o que foi reprovado, sem depender de planilha solta.

## O que ela faz

- Cadastra equipamento com tipo, modelo, número de série, status e observação
- Mostra um resumo: total, aguardando teste, em restauração e aprovados
- Busca por modelo ou número de série e filtra por status
- Permite mudar o status e excluir um equipamento
- Salva os dados no navegador (`localStorage`), sem servidor
- Exporta a lista em CSV (abre no Excel)

## Tecnologias

HTML, CSS e JavaScript puro — sem bibliotecas e sem etapa de build. É só abrir o `index.html` no navegador.

## Como rodar

1. Baixe ou clone este repositório
2. Abra o arquivo `index.html` no navegador

## Como o código está organizado

- `index.html` — estrutura da página: resumo, formulário de cadastro e lista
- `styles.css` — visual, com variáveis de cor no `:root` e layout responsivo
- `app.js` — toda a lógica: carregar/salvar no `localStorage`, filtrar, renderizar a lista e exportar o CSV

Decisões que valem comentar numa entrevista:

- **Sem framework de propósito**: o objetivo era praticar a base (DOM, eventos, arrays) antes de pular para React.
- **Escape de texto ao renderizar** (`escapar()` no `app.js`): o que o usuário digita vira texto, nunca HTML — proteção básica contra XSS.
- **CSV com `;` e BOM UTF-8**: é o formato que o Excel em português abre sem quebrar acentos nem colunas.

## Próximos passos que quero fazer

- [ ] Editar um equipamento já cadastrado (hoje só dá para mudar o status)
- [ ] Registrar a data de entrada e de cada mudança de status (histórico)
- [ ] Recriar a mesma tela em React, com componentes
- [ ] Trocar o `localStorage` por uma API simples em Node.js

## Autor

Andrey Silva Lima — formado em Análise e Desenvolvimento de Sistemas (Universidade São Judas Tadeu, 2026), auxiliar de laboratório com experiência em configuração e restauração de câmeras, roteadores e ONTs. Base em JavaScript, Node.js, React, Python e C#.

LinkedIn: https://www.linkedin.com/in/andrey-lima-53b806298
