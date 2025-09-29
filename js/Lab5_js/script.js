// 1. Predict (in comments) the output order of this code, then run to verify.
   console.log(a());
   var b = function(){ return 'B'; };
   function a(){ return 'A'; }
   console.log(b());
   //first print A then error because b is not defined yet
   //    After verifying, explain (one short line) why a works before definition and b does not.
   //a is hoisted and can be called before its definition but b is not hoisted.

// 2. Rewrite a function declaration sum(a,b) into a function expression stored in a variable named add and confirm both produce same result for (3,4).
   let add = function(a, b) {
       return a + b;
   };
   console.log(add(3, 4));
    function sum(a, b) {
         return a + b;
    }
   console.log(sum(3, 4));
// 3. Create a named function expression assigned to var factorial. Use the internal name ONLY for recursion. Log factorial(5). Show (comment) that the internal name is not global.
   var factorial = function fact(n) {
       if (n > 1) {
           return n * fact(n - 1);
       }
       return 1;
   };
   console.log(factorial(5));
    //console.log(fact(5));
// 4. Write a function showInfo that logs arguments.length and each argument. Call it with 0, then 2, then 5 arguments.
function showinfo(){
    console.log(arguments.length);
    for(let i=0;i<arguments.length;i++){
        console.log(arguments[i]);
    }
}
showinfo();
showinfo(1,2);
showinfo(1,2,3,4,5);
// 5. Write a function mutate(x,y) that changes x and y inside and shows arguments[0] / arguments[1] before and after. Explain result in a comment.
function mutate(x,y){
    console.log(`before x= ${x} y= ${y}`);
    console.log(`before arguments[0]= ${arguments[0]} arguments[1]= ${arguments[1]}`);
    x=50;
    y=20;
    console.log(`after x= ${x} y= ${y}`);
    console.log(`after arguments[0]= ${arguments[0]} arguments[1]= ${arguments[1]}`);
}
mutate(10,5);
// changing x and y does not change arguments[0] and arguments[1] because they are passed by value not by reference
// 6. Implement sumAll() using only the arguments object (no arrays) to total all numeric arguments. Test sumAll(2,5,3) and sumAll().
function sumAll(){
    let sum=0;
    for (let i=0; i<arguments.length; i++){
        sum+=arguments[i];
    }
    return sum;
}
console.log(sumAll(2,5,3));
console.log(sumAll());
// 7.  Implement sumAll() using only the arguments object but with the Array method reduce.
function sumAllReduce(){
    return Array.prototype.reduce.call(arguments, (acc, val) => acc + val, 0);
}
console.log(sumAllReduce(2,5,3,4,5,1));
console.log(sumAllReduce());
// 8. Write describeValue that returns different strings based on number of args: 0 -> 'none', 1 -> 'one:'+val, 2 -> 'two:'+a+','+b else 'too many'.
let describeValue = function() {
    if (arguments.length === 0) {
        return 'none';
    } else if (arguments.length === 1) {
        return 'one: ' + arguments[0];
    } else if (arguments.length === 2) {
        return 'two: ' + arguments[0] + ', ' + arguments[1];
    } else {
        return 'too many';
    }
};
console.log(describeValue());
console.log(describeValue(5));
console.log(describeValue(5, 10));
console.log(describeValue(5, 10, 15));
// 9. Create an array funcs of three small anonymous functions that transform a number. Apply them in order to start = 10 (loop). Log final result.
let funcs = [
    function(x) { return x + 1; },
    function(x) { return x * 5; },
    function(x) { return x - 5; }
];
let start = 10;
for (let i = 0; i < funcs.length; i++) {
    start = funcs[i](start);
}
console.log(start);
// 10. Write makeMultiplier(factor) returning a function(n) that multiplies. Create double and triple; test with 7.
function makeMultiplier(factor){
    return function(n){
        return n * factor;
    }
}
console.log(makeMultiplier(2)(7));
console.log(makeMultiplier(3)(7));
// 11. Implement once(fn) runs fn only first time, returns its return value. Test with a function that logs and returns a string.
function once(fn){
    let called = false;
    return function(uname){
        if(!called){
            called = true;
            return fn(uname);
        }
    }
}
let testOnce = once(function(uname) {
    console.log('hi ' + uname);
});
testOnce('ali');
testOnce('mohamed');
testOnce('ali');
// 12. (Bonus) Modify once so subsequent calls return the FIRST result (like a memo of zero-arg function). Keep original version comment above for comparison.
function onceWithMemo(fn){
    let called = false;
    let result;
    return function(uname){
        if(!called){
            called = true;
            result = fn(uname); // store the result of the first call
        }
        return result;
    }
}
let testOnceWithMemo = onceWithMemo(function(uname) {
    console.log('hi ' + uname);
    return 'first call result';
});
testOnceWithMemo('ali');
console.log(testOnceWithMemo('mohamed'));
console.log(testOnceWithMemo('ali'));
// 13. (Bonus) Implement makeCounter(start) that returns { inc: fn, dec: fn, value: fn }. State stays private. Demonstrate two independent counters.
function makeCounter(start){
    let count = start;
    return {
        inc: () =>  count++,
        dec: () =>  count--,
        value: () =>  count
    };
}
let counter1 = makeCounter(5);
let counter2 = makeCounter(10);
counter1.inc();
counter1.inc();
counter2.dec();
console.log(counter1.value());
console.log(counter2.value());
// 14. makeAdder(start) returns a function that adds its argument to internal total and returns current total each call. Demonstrate separate instances.
function makeAdder(start){
    let total = start;
    return function(n){
        total += n;
        return total;
    }
}
let adder1 = makeAdder(5);
console.log(adder1(3));
console.log(adder1(10));
let adder2 = makeAdder(10);
console.log(adder2(5));
console.log(adder2(15));
// 15. (Bonus) Implement memoize1(fn). Show it caches slowSquare(9) twice (timing optional comment).
function memoize1(fn){
    let cache = {};
    return function(arg){
        if(cache[arg] !== undefined){
            return cache[arg];
        } else {
            let result = fn(arg);
            cache[arg] = result;
            return result;
        }
    }
}
function slowSquare(n){
    for(let i=0; i<1e8; i++);
    return n * n;
}
let memoizedSquare = memoize1(slowSquare);
console.time('First call');
console.log(memoizedSquare(9));
console.timeEnd('First call');
console.time('Second call');
console.log(memoizedSquare(9));
console.timeEnd('Second call');
console.time('First call');
console.log(memoizedSquare(10));
console.timeEnd('First call');
console.time('Second call');
console.log(memoizedSquare(10));
console.timeEnd('Second call');
// 16. (Bonus) Implement memoizeN(fn) that supports any number of primitive args by joining them with '|' as a key. Show with add3(a,b,c).

