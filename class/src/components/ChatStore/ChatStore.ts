import { create } from 'zustand';
import { axiosApi } from '../../axiosApi'; 
import type { ApiMessage, IMessageFull } from '../../types';

interface ChatStore {
  messages: IMessageFull[];
  fetchMessages: () => Promise<void>;
  addLike: (id: string) => Promise<void>;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  
  fetchMessages: async () => {
    try {
      const response = await axiosApi.get<ApiMessage>('/messages.json');
      if (response.data) {
        const newMessages = Object.keys(response.data).map(key => ({
          ...response.data[key],
          id: key,
          likes: response.data[key].likes 
        }));
        set({ messages: newMessages.reverse() }); 
      }
    } catch (e) {
      console.error(e);
    }
  },

  addLike: async (id: string) => {
    const { messages } = get();
    const messageToUpdate = messages.find(m => m.id === id);
    if (!messageToUpdate) return;

    const updatedLikes = (messageToUpdate.likes || 0) + 1;

    try {
      
      await axiosApi.put(`/messages/${id}.json`, {
        ...messageToUpdate,
        likes: updatedLikes
      });
      
      set({
        messages: messages.map(m => m.id === id ? { ...m, likes: updatedLikes } : m)
      });
    } catch (e) {
      console.error("Ошибка при лайке:", e);
    }
  }
}));