export interface Entrada {
  id: number;
  precio: number;       // en céntimos
  estado: 'DISPONIBLE' | 'RESERVADA' | 'VENDIDA';
  // Precisa
  fila?: number;
  columna?: number;
  planta?: number;
  // DeZona
  zona?: number;
}