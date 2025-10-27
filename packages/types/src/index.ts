export interface ChatMessage {
    id: string;
    roomId: string;
    userId: string;
    kind: "text" | "image" | "file" | "system";
    text?: string;
    createdAt: string; // ISO
    clientId?: string;
}