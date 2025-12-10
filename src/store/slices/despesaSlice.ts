
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '@/services/axios';

export const fetchDespesas = createAsyncThunk('despesa/fetch', async (params: { page?: number; size?: number; tipoDespesa?: string; credor?: string; numeroProtocolo?: string; dataInicio?: string; dataFim?: string } = {}) => {
  const { page = 0, size = 20, ...filters } = params;
  const { data } = await api.get('/despesas', { params: { page, size, ...filters } });
  return data;
});

const slice = createSlice({
  name: 'despesa',
  initialState: { itens: [] as any[], totalElements: 0, totalPages: 0, page: 0, size: 20, loading: false, error: null as string | null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDespesas.pending, (state) => { state.loading = true; })
      .addCase(fetchDespesas.fulfilled, (state, action) => {
        state.loading = false;
        state.itens = action.payload.content || [];
        state.totalElements = action.payload.totalElements || 0;
        state.totalPages = action.payload.totalPages || 0;
      })
      .addCase(fetchDespesas.rejected, (state, action) => { state.loading = false; state.error = action.error.message || 'Erro ao buscar despesas'; });
  }
});

export default slice.reducer;
