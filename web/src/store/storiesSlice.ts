import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../services/api';

interface Story {
  id: string;
  user_id: string;
  title: string;
  content: string | null;
  date: string | null;
  category: string | null;
  tags: string[] | null;
  audio_url: string | null;
  video_url: string | null;
  is_published: string;
  created_at: string;
  updated_at: string;
}

interface StoriesState {
  stories: Story[];
  currentStory: Story | null;
  loading: boolean;
  error: string | null;
}

const initialState: StoriesState = {
  stories: [],
  currentStory: null,
  loading: false,
  error: null,
};

export const fetchStories = createAsyncThunk(
  'stories/fetchStories',
  async (params?: { limit?: number; offset?: number; category?: string }) => {
    const response = await api.get('/stories', { params });
    return response.data;
  }
);

export const fetchStory = createAsyncThunk('stories/fetchStory', async (id: string) => {
  const response = await api.get(`/stories/${id}`);
  return response.data;
});

export const createStory = createAsyncThunk(
  'stories/createStory',
  async (data: {
    title: string;
    content?: string;
    date?: string;
    category?: string;
    tags?: string[];
  }) => {
    const response = await api.post('/stories', data);
    return response.data;
  }
);

export const updateStory = createAsyncThunk(
  'stories/updateStory',
  async ({ id, data }: { id: string; data: Partial<Story> }) => {
    const response = await api.patch(`/stories/${id}`, data);
    return response.data;
  }
);

export const deleteStory = createAsyncThunk('stories/deleteStory', async (id: string) => {
  await api.delete(`/stories/${id}`);
  return id;
});

const storiesSlice = createSlice({
  name: 'stories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch stories
      .addCase(fetchStories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStories.fulfilled, (state, action) => {
        state.loading = false;
        state.stories = action.payload;
      })
      .addCase(fetchStories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch stories';
      })
      // Fetch single story
      .addCase(fetchStory.fulfilled, (state, action) => {
        state.currentStory = action.payload;
      })
      // Create story
      .addCase(createStory.fulfilled, (state, action) => {
        state.stories.unshift(action.payload);
      })
      // Update story
      .addCase(updateStory.fulfilled, (state, action) => {
        const index = state.stories.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) {
          state.stories[index] = action.payload;
        }
        state.currentStory = action.payload;
      })
      // Delete story
      .addCase(deleteStory.fulfilled, (state, action) => {
        state.stories = state.stories.filter((s) => s.id !== action.payload);
      });
  },
});

export default storiesSlice.reducer;
