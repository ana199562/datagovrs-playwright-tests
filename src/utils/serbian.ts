// Generates the spellings a user might type for a Serbian word:
// Cyrillic (буџет), Latin (budžet) and Latin without diacritics (budzet).

const CYRILLIC_TO_LATIN: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ђ: 'đ', е: 'e', ж: 'ž', з: 'z', и: 'i',
  ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm', н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', ћ: 'ć', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'č', џ: 'dž', ш: 'š',
};

const WITHOUT_DIACRITICS: Record<string, string> = {
  č: 'c', ć: 'c', ž: 'z', š: 's', đ: 'dj',
  Č: 'C', Ć: 'C', Ž: 'Z', Š: 'S', Đ: 'Dj',
};

export const CYRILLIC = /[Ѐ-ӿ]/;

const isCapital = (char?: string) => char !== undefined && char !== char.toLowerCase();
const isLetter = (char?: string) => char !== undefined && char.toLowerCase() !== char.toUpperCase();

// Њ -> NJ in "ЊУЈОРК" and "КОЊ", but Nj in "Његош".
// The next letter decides. At the end of a word, the previous one does.
function isInCapitals(chars: string[], i: number): boolean {
  return isLetter(chars[i + 1]) ? isCapital(chars[i + 1]) : isCapital(chars[i - 1]);
}

export function cyrillicToLatin(text: string): string {
  const chars = [...text];
  return chars
    .map((char, i) => {
      const lower = char.toLowerCase();
      const latin = CYRILLIC_TO_LATIN[lower];
      if (latin === undefined) return char;
      if (char === lower) return latin;
      return isInCapitals(chars, i) ? latin.toUpperCase() : latin[0].toUpperCase() + latin.slice(1);
    })
    .join('');
}

export function stripDiacritics(text: string): string {
  const chars = [...text];
  return chars
    .map((char, i) => {
      const plain = WITHOUT_DIACRITICS[char] ?? char;
      // Đ -> Dj in "Đorđe", but DJ in "ĐORĐE"
      return char === 'Đ' && isInCapitals(chars, i) ? 'DJ' : plain;
    })
    .join('');
}

export function spellingVariants(cyrillic: string) {
  const latin = cyrillicToLatin(cyrillic);
  return { cyrillic, latin, ascii: stripDiacritics(latin) };
}
