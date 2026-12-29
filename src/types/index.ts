export interface Artista {
  id: string;
  nome: string;
  genero: string;
  popularidade: number;
  fas: string;
}

export interface Atividade {
  id: string;
  texto: string;
  quando: string;
}

export interface PontoCrescimento {
  mes: string;
  fas: number;
}
