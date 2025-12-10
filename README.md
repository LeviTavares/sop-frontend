
# SOP - Front-end (Next.js)

Aplicação front-end para o controle financeiro (Despesa, Empenho, Pagamento).

## Tecnologias
- Next.js
- Axios
- Redux (@reduxjs/toolkit + react-redux)
- TypeScript

## Executando
```bash
npm install
npm run dev
```

Defina a URL da API via variável de ambiente:
```bash
export NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

## Paginação e Filtros
Os endpoints suportam `page`, `size` e filtros:
- **Despesas:** `tipoDespesa`, `credor`, `numeroProtocolo`, `dataInicio`, `dataFim` (datas em `dd/MM/yyyy`).
- **Empenhos:** `despesaId`, `numeroEmpenho`, `dataInicio`, `dataFim`.
- **Pagamentos:** `empenhoId`, `numeroPagamento`, `dataInicio`, `dataFim`.

## Estrutura
```
src/
  app/
    page.tsx
    despesas/page.tsx
    empenhos/page.tsx
    pagamentos/page.tsx
  store/
    index.ts
    slices/
      despesaSlice.ts
      empenhoSlice.ts
      pagamentoSlice.ts
  services/axios.ts
```
