/*
 * Escribe un programa que imprima los 50 primeros números de la sucesión
 * de Fibonacci empezando en 0.
 * - La serie Fibonacci se compone por una sucesión de números en
 *   la que el siguiente siempre es la suma de los dos anteriores.
 *   0, 1, 1, 2, 3, 5, 8, 13...
 */

 const fibonacci = () =>{
    let a = 0;
    let b = 1;
    let resultado;

    console.log('Estos son los primeros 50 números de fibonacci:')
    for(let i = 0; i <= 50; i++){


        resultado = a + b;
        console.log('resultado = a + b = ', resultado) // 0 + 1 = 1
        a = b; //Ahora vale 1
        console.log('a=b = ', a);
        b = resultado; //igual a 1 
        console.log('b=resultado = ', b);      
    }
}
 fibonacci();