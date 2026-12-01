export type Recipe = {
  id: string;
  name: string;
  category: string;
  area: string;
  image: string;
  instructions: string;
  ingredients: { name: string; measure: string }[];
  video: string | null;
};
