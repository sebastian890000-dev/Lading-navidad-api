// Traducción al español de las recetas navideñas que devuelve TheMealDB.
// La API solo está en inglés y los traductores gratis tienen límites diarios muy bajos,
// así que las traducciones se guardan aquí, ordenadas por el id de la receta (idMeal).
// Si la API trae una receta que no está aquí, se muestra en inglés.

type RecetaEs = { name: string; instructions: string };

export const RECETAS_ES: Record<string, RecetaEs> = {
  "52990": {
    name: "Pastel de Navidad",
    instructions: `Calienta el horno a 160 °C (140 °C con ventilador). Forra la base y los lados de un molde redondo de 20 cm de diámetro y 7,5 cm de profundidad. Bate la mantequilla y el azúcar con una batidora eléctrica de mano durante 1-2 minutos hasta que quede muy cremosa y de color claro; a mitad de camino, raspa los lados del bol. Añade una cucharada de harina y luego incorpora el huevo batido y el resto de la harina de forma alterna, de a un cuarto cada vez, batiendo bien con una cuchara de madera. Agrega las almendras.

Incorpora el jerez (la mezcla se verá cortada) y luego añade la cáscara confitada, las cerezas, las pasas, las grosellas, las nueces, la ralladura de limón, las especias, el agua de rosas y la vainilla. Bate para mezclar y luego agrega el polvo de hornear.

Vierte la mezcla en el molde y alisa la superficie, dejando un pequeño hueco en el centro. Hornea 30 minutos, luego baja la temperatura a 150 °C (130 °C con ventilador) y hornea otras 2 a 2¼ horas, hasta que al insertar una brocheta en el centro salga limpia. Deja enfriar en el molde, desmolda y retira el papel. Cuando esté completamente frío, envuélvelo bien en film y papel aluminio y guárdalo hasta decorarlo. El pastel se conserva varios meses.`,
  },
  "52989": {
    name: "Trifle de pudín navideño",
    instructions: `Pela las naranjas con un cuchillo afilado, quitando toda la parte blanca. Córtalas en rodajas lo más finas posible y acomódalas en un plato. Espolvorea el azúcar demerara, rocía el Grand Marnier y reserva.

Desmenuza el pudín navideño en trozos grandes y repártelos en el fondo de un bol para trifle. Coloca las naranjas encima formando una capa y vierte el jugo que hayan soltado.

Bate el mascarpone hasta que esté suave y luego incorpora la natilla. Cubre las naranjas con esta mezcla.

Bate ligeramente la crema y ponla sobre la natilla. Espolvorea con las almendras fileteadas y el chocolate rallado. Si quieres, puedes prepararlo un día antes; guárdalo en la nevera hasta servir.`,
  },
  "52988": {
    name: "Pudín navideño clásico",
    instructions: `Prepara todo lo necesario para el pudín. Pica las almendras en trozos gruesos. Pela, quita el corazón y pica las manzanas. Afila el cuchillo y pica la cáscara confitada. (Puedes picar las almendras y las manzanas en un procesador, pero la cáscara debe picarse a mano). Ralla tres cuartos de la nuez moscada (parece mucho, pero es lo correcto).

En un bol grande, mezcla las almendras, las manzanas, la cáscara confitada, la nuez moscada, las pasas, la harina, el pan rallado, el azúcar mascabado, los huevos y 2 cucharadas de brandy o coñac.

Sujetando la mantequilla con su envoltorio, ralla un cuarto dentro del bol y mezcla todo. Repite hasta rallar toda la mantequilla y luego revuelve 3-4 minutos: la mezcla está lista cuando se asienta un poco después de cada vuelta. Pide a la familia que también revuelva y que cada uno pida un deseo.

Engrasa bien con mantequilla dos boles de 1,2 litros y pon un círculo de papel de horno en el fondo de cada uno. Rellénalos con la mezcla. Cúbrelos con una doble capa de papel de horno, haciéndole un pliegue para que pueda expandirse, y átala con hilo (sujeta el papel con una liga mientras atas). Recorta el papel sobrante.

Coloca cada bol sobre una hoja grande de papel aluminio y sube los bordes por encima; luego pon otra hoja de aluminio encima y llévala por debajo para hacer un paquete doble (así los pudines quedan herméticos). Átalo con más hilo y haz un asa para meterlo y sacarlo fácilmente de la olla.

Hierve o cocina al vapor en el horno los pudines durante 8 horas, agregando agua cuando haga falta. Sácalos de las ollas y déjalos enfriar toda la noche. Cuando estén fríos, quita los envoltorios sucios y vuelve a envolverlos con papel de horno, aluminio e hilo nuevos. Guárdalos en un lugar fresco y seco hasta Navidad.

Para la mantequilla al brandy, bate la mantequilla con la ralladura de naranja y el azúcar glas. Incorpora poco a poco el brandy o coñac y el jengibre confitado picado. Ponla en un bol pequeño, decora la superficie con un tenedor y llévala a la nevera para que se endurezca. Se conserva una semana en la nevera o hasta seis semanas congelada.

El día de Navidad, hierve o cocina al vapor el pudín durante 1 hora. Desenvuélvelo y desmóldalo. Para flambearlo, calienta 3-4 cucharadas de brandy en una olla pequeña, viértelo sobre el pudín y enciéndelo.`,
  },
  "52788": {
    name: "Barritas de avena con pudín navideño",
    instructions: `Precalienta el horno a 180 °C (160 °C con ventilador) y engrasa y forra un molde de 25 x 20 cm. Derrite la mantequilla, el azúcar, el sirope y la ralladura de naranja en una olla grande a fuego medio. La idea es disolver todos los ingredientes para que queden suaves, sin que hiervan y pierdan volumen, así que ten cuidado de no calentar de más.

Añade la avena y revuelve bien hasta que quede cubierta de forma pareja. Incorpora el pudín navideño que te sobró y vierte la mezcla en el molde. Aplana la superficie con una cuchara y hornea 40 minutos, hasta que los bordes empiecen a dorarse. Mientras siga tibio en el molde, marca 12 cuadrados. Deja enfriar por completo antes de cortar por las marcas.

Se conserva 5 días en un recipiente hermético o hasta 1 mes congelado.`,
  },
};

