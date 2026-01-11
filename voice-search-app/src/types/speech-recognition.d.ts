// src/types/speech-recognition.d.ts

interface ISpeechRecognition extends EventTarget {
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    start(): void;
    stop(): void;
      // Event handlers
  onresult: ((event: any) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: any) => void) | null; // ✅ Add this line
  }
  
  // Declare the constructor as a value + type
  declare var SpeechRecognition: {
    prototype: ISpeechRecognition;
    new (): ISpeechRecognition;
  };
  
  declare var webkitSpeechRecognition: {
    prototype: ISpeechRecognition;
    new (): ISpeechRecognition;
  };
  
  // Extend the window object
  interface Window {
    SpeechRecognition: typeof SpeechRecognition;
    webkitSpeechRecognition: typeof webkitSpeechRecognition;
  }
  