
'use client';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDespesas } from '@/store/slices/despesaSlice';
import { RootState, AppDispatch } from '@/store';

export default function DespesasPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { itens, loading, error, totalElements, totalPages } = useSelector((s: RootState) => s.despesa);

  useEffect(() => { dispatch(fetchDespesas({ page: 0, size: 10 })); }, [dispatch]);

  return (
    <main>
      <h1>Despesas</h1>
      {loading && <p>Carregando...</p>}
      {error && <p style={{color: 'red'}}>{error}</p>}
      <p>Total: {totalElements} | Páginas: {totalPages}</p>
      <ul>
        {itens.map((d: any) => (
          <li key={d.id}>{d.numeroProtocolo} - {d.credor} - R$ {d.valor}</li>
        ))}
      </ul>
    </main>
  );
}