export const INGREDIENTES_ES: Record<string, string> = {
  butter: "Mantequilla",
  "salted butter": "Mantequilla con sal",
  "muscovado sugar": "Azúcar mascabado",
  "dark soft brown sugar": "Azúcar morena oscura",
  "demerara sugar": "Azúcar demerara",
  "plain flour": "Harina común",
  eggs: "Huevos",
  "ground almonds": "Almendras molidas",
  almonds: "Almendras",
  "flaked almonds": "Almendras fileteadas",
  sherry: "Jerez",
  "candied peel": "Cáscara confitada",
  "glace cherry": "Cerezas confitadas",
  raisins: "Pasas",
  currants: "Grosellas secas",
  "pecan nuts": "Nueces pecanas",
  lemon: "Limón",
  orange: "Naranja",
  "mixed spice": "Mezcla de especias",
  "rose water": "Agua de rosas",
  "vanilla extract": "Extracto de vainilla",
  "baking powder": "Polvo de hornear",
  "grand marnier": "Grand Marnier",
  "christmas pudding": "Pudín navideño",
  custard: "Natilla",
  mascarpone: "Mascarpone",
  "double cream": "Crema para batir",
  "dark chocolate": "Chocolate negro",
  "bramley apples": "Manzanas para cocinar",
  nutmeg: "Nuez moscada",
  breadcrumbs: "Pan rallado",
  brandy: "Brandy",
  "golden syrup": "Sirope dorado",
  "rolled oats": "Avena en hojuelas",
};

export const CATEGORIAS_ES: Record<string, string> = {
  dessert: "Postre",
  british: "Británica",
};

/** Palabras de las cantidades (por ejemplo "4 Beaten", "Zest of 1") */
const MEDIDAS_ES: [RegExp, string][] = [
  [/grated zest of/i, "Ralladura de"],
  [/zest of/i, "Ralladura de"],
  [/beaten/i, "batidos"],
  [/large/i, "grandes"],
  [/whole/i, "entera"],
  [/handful/i, "Un puñado"],
  [/grated/i, "Rallado"],
  [/tbsp|tbs/i, "cdas"],
  [/tsp/i, "cdta"],
];

export function traducirMedida(medida: string) {
  return MEDIDAS_ES.reduce((txt, [re, es]) => txt.replace(re, es), medida);
}
