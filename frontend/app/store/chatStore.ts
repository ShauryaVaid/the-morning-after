import { create } from "zustand";

/**
 * Message structure for chat
 */
type Message = {
  role: "user" | "ai";
  text: string;
};

/**
 * Global chat store (memory brain)
 */
type ChatStore = {
  messages: Message[];
  addMessage: (msg: Message) => void;
  clearChat: () => void;
};

export const useChatStore = create<ChatStore>((set) => ({
  /**
   * Initial AI greeting message
   */
  messages: [
    {
      role: "ai",
      text: "🍹 Hey, I'm Doug — your AI recovery companion. Tell me how you're feeling.",
    },
  ],

  /**
   * Add new message (user or AI)
   */
  addMessage: (msg) =>
    set((state) => ({
      messages: [...state.messages, msg],
    })),

  /**
   * Clear chat history (optional feature)
   */
  clearChat: () =>
    set(() => ({
      messages: [
        {
          role: "ai",
          text: "🍹 Chat reset. I'm still here whenever you need me.",
        },
      ],
    })),
}));