function memoizeN(fn){
    let cache = {};
        return function(arg){
            let key = Array.prototype.join.call(arg, '|');
        if(cache[key] !== undefined){
            return cache[key];
        } else {
            let result = fn.apply(this, arg);
            cache[key] = result;
            return result;
        }
    }
}
function addN(){
    for(let i=0; i<1e8; i++);
    return Array.prototype.reduce.call(arguments, (acc, val) => acc + val, 0);
}
let memoizedAdd = memoizeN(addN);
console.time('First call');
console.log(memoizedAdd([9,10,11]));
console.timeEnd('First call');
console.time('Second call');
console.log(memoizedAdd([9,10,11]));
console.timeEnd('Second call');
// 17. Make object user with name and method sayHi logging 'Hi NAME'. Call sayHi, then assign var f = user.sayHi; call f(). Explain (comment) output difference.
let user={
    name: 'hassan',
    sayHi: function(){
        console.log('Hi ' + this.name);
    }
}
user.sayHi();
var f = user.sayHi;
f();
// f() it logs 'Hi' in my browser console.
// 18. Re-use sayHi but call it with another object { name: 'Sara' } using two different ways.
user.sayHi.call({ name: 'Sara' });
user.sayHi.apply({ name: 'Sara' });
// 19. Create greeter.greet(greeting,sign). Use apply to invoke it on { name: 'Ali' } with 'Hello','!'.
function greet(greeting, sign) {
    console.log(greeting + ' ' + this.name + sign);
}
greet.apply({ name: 'Ali' }, ['Hello', '!']);
// 20. Bind greet to { name:'Lara' } as greetLara (no preset greeting). Call with different greetings.
let greetLara = greet.bind({ name: 'Lara' });
greetLara('Hi', '?');
greetLara('Hello', '!');
// 21. Bind greet to produce a sayHello(obj) that always uses greeting 'Hello' but variable sign(!,*,!!,<#).
function sayHello(obj, sign) {
    greet.call(obj, 'Hello', sign);
}
sayHello({ name: 'Omar' }, '!');
sayHello({ name: 'Zahraa' }, '*');
// 22. Use slice inside a function to convert its arguments(remember it is an array like) to a real array and log reversed copy without mutating original.
function reverseArgs(){
    let argsArray = Array.prototype.slice.call(arguments);
    let reversedArray = argsArray.slice().reverse();
    console.log('Original:', argsArray);
    console.log('Reversed:', reversedArray);
}
reverseArgs(1, 2, 3, 4, 5);
// 23. Given arr = [5,2,11,7] find max WITHOUT loop using max(). Then show an alternative with a loop.
let arr = [5, 2, 11, 7];
let maxVal = Math.max.apply(null, arr); 
console.log(maxVal);
let maxValLoop = arr[0];
for(let i=1; i<arr.length; i++){
    if(arr[i] > maxValLoop){
        maxValLoop = arr[i];
    }
}
console.log(maxValLoop);
// 24. Demonstrate calling Math.max with individual numbers using call and explain why apply is better.
let maxWithCall = Math.max.call(null, 5, 2, 11, 7);
console.log(maxWithCall);
// apply is better when you have an array of numbers because you can pass the array directly without spreading it manually.
// 25. Convert string concatenation 'User: '+name+' Age: '+(age+1) into a template literal equivalent.
let name = 'ahmed';
let age = 30;
let message = `User: ${name} Age: ${age + 1}`;
console.log(message);
// 26. Create a multi-line template with variables title and body and log it; show classical \n build version for contrast.
let title = 'Hello';
let body = 'multi-line template.';
let multiLineMessage = `Title: ${title} \nBody: ${body}`;
console.log(multiLineMessage);
// 27. Write a block with var i and let j inside if(true) and log both inside and outside. Comment which leaks.
if (true) {
    var i = 10;
    let j = 20;
    console.log('Inside block: i =', i);
    console.log('Inside block: j =', j);
}
console.log('Outside block: i =', i); // var leaks
//console.log('Outside block: j =', j); // let does not leak but this will cause an error
// 28. Write code that tries to log x before let x = 5;.
//console.log(x);
//let x = 5; // error
// 29. Show that pushing to a const array works but reassigning it does not (comment error you would get if attempted—do not actually break execution).
const myArr = [1,2,3];
myArr.push(4);
console.log(myArr);
//myArr = [5,6,7]; // TypeError: Assignment to constant variable.
//myArr = myArr.concat([5,6,7]); // same error
console.log(myArr); // still [1,2,3,4]
// 30. Rewrite a normal function square(n) { return n*n; } as arrow in three forms: full body, concise, inline in map over [1,2,3].
function square(n){
    return n * n;
}
const squareArrowFull = (n) =>{
    return n * n;
}
const squareArrowConcise = n => n * n;
const squareArrowInline = [1,2,3].map(n => n * n);
console.log(square(5));
console.log(squareArrowFull(5));
console.log(squareArrowConcise(5));
console.log(squareArrowInline);
// 31. Create object timer with count:0 and method startClassic using setInterval(function(){...}) and startArrow using setInterval(()=>{...}). Show difference in how this works (stop after a few increments using clearInterval).
let timer = {
    count: 0,
    startClassic: function() {
        let intervalId = setInterval(function(){
            this.count++;
            console.log('Classic count:', this.count);
        }.bind(this), 1000);
        return intervalId;
    },
    startArrow: function() {
        let intervalId = setInterval(() => {
            this.count++;
            console.log('Arrow count:', this.count);
        }, 1000);
        return intervalId;
    }
}
let id1 = timer.startClassic();
let id2 = timer.startArrow();
setTimeout(() => {
    clearInterval(id1);
    clearInterval(id2);
}, 3000);
// 32. Write an arrow function that returns an object {v:10}. Show the need for parentheses.
const fn = () => ({ v: 10 });
console.log(fn()); 
// without parentheses it would be treated as a block and return undefined
// 33. Give one example where arrow is a bad choice (e.g., method needing dynamic this).
const obj = {
    value: 42,
    getValue: () => this.value
};
console.log(obj.getValue()); 
// 34. Start with function greet(name){ return 'Hi '+name+'!'; } Convert to arrow function using Const not let ya habeby :).
const greetFun = name => { return 'Hi ' + name + '!'; }
console.log(greetFun('Ali'));
// 35. Build pipeline functions: add2, times3, minus1 (all arrows). Write runPipeline(n, fnsArray) that loops through and applies each. Test runPipeline(5, [add2,times3,minus1]).
const add2 = n => n+2;
const times3 = n => n*3;
const minus1 = n => n-1;
function runPipeline(n, fnsArray){
    for(let i = 0; i < fnsArray.length; i++){
        n = fnsArray[i](n);
    }
    return n;
}
console.log(runPipeline(5, [add2, times3, minus1]));
// 36. (write answers BEFORE running):
    //var obj = { n: 1, inc: function(){ this.n++; return this.n; } };
