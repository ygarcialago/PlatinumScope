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

// Lo que hay en reviews.json. Más identificativo por id's o rutas que por idioma.
export type ReviewIndex = {
  id: string;
  titulo: string;
  imagen?: string;
  gameplay_imagen?: string;
  tags: GameTag[];
  es_review: string;
  en_review?: string;
  recursos?: Recurso[];
  enlaces_compra?: EnlaceCompra[];
  addedAt: string;
  completedAt?: string;
};

// Lo que hay en reviewsData/<idioma>/<id>.json. Es lo que está muy ligado al idioma 
export type ReviewContent = {
  ficha_tecnica?: FichaTecnica;
  opinion?: Opinion;
  ai_translation?: boolean;
};

//Type que representa el conjunto completo de la review. Contienen lo de reviews.json (id + rutas) y del contenido de la review (por ej., lo de /data/reviewsData/es/review.json).
export type Review = ReviewIndex & ReviewContent;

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