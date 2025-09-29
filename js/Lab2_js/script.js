//1. Convert the string "258.90" to: (a) integer, (b) floating number. Store in two variables.
var x1 = "258.90";
var x2 = parseInt(x1);
var x3 = parseFloat(x1);
console.log(x1 +"  "+ x2)

//2. Format the number 7.45678 to exactly 2 decimal places (string) then convert it back to a number.
var x4 = 7.45678;
var x5 = x4.toFixed(2);
var x6 = Number(x5)
console.log(typeof x6)

//3. Check if the value 'abc' is NaN. Also show a case where isNaN returns false for a non-number.
var x7 = isNaN("abc");
var x8 = Number.isNaN(x7);
console.log(x8)

//4. Floating point: Show that (0.1 + 0.2) != 0.3. Produce a corrected decimal string with exactly 1 decimal place using toFixed.
var x9 = 0.1+0.2;
console.log(x9 == 0.3)
var x10 = x9.toFixed(1)

//5. Write a function to safely parse a string that may contain trailing text (e.g. "120px") returning the integer part or null if it starts with non-digit.
function parseString(str){
    var x11 = parseInt(str);
    return isNaN(x11) ? null : x11;
}
console.log(parseString('120px'));

//6. Implement isFiniteNumber(value) that returns true only for finite numeric values (reject numeric strings, Infinity, NaN, null, etc.) WITHOUT using Number.isFinite. Provide 4 passing and 4 failing test examples (comments).
function isFiniteNumber1(value){
    return typeof value === 'number' && !isNaN(value) && value !== Infinity && value !== -Infinity;
}
// isFiniteNumber1(123);
// isFiniteNumber1(4354);
// isFiniteNumber1(10.4);
// isFiniteNumber1(1253450);

// isFiniteNumber1("dsfds");
// isFiniteNumber1(NaN);
// isFiniteNumber1(null);
// isFiniteNumber1(Infinity);

//7. Remove leading and trailing spaces from the string "   hello world  ".
var x12 = "   hello world  ";
console.log(x12.trim());

//8. Get the substring "script" from "javascript" using two different methods (slice + substring).
var x13 = "javascript";
console.log(x13.slice(4))
console.log(x13.substring(4))

//9. Count how many times the letter 'a' appears in "Banana Mania" (case-insensitive).
var x14 = "Banana Mania";
console.log(x14.toLowerCase().split('').filter(c => c === 'a').length)

//10. Write a function reverseString(s) without using array reverse (iterate backwards).
function reverseString2(s){
    var str2='';
    for (var i=s.length-1; i>=0;i--){
        str2+=s[i];
    }
    return str2;
}
console.log(reverseString2("ahmed"));

