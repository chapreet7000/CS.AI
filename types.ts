export enum MessageRole {
  USER = 'user',
  MODEL = 'model',
  ERROR = 'error',
}

export interface ChatMessage {
  role: MessageRole;
  content: string;
  image?: string; // Optional field for image data URL
}

export interface InputBarRef {
  triggerImageUpload: () => void;
  setInputValue: (value: string) => void;
  focusInput: () => void;
}