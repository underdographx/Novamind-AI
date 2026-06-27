const STORAGE_KEY = "novamind_chat_history";

export function saveChat(messages) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
}

export function loadChat() {
  const saved = localStorage.getItem(STORAGE_KEY);

  return saved ? JSON.parse(saved) : [];
}

export function clearChat() {
  localStorage.removeItem(STORAGE_KEY);
}