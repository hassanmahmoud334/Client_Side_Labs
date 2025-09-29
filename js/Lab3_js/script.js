//1. Open a new window with a specific URL and size, then close it after 3 seconds using JavaScript.
var newWin;
function openWin() {
    newWin = window.open("https://google.com", "_blank", "width=600,height=400");
}

function closeWin() {
    if (newWin && !newWin.closed) {
    setTimeout(() => {
        newWin.close();
    }, 3000);
    }
}

// 2. Display the browser's user agent string in an alert.
//alert(navigator.userAgent);
// 3. Use `navigator` to detect if the browser is online or offline and log the result.
window.navigator.onLine;
// 4. Write code to reload the current page after 5 seconds.
//setTimeout(()=>{window.location.reload();},5000)
// 5. Get the current page URL, protocol, and hostname using `location` and log them.
console.log(window.location.href);
console.log(window.location.protocol);
console.log(window.location.host);
// 6. Use `history` to go back one page, then forward one page (write the code, don't actually run it).
window.history.back(1);
window.history.go(1);
// 7. Show the screen width and height in a div -change the div content- on the page.
var w=screen.width;
var h = screen.height;
window.document.getElementById("screenSize").textContent=`Width: ${w}px,height: ${h}px`
// 8. Use `setTimeout` to change the content of a hyperlink -a- with a new content after 2 seconds, and provide a button to cancel it.
setTimeout(()=>{window.document.getElementById("a").textContent="Go To Google"},2000)
// 9. Use `setInterval` to update the time  on the page title every second, and a button to stop it.
var intervalId;
function startClock() {
    intervalId = setInterval(() => {
        var now = new Date();
        var timeString = now.toLocaleTimeString();
        document.title = timeString;
    }, 1000);
    }
    function stopClock() {
        clearInterval(intervalId);
        document.title = "Clock Stopped";
    }
// 10. Show a confirm dialog asking "Do you want to continue?" and log the user's choice("user said yes", "user said no").
// var userRes = confirm("Do you want to continue?");
if (userRes){
    console.log("user said Yes")
}else{
    console.log("user said No")
}
// ---
// DOM Traversal (Nodes, Elements, Collections)

// 11. Select the first `<ul>` in the document and log its `childNodes` and `children` properties. Explain the difference in a comment.
console.log(document.getElementById("uls").childNodes);
console.log(document.getElementById("uls").children);
// childNodes returns ALL child nodes:
// text nodes is added when is a space between two element

// 12. Write a function that logs the tag names of all direct child elements of `<body>`.
function logTags() {
    var bodyChildren = document.body.children;
    for (var i = 0; i < bodyChildren.length; i++) {
    console.log(bodyChildren[i].tagName);
    }
}
logTags();
// 13. Given a parent element, loop through its `childNodes` and log only the nodes that are elements (not text/comments).
var parent = document.getElementById('parent');
    parent.childNodes.forEach(node => {
    if (node.nodeType === Node.ELEMENT_NODE) {
        console.log(node);
    }
    });
// 14. Use `firstChild` and `firstElementChild` on a container and explain the difference in a comment.
var container = document.getElementById('container');
var firstChild = container.firstChild; //it can log first child include comment or text
console.log(firstChild);
var firstElementChild = container.firstElementChild; //it ignore comment and text
console.log(firstElementChild); 
// 15. Write code to get all `<li>` elements inside a `<ul>` using `children` and explain the difference.
var  liElements = document.getElementById("uls").children;
var arr = Array.from(liElements);
console.log(arr);

// 17. Write a function that logs all sibling elements of a given element (excluding itself).
function logSiblings(element) {
    const siblings = Array.from(element.parentNode.children).filter(sibling => sibling !== element);
    siblings.forEach(sibling => console.log(sibling));
}
logSiblings(document.getElementById("uls"));
// 18. Use `nextSibling` and `nextElementSibling` to traverse from the first child to the last child of a `<ul>`, logging each node.
var uls = document.getElementById("uls");
var node = uls.firstChild;
while (node) {
    console.log(node);
    node = node.nextSibling;
}
var elem = uls.firstElementChild;
while (elem) {
    console.log(elem);
    elem = elem.nextElementSibling;
}
// 19. Count how many element children a given node has (not using `children.length`).
function countElementChildren(node) {
    var count = 0;
    node.childNodes.forEach(child => {
    if (child.nodeType === Node.ELEMENT_NODE) {
        count++;
    }
    });
    return count;
}
console.log(countElementChildren(uls))
// 20. Write a function that takes the first form element and logs the names and values of all its input fields using the `elements` collection.
function logFormInputs() {
    var form = document.forms[0];
    for (let i = 0; i < form.elements.length; i++) {
    var field = form.elements[i];
    if (field.tagName === 'INPUT' && field.name) {
        console.log(`Name: ${field.name}, Value: ${field.value}`);
    }
    }
}
logFormInputs();
// 21. Access all forms in the document using `document.forms` and log their names.
var forms = Array.from(document.forms);

forms.forEach(form => {
    console.log(form.name);
});
// 22. Access all images in the document using `document.images` and log their `src` attributes.
var images = Array.from(document.images);

images.forEach(img => {
    console.log(img.src);
});
// 23. Write a function that takes a form and disables all its input fields using the `elements` collection.
function disableFormInputs(form) {
    for (var i = 0; i < form.elements.length; i++) {
    var element = form.elements[i];
    if (element.tagName === 'INPUT') {
        element.disabled = true;
    }
    }
}
disableFormInputs(document.forms[0]);
// 24. Use `Array.from` to convert `document.images` to an array and filter images with width > 100px.
var imagesArray = Array.from(document.images);
var largeImages = imagesArray.filter(img => img.width > 100)
console.log(largeImages);
