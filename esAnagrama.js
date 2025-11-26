/*
 * Escribe una función que reciba dos palabras (String) y retorne
 * verdadero o falso (Bool) según sean o no anagramas.
 * - Un Anagrama consiste en formar una palabra reordenando TODAS
 *   las letras de otra palabra inicial.
 * - NO hace falta comprobar que ambas palabras existan.
 * - Dos palabras exactamente iguales no son anagrama.
 */

const anagrama = (word1, word2)=> {
    
    const normalizar = (word) => {
        return word.toLowerCase().split('').sort().join('')
    }
    
    const a = normalizar(word1);
    const b = normalizar(word2);

    if(a == b){
        console.log(`"${word1}" y "${word2}" SON ANAGRAMAS`);
        return true
    } else {
        console.log(`"${word1}" y "${word2}" NO SON ANAGRAMAS`);
        return false
    }
};

anagrama("Amor", "Roma");
anagrama("Mexico", "Merida")