//     var inc = obj.inc;
//     console.log(obj.inc()); // 2
//     console.log(inc()); // NaN
//    //Explain both lines.
// 37. Create many counters in a loop (e.g. 1000) and store them in an array. Comment on potential memory considerations of large closure arrays.
function createCounter(){
    let count = 0;
    return function(){
        count++;
        return count;
    }
}
let counters = [];
for(let i = 0; i < 1000; i++){
    counters.push(createCounter());
}
console.log(counters[0]());
console.log(counters[1]());
console.log(counters[0]());
// 38. Write safeFirst() that returns undefined if called with zero args else return array of the args.
function safeFirst(...args){
    if(args.length === 0) return undefined;
    return args;
}
console.log(safeFirst());
console.log(safeFirst(1,2,3));
// 39. factory(namesArray) returns object with a counter function for each name (all independent). Example: var counters = factory(['a','b']); counters.a(); counters.b();

function factory(namesArray) {
    let counters = {};
    namesArray.forEach(name => {
        counters[name] = createCounter();
    });
    return counters;
}
let countersObj = factory(['a', 'b']);
console.log(countersObj.a());
console.log(countersObj.a());
// 40. Write 2 things that were new or tricky today (comment).
// - closure concept
// - dealing with 'this' in different contexts and caching functions with multiple arguments

