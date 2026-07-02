import { create } from "zustand";

export interface PipelineState {
  status: string;
  intent: string | null;
  plan: any | null;
  memory_retrieved: any | null;
  recovery_score: number | null;
  chunks: string[];
  isStreaming: boolean;
  
  // Actions
  addChunk: (chunk: string) => void;
  setField: (field: keyof PipelineState, value: any) => void;
  reset: () => void;
}

export const usePipelineStore = create<PipelineState>((set) => ({
  status: "Idle",
  intent: null,
  plan: null,
  memory_retrieved: null,
  recovery_score: null,
  chunks: [],
  isStreaming: false,

  addChunk: (chunk: string) => set((state) => ({ chunks: [...state.chunks, chunk] })),
  setField: (field, value) => set({ [field]: value }),
  reset: () => set({
    status: "Idle",
    intent: null,
    plan: null,
    memory_retrieved: null,
    recovery_score: null,
    chunks: [],
    isStreaming: false,
  })
}));