//11. Write a function capitalizeWords(sentence) that turns "hello there friend" into "Hello There Friend".
function capitalizeWords2(ss){
    return ss.split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
console.log(capitalizeWords2("hello there friend"));
//12. Extract the domain (without protocol and path) from a URL string like "https://example.com/path/to/page" (result: example.com) using indexOf + slice.
function extractDomain(url) {
    var x15 = url.indexOf('//');
    var start = x15+2;
    var end = url.indexOf('/', start);
    return end >= 0 ? url.slice(start, end) : url.slice(start);
}
console.log(extractDomain("https://example.com/path/to/page"))
//13. Implement a simple substring search function naiveIndexOf(haystack, needle) that returns first index or -1 (do not call built-in indexOf inside the loop).
function naiveIndexOf(haystack, needle) {
    if (needle.length === 0) return 0;
    for (var k = 0; k <= haystack.length - needle.length; k++) {
        var found = true;
        for (var j = 0; j < needle.length; j++) {
            if (haystack[k + j] !== needle[j]) {
                found = false;
                break;
            }
        }
        if (found) return k;
    }
    return -1;
}
console.log(naiveIndexOf("hello world", "lo"))
//14. Buggy code: var s = 'hello'; if (s.toUpperCase = 'HELLO') { console.log('match'); }  // Fix and explain issue.
var x16 = 'hello';
if (x16.toUpperCase() =='HELLO'){  // i just add =
    console.log('match');
}
//15. Create an array of the numbers 1..5, then push 6 and unshift 0.
var arr1 = [1,2,3,4,5];
arr1.push(6);
arr1.unshift(0);
console.log(arr1);
//16. Remove the last element and store it. Remove the first element and store it.
var x17 = arr1.pop();
var x18 = arr1.shift();
console.log(x17+" "+x18)
//17. Use slice to copy the first 3 elements of [10,20,30,40,50] into a new array.
var arr2 = [10,20,30,40,50];
var arr3=arr2.slice(0,3);
console.log(arr3);
//18. Use splice on [1,2,3,4,5] to remove 3 and 4 and insert 'a','b'. Result should be [1,2,'a','b',5].
var arr4 = [1,2,3,4,5];
arr4.splice(2,2,'a','b')
console.log(arr4);
//19. Demonstrate the difference between slice and splice on the same starting array (show original after each).
var arr5 = [1,2,3,4,5,6,7,8,9,10];
arr5.slice(2,3);
console.log(arr5) //[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
arr5.splice(2,3);
console.log(arr5) //[1, 2, 4, 5, 6, 7, 8, 9, 10]
//20. Create a sparse array by assigning index 7 on a fresh [] then log length.
var arr6 = [];
arr6[7] = '';
console.log(arr6.length);
//21. Write a function compact(array) that returns a new array without falsy values (manual loop, no filter).
function compact(array) {
    var arr7 = [];
    for (var x19 = 0; x19 < array.length; x19++) {
        if ((array[x19])) {
            arr7.push(array[x19]);
        }
    }
    return arr7;
}
console.log(compact([10, 152, false, 2, 3, null, NaN]))

//22. Implement a manual array clone deepClone1D(a) for a 1D array without using slice/concat .
function deepClone1D(a) {
    var clone = [];
    for (let x20 = 0; x20 < a.length; x20++) {
        clone[x20] = a[x20];
    }
    return clone;
}
console.log(deepClone1D(arr5));

//23. Map [1,2,3] to their squares using map.
var arr8 = [1,2,3];
console.log(arr8.map(x21 => x21 ** 2));

//24. Filter [5,10,15,20] to keep values >= 12.
var arr9 = [5,10,15,20];
console.log(arr9.filter(value => value >= 12));

//25. Reduce [2,4,6] to product.
var arr10 = [2,4,6];
console.log(arr10.reduce((acc, x22) => acc * x22, 1))

//26. Implement arraySum(a) using reduce; then implement arraySumLoop(a) using a for loop. Confirm outputs equal.
function arraySum(a) {
    return a.reduce((sum, val) => sum + val, 0);
}
console.log(arraySum(arr5));
function arraySumLoop(a) {
    var sum2 = 0;
    for (var x23 = 0; x23 < a.length; x23++) {
        sum2 += a[x23];
    }
    return sum2;
}
console.log(arraySum(arr5));
console.log(arraySum(arr5) == arraySum(arr5));

//27. Given ['Ali','Sara','Kareem'] produce ['A','S','K'] (first letters) without using map (use for loop).
var arr11 = ['Ali', 'Sara', 'Kareem'];
var arr12 = [];
for (var x24 = 0; x24 < arr11.length; x24++) {
    arr12.push(arr11[x24][0]);
}
console.log(arr12);

//28. Implement unique(a) returning new array with duplicates removed (no ES6 Set). Complexity target: O(n^2) acceptable; comment how to improve.
function unique(a) {
    var arr13 = [];
    for (var x25 = 0; x25 < a.length; x25++) {
        var exists = false;
        for (var x26 = 0; x26 < arr13.length; x26++) {
        if (a[x25] === arr13[x26]) {
            exists = true;
            break;
        }
        }
        if (!exists) {
        arr13.push(a[x25]);
        }
    }
    return arr13;
}
console.log(unique([1,1,2,5,3,2,1,5,6,9,8,0,5,5,4]));

//29. Flatten one level: flatten1([1,[2,3],[4],5]) => [1,2,3,4,5] without using concat inside a loop (manual pushing and detection of Array).
function flatten1(arr) {
    var arr14 = [];

    for (var i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
        for (var j = 0; j < arr[i].length; j++) {
            arr14.push(arr[i][j]);
        }
        } else {
        arr14.push(arr[i]);
        }
    }
    return arr14;
}
console.log(flatten1([1,[1],2,[5,3],2,1,5,6,[9],8,0,5,5,4]));

