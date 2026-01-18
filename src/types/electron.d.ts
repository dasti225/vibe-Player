export {};

declare global {
  interface Window {
    ipcRenderer: {
      invoke(channel: 'dialog:openFile'): Promise<string[]>;
      on(channel: string, listener: (event: any, ...args: any[]) => void): void;
      off(channel: string, listener: (...args: any[]) => void): void;
      send(channel: string, ...args: any[]): void;
    };
  }
}
