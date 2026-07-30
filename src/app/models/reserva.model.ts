export interface Reserva {
  id?: number;
  nombre_responsable: string;
  correo_responsable: string;
  aula: string;
  fecha_reserva: string;
  hora_inicio: string;
  hora_fin: string;
  motivo: string;
  cantidad_participantes: number;
  estado: 'pendiente' | 'aprobada' | 'cancelada';
  fecha_creacion?: string;
}
