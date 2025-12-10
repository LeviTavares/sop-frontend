
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '@/services/axios';

export const fetchPagamentos = createAsyncThunk('pagamento/fetch', async (params: { page?: number; size?: number; empenhoId?: number; numeroPagamento?: string; dataInicio?: string; dataFim?: string } = {}) => {
  const { page = 0, size = 20, ...filters } = params;
  const { data } = await api.get('/pagamentos', { params: { page, size, ...filters } });
  return data;
});

const slice = createSlice({
  name: 'pagamento',
  initialState: { itens: [] as any[], totalElements: 0, totalPages: 0, page: 0, size: 20, loading: false, error: null as string | null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPagamentos.pending, (state) => { state.loading = true; })
      .addCase(fetchPagamentos.fulfilled, (state, action) => {
        state.loading = false;
        state.itens = action.payload.content || [];
        state.totalElements = action.payload.totalElements || 0;
        state.totalPages = action.payload.totalPages || 0;
      })
      .addCase(fetchPagamentos.rejected, (state, action) => { state.loading = false; state.error = action.error.message || 'Erro ao buscar pagamentos'; });
  }
});

export default slice.reducer;
