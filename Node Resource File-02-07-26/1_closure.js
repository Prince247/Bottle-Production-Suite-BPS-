// Refer this only 
//1. Definition first: "A closure is when an inner function remembers the variables of its outer function, even after the outer function has finished running."
//2. Why we use it: "It's mainly used for data privacy. The variable can't be changed from outside, only through the functions we return."
//3. Show the example: "In my code, balance is private. statement() finishes, but creditsAdded and getBalance still remember balance. So calling it 4 times gives 40."
//4. Real use: "Counters, bank balance, caching, and event handlers."

/*
function statement(){
    let balance = 0;   // data privacy: no one outside can touch balance directly
    function creditsAdded(add){   // inner function remembers balance from the outer function
        balance = balance + add
        return balance;
    }
    function getBalance(){        // inner function has access to the outer variable balance
        return balance
    }
    return {creditsAdded,getBalance}
}

let machines = statement();   // outer function has finished running here
machines.creditsAdded(10);    // but balance is still remembered (closure)
machines.creditsAdded(10);
machines.creditsAdded(10);
console.log(machines.creditsAdded(10));   // 40
console.log(machines.getBalance())        // 40
*/

/* Example with and without closure
1. Without closure (public access)
let bal = 0;

bal = 100;
console.log(bal); // 100
bal = 500;        // Anyone can modify it

2. With closure (private access)
function accounts() {
    let bal = 0;

    function creditsAdded(adds) {
        bal += adds;
        return bal;
    }
    function getBalance() {
        return bal;
    }

    return {creditsAdded,getBalance };
}

let check = accounts();

check.creditsAdded(100);
console.log(check.getBalance()); // 100
console.log(check.bal); // undefined

****Please Check Below for above defination pros of closure**************

1. bal cannot be accessed directly from outside.
2. The inner functions can access and modify bal.
3. Outside code can only interact with bal through the methods you expose.
4. You control what operations are allowed.

bonus - Closure doesn't make the variable inaccessible to everyone. It keeps the variable private from outside code while allowing the inner functions to access it.
That's how closures provide data privacy in JavaScript.

*/

