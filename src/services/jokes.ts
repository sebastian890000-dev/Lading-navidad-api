// API gratis de Christmas Countdown: https://christmascountdown.live/api
// /api/joke no tiene límite de peticiones y permite CORS, así que se puede llamar desde el navegador.
// Solo da chistes en inglés, así que los traducimos con la API gratis de MyMemory (sin clave).
const JOKE_URL = "https://christmascountdown.live/api/joke";
const TRANSLATE_URL = "https://api.mymemory.translated.net/get";

export type Joke = { question: string; answer: string };
export type TranslatedJoke = { original: Joke; es: Joke | null };

async function translate(text: string): Promise<string> {
  const url = `${TRANSLATE_URL}?q=${encodeURIComponent(text)}&langpair=en|es`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`MyMemory respondió ${res.status}`);
  const data: { responseStatus: number; responseData: { translatedText: string } } =
    await res.json();
  if (data.responseStatus !== 200) throw new Error("No se pudo traducir");
  return data.responseData.translatedText;
}

export async function getJoke(): Promise<TranslatedJoke> {
  const res = await fetch(JOKE_URL, { cache: "no-store" });
  if (!res.ok) throw new Error(`Christmas Countdown respondió ${res.status}`);
  const original: Joke = await res.json();

  try {
    const [question, answer] = await Promise.all([
      translate(original.question),
      translate(original.answer),
    ]);
    return { original, es: { question, answer } };
  } catch {
    // Si la traducción falla, mostramos el chiste en inglés
    return { original, es: null };
  }
}
