export type ChatCar = {
  fuelType: string;
  id: string;
  image: string | null;
  mileage: number;
  price: number;
  title: string;
  year: number;
};

export type ChatTurn = {
  carIds?: string[];
  role: "assistant" | "user";
  text: string;
};

export type ChatRequest = {
  currentCarId?: string;
  messages: ChatTurn[];
};

export type ChatResponse = {
  cars: ChatCar[];
  reply: string;
};

export const maxMessageLength = 400;
export const maxHistoryTurns = 10;
