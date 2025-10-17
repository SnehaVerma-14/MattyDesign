import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import apiClient from '../../services/apiClient'

const initialState = {
  designs: [],
  currentDesign: null,
  loading: false,
  saveStatus: 'idle', // idle | saving | saved | error
  error: null,
}

// Async thunks
export const fetchDesigns = createAsyncThunk(
  'designs/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get('/designs')
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch designs')
    }
  }
)

export const fetchDesignById = createAsyncThunk(
  'designs/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get(`/designs/${id}`)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch design')
    }
  }
)

export const createDesign = createAsyncThunk(
  'designs/create',
  async (designData, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.post('/designs', designData)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create design')
    }
  }
)

export const updateDesign = createAsyncThunk(
  'designs/update',
  async ({ id, designData }, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.put(`/designs/${id}`, designData)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update design')
    }
  }
)

export const deleteDesign = createAsyncThunk(
  'designs/delete',
  async (id, { rejectWithValue }) => {
    try {
      await apiClient.delete(`/designs/${id}`)
      return id
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete design')
    }
  }
)

const designsSlice = createSlice({
  name: 'designs',
  initialState,
  reducers: {
    clearCurrentDesign: (state) => {
      state.currentDesign = null
    },
    setSaveStatus: (state, action) => {
      state.saveStatus = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all designs
      .addCase(fetchDesigns.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchDesigns.fulfilled, (state, action) => {
        state.loading = false
        state.designs = action.payload
      })
      .addCase(fetchDesigns.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Fetch by ID
      .addCase(fetchDesignById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchDesignById.fulfilled, (state, action) => {
        state.loading = false
        state.currentDesign = action.payload
      })
      .addCase(fetchDesignById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Create design
      .addCase(createDesign.pending, (state) => {
        state.saveStatus = 'saving'
        state.error = null
      })
      .addCase(createDesign.fulfilled, (state, action) => {
        state.saveStatus = 'saved'
        state.designs.unshift(action.payload)
        state.currentDesign = action.payload
      })
      .addCase(createDesign.rejected, (state, action) => {
        state.saveStatus = 'error'
        state.error = action.payload
      })
      // Update design
      .addCase(updateDesign.pending, (state) => {
        state.saveStatus = 'saving'
        state.error = null
      })
      .addCase(updateDesign.fulfilled, (state, action) => {
        state.saveStatus = 'saved'
        const index = state.designs.findIndex((d) => d._id === action.payload._id)
        if (index !== -1) {
          state.designs[index] = action.payload
        }
        state.currentDesign = action.payload
      })
      .addCase(updateDesign.rejected, (state, action) => {
        state.saveStatus = 'error'
        state.error = action.payload
      })
      // Delete design
      .addCase(deleteDesign.fulfilled, (state, action) => {
        state.designs = state.designs.filter((d) => d._id !== action.payload)
        if (state.currentDesign?._id === action.payload) {
          state.currentDesign = null
        }
      })
  },
})

export const { clearCurrentDesign, setSaveStatus } = designsSlice.actions
export default designsSlice.reducer
