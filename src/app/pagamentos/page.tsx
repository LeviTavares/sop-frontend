
'use client';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPagamentos } from '@/store/slices/pagamentoSlice';
import { RootState, AppDispatch } from '@/store';

export default function PagamentosPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { itens, loading, error, totalElements, totalPages } = useSelector((s: RootState) => s.pagamento);

  useEffect(() => { dispatch(fetchPagamentos({ page: 0, size: 10 })); }, [dispatch]);

  return (
    <main>
      <h1>Pagamentos</h1>
      {loading && <p>Carregando...</p>}
      {error && <p style={{color: 'red'}}>{error}</p>}
      <p>Total: {totalElements} | Páginas: {totalPages}</p>
      <ul>
        {itens.map((p: any) => (
          <li key={p.id}>{p.numeroPagamento} - R$ {p.valor}</li>
        ))}
      </ul>
    </main>
  );
}
