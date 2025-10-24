export interface Note {
    id: string;
    title: string;
    content: string;
    date: string;
    color?: string;
  }
  
  export type ColorOption = {
    value: string;
    label: string;
    bgColor: string;
    textColor: string;
  };