export interface Card {
  id: string;
  categories: string[];
  set: string;
  setName?: string;
  speciesRegion?: string;
  name: string;
  supertype: string;
  subtypes: string[];
  types: string[];
  number: string;
  rarity: string;
  images: {
    large: string;
    upscaled?: string;
  };
}