//31. Create object person with name and age; add a new property city after creation.
var person = {
    name: "Ali",
    age: 30
};
person.city = "Cairo";
console.log(person);

//32. Access a property via bracket notation with a dynamic key variable.
var key = "age";
console.log(person[key]);

//33. Write function countKeys(obj) returning number of own enumerable properties (use for-in)
function countKeys(obj) {
    var count = 0;
    for (var key in obj) {
        if (obj.hasOwnProperty(key)) {
            count++;
        }
    }
    return count;
}
console.log(countKeys(person));

//39. List (as comments) 5 different values that coerce to false in ES5.
/*
1. false
2. 0
3. ""
4. null
5. undefined
*/
//40. safeToBoolean(v): return true only if v is strictly true, 'true', 1, or '1'; else false.
function safeToBoolean(v) {
    return v === true || v === 'true' || v === 1 || v === '1';
}
console.log(safeToBoolean(true));

//41. Create a Date for Jan 1, 2025 00:00 local.
var date = new Date(2025, 0, 1);
console.log(date);

//42. Get the current year from new Date().
var currentYear = new Date().getFullYear();
console.log(currentYear);

//43. Write function daysBetween(d1, d2) returning whole day difference (ignore DST intricacies; ms/(1000*60*60*24)).
function daysBetween(d1, d2) {
    var msPerDay = 1000 * 60 * 60 * 24;
    return Math.floor((d2 - d1) / msPerDay);
}
console.log(daysBetween(new Date(2025, 0, 1), new Date(2025, 7, 22)));

//44. Generate a random integer 1..100.
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(getRandomInt(1, 100));

//45. Round 4.567 to nearest integer, round down, and round up (three results).
console.log(Math.round(4.567));
console.log(Math.floor(4.567));
console.log(Math.ceil(4.567));

//46. randomIntArray(n, min, max): return array of length n with random ints (loop + push).
function randomIntArray(n, min, max) {
    var arr = [];
    for (var i = 0; i < n; i++) {
        arr.push(getRandomInt(min, max));
    }
    return arr;
}
console.log(randomIntArray(5, 1, 100));

//56. parsePriceList(str): Given "Apple:2.50;Orange:1.75;Banana:3" return object {Apple:2.5, Orange:1.75, Banana:3} (strings to numbers).
function parsePriceList(str) {
    var obj = {};
    var items = str.split(';');
    for (var i = 0; i < items.length; i++) {
        var parts = items[i].split(':');
        if (parts.length === 2) {
            obj[parts[0]] = parseFloat(parts[1]);
        }
    }
    return obj;
}
console.log(parsePriceList("Apple:2.50;Orange:1.75;Banana:3"));

//57. filterAndSortNumbers(mixedArray): keep only finite numbers then sort ascending (provide sample input and output). Use a numeric compare fn.
function filterAndSortNumbers(mixedArray) {
    var filtered = mixedArray.filter(function(item) {
        return typeof item === "number" && isFinite(item);
    });
    return filtered.sort(function(a, b) {
        return a - b;
    });
}
console.log(filterAndSortNumbers([1, 2, "3", 4, Infinity, 5, NaN, 6, null, 7, 8, 9, 10]));