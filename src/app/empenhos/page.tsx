
'use client';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEmpenhos } from '@/store/slices/empenhoSlice';
import { RootState, AppDispatch } from '@/store';

export default function EmpenhosPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { itens, loading, error, totalElements, totalPages } = useSelector((s: RootState) => s.empenho);

  useEffect(() => { dispatch(fetchEmpenhos({ page: 0, size: 10 })); }, [dispatch]);

  return (
    <main>
      <h1>Empenhos</h1>
      {loading && <p>Carregando...</p>}
      {error && <p style={{color: 'red'}}>{error}</p>}
      <p>Total: {totalElements} | Páginas: {totalPages}</p>
      <ul>
        {itens.map((e: any) => (
          <li key={e.id}>{e.numeroEmpenho} - R$ {e.valor}</li>
        ))}
      </ul>
    </main>
  );
}
