import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface NotificationTemplate {
  id: string;
  title: string;
  message: string;
  payload: Record<string, string>;
}

interface TemplateState {
  templates: NotificationTemplate[];
}

const initialState: TemplateState = {
  templates: [],
};

const templateSlice = createSlice({
  name: 'templates',
  initialState,
  reducers: {
    addTemplate: (state, action: PayloadAction<NotificationTemplate>) => {
      state.templates.push(action.payload);
    },

    updateTemplate: (state, action: PayloadAction<NotificationTemplate>) => {
      const index = state.templates.findIndex(
        t => t.id === action.payload.id,
      );
      if (index !== -1) {
        state.templates[index] = action.payload;
      }
    },

    deleteTemplate: (state, action: PayloadAction<string>) => {
      state.templates = state.templates.filter(
        t => t.id !== action.payload,
      );
    },
  },
});

export const {addTemplate, updateTemplate, deleteTemplate} =
  templateSlice.actions;

export default templateSlice.reducer;
