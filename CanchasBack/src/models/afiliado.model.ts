export interface Afiliado {
  id_afiliado?: number;
  nombre: string;
  apellido1: string;
  apellido2?: string;
  rut: string;
  fecha_inicio: Date;
  fecha_termino?: Date;
  telefono?: string;
  correo?: string;
  cuenta_banco?: string;
}
