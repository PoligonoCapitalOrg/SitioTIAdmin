export interface Equipo {
    ns: string;
    marca: string;
    modelo: string;
    ram: string;
    rom: string;
    cpu: string;
    so: string;
    vida: number;
    asignado: string;
    estado: "disponible" | "asignado";
    perfil: string[]; // Ejemplo: ['recepcion', 'ti'] para saber si se recomienda
  }
  
  export interface Solicitud {
    id: string;
    colaborador: string;
    puesto: string;
    puestoClave: string; // 'recepcion', 'contabilidad', 'ti'
    empresa: string;
    ingreso: string;
    equipoSugerido: string;
    estado: "Pendiente" | "Asignado";
  }