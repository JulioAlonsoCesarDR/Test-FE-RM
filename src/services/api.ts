import { Character } from '@/app/page';
import { getCharacters, CharacterFilter } from 'rickmortyapi';

export const fetchCharacters = async () => {
  const response = await getCharacters();
  return response.data.results;
};

export async function searchCharacterByName(name: string): Promise<Character[]> {
  try {
    const filter: CharacterFilter = {
      name,
    };

    const { data } = await getCharacters(filter);

    return data.results || [];
  } catch (error) {
    console.error("Error buscando personaje:", error);
    return [];
  }
}
