/*Scrivi un programma che stampi i numeri da 1 a 100,
ma per i multipli di 3 stampi “Fizz” al posto del numero e per i multipli di 5 stampi Buzz.
Per i numeri che sono sia multipli di 3 che di 5 stampi FizzBuzz.


TOOLS 
- const / let
- IF
- for
- operatori (% === !==)

TASK 
- richiamare for inserendo la variabile i, la condizione e l'operatore di incemento e decremento
- IF eseguire l'operazione che rintraccia i multipli di 3
- loggare il risultato con Fizz a sostituire il numero corrispondente
- ELSE IF eseguire l'operazione che rintracci i multipli di 5
- loggare il risultato con FizzBuzz a sostituire il numero corrispondente

*/

for (let i = 1; i <= 100; i++){
    if (i % 3 === 0 && i % 5 === 0){
        console.log("FizzBuzz")

    }  else if (i % 5 === 0){
        console.log("Buzz")

    }  else if (i % 3 === 0){
        console.log("Fizz")
    } else {
        console.log(i)
    }
}
    