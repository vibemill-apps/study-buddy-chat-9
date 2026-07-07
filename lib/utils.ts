export function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
