export interface Template {
  id: string;
  size: {
    width: number;
    height: number;
  };
  background: string;
  fields: {
    [key: string]: Field;
  };
}

export interface Field {
  type: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  align: 'left' | 'center' | 'right';
  fontSize: number;
  fontFamily?: string;
}