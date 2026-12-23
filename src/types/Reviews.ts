import { GameTag } from "../enum/GameTag";
//Clases que representan el json con toda la info de la review. Todos los nombres tienen que cuadrar con el reviews.json.

//Clase que representa los requisitos de PC (sacados de Steam principalmente).
export type Requisitos = {
  cpu?: string;
  ram?: string;
  so?: string;
  gpu?: string;
  disco?: string;
  directX?: string;
  notas?: string;
};

//Clase que representa todo lo relacionado con desarrolladores e info de los requisitos de PC. 
export type FichaTecnica = {
  plataformas?: string;
  desarrollador?: string;
  editor?: string;
  requisitos_minimos?: Requisitos;
  requisitos_recomendados?: Requisitos;
  sinopsis?: string;
};

//Clase que representa la opinión que tengo sobre los diferentes aspectos del juego.
export type Opinion = {
  historia?: string;
  logros?: string;
  mecanicas?: string;
  dlc?: string;
  conclusiones?: string;
};

//Clase que representa un recurso. Puede ser un vídeo o un artículo web.
//Por ahora, el artículo no está bien hecho y no los voy a poner.
export type Recurso = {
  tipo: "video" | "artículo" | string;
  enlace?: string;
  autor?: string;
  titulo?: string;
  snippet?: string;
  imagen?: string;
};

//Clase que representa los enlaces de compra del final de la review.
export type EnlaceCompra = {
  plataforma: string;
  enlace: string;
};

//Clase que representa el conjunto completo de la review. Contienen tanto lo anterior como diferentes elementos como el id o la imagen del inicio.
export type Review = {
  id: string;
  titulo: string;
  imagen?: string;
  gameplay_imagen?: string;
  tags: GameTag[];
  ficha_tecnica?: FichaTecnica;
  opinion?: Opinion;
  recursos?: Recurso[];
  enlaces_compra?: EnlaceCompra[];
  addedAt: string;
  completedAt?: string;
};

// Fuera del componente
export const requisitoKeys: Record<keyof Requisitos, string> = {
  cpu: "CPU",
  ram: "RAM",
  gpu: "GPU",
  so: "SO",
  disco: "disk_space",
  directX: "directX",
  notas: "notes",
};