// 1. Select the first <div> on the page using getElementsByTagName and log its innerHTML.
console.log(document.getElementsByTagName("div")[0].innerHTML);
// 2. Using getElementById change the text of #my-p to "Hello DOM".
document.getElementById("my-p").innerText="Hello DOM";
// 3. Use querySelector to select the element with class "target-div" and log its nodeName.
console.log(document.querySelector(".target-div").nodeName);
// 4. Use querySelectorAll to count how many <div> elements exist; log the count.
var list = document.querySelectorAll("div");
console.log(list.length)
// 5. Use getElementsByName on the email input (name="user-email") and set its value to "user@test.com".
document.getElementsByName("user-email")[0].value="user@test.com";
// 6. Check if the text input has a "name" attribute; if not add name="user-name" via setAttribute.
if(!document.querySelector("[type = text]").hasAttribute("name")){
    document.querySelector("[type = text]").setAttribute("name","user-name")
}else{
    console.log(document.querySelector("[type = text]").hasAttribute("name"))
}
// 7. Append the string " - UPDATED" to the existing innerText of #my-p (keep original text).
document.getElementById("my-p").innerText += " - UPDATED";
// 8. Create Images slider that work automatically and with next/prev/start/stop buttons.
function createImageSlider(images, interval) {
    var currentIndex = 0;
    var nextButton = document.createElement("button");
    nextButton.innerText = "Next";
    var prevButton = document.createElement("button");
    prevButton.innerText = "Prev";
    var startButton = document.createElement("button");
    startButton.innerText = "Start";
    var stopButton = document.createElement("button");
    stopButton.innerText = "Stop";
    var sliderContainer = document.createElement("div");
    var imgElement = document.createElement("img");
    imgElement.style.width = "500px";
    imgElement.style.height = "400px";
    imgElement.src = images[currentIndex];
    sliderContainer.appendChild(imgElement);
    document.body.appendChild(sliderContainer);
    document.body.appendChild(prevButton);
    document.body.appendChild(nextButton);
    document.body.appendChild(startButton);
    document.body.appendChild(stopButton);
    var intervalId = null;
    var slider = {
        next: function() {
            currentIndex = (currentIndex + 1) % images.length;
            imgElement.src = images[currentIndex];
        },
        prev: function() {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            imgElement.src = images[currentIndex];
        },
        start: function() {
            if (!intervalId) {
                intervalId = setInterval(function() {
                    currentIndex = (currentIndex + 1) % images.length;
                    imgElement.src = images[currentIndex];
                }, interval);
            }
        },
        stop: function() {
            clearInterval(intervalId);
            intervalId = null;
        }
    };
    nextButton.addEventListener("click", function() {
        clearInterval(intervalId);
        slider.next();
    });
    prevButton.addEventListener("click", function() {
        clearInterval(intervalId);
        slider.prev();
    });
    startButton.addEventListener("click", function() {
        slider.start();
    });
    stopButton.addEventListener("click", function() {
        slider.stop();
    });
    return slider;
}
var images = [
"./resorces/i1.jpg",
"./resorces/i2.jpg",
"./resorces/i3.jpg",
"./resorces/i4.jpg",
"./resorces/i5.jpg",
"./resorces/i6.jpg"
];
createImageSlider(images, 3000);
// 9. Set the placeholder of the text input to "Type your full name" using setAttribute.
document.getElementsByName("user-name")[0].setAttribute("placeholder", "Type your full name");
// 10. Log whether the email input has attribute "required"; if missing add it.
console.log(document.getElementsByName("user-email")[0].hasAttribute("required"));
document.getElementsByName("user-email")[0].setAttribute("required","required");
// 11. Write function getSelectedValue(selectId) returning the current selected option value.
function getSelectedValue(selectId){
    var e = document.getElementById(selectId);
    return e.options[e.selectedIndex].value;
}
console.log(getSelectedValue("my-select"))
// 12. Loop through all options of the select and log each option's text and value.
var op = document.getElementById("my-select")
console.log(op.innerText)
for(var i=0 ; i<op.length;i++){
    console.log(op[i].value);
}
// 13. Programmatically select the option with value "EG".
for(var i=0 ; i<op.length;i++){
    if(op.options[i].value === "EG"){
        op.selectedIndex = i;
        break;
    }
}

// 14. Create function selectByText(selectId, text) that selects the first option whose text matches exactly.
function selectByText(selectId, text){
    for(var i=0 ; i<op.length;i++){
        if(op.options[i].text === text){
            op.selectedIndex = i;
            break;
        }
    }
}
selectByText("my-select","United Kingdom")
// 15. Replace innerHTML of #div-2 with a <p><b>Bold Text</b></p> (ensure bold renders, not printed literally).
document.getElementById("div-2").innerHTML = '<p><b>Bold Text</b></p>';
// 16. Add classes class-a and class-b to #div-2 then remove class-b (using classList).
document.getElementById("div-2").classList.add("class-a");
document.getElementById("div-2").classList.add("class-b");
document.getElementById("div-2").classList.remove("class-b");
// 17. Toggle class "hidden" on #div-2 twice; comment final visibility.
document.getElementById("div-2").classList.toggle("hidden");
document.getElementById("div-2").classList.toggle("hidden");
// it is not hidden
// 18. Create function insertAfter(refNode, newNode) that inserts newNode immediately after refNode.
function insertAfter(refNode, newNode){
    return document.getElementById(refNode).insertAdjacentElement("afterend", newNode);
}
var myDiv = document.createElement("div");
myDiv.innerText = "Hello World";
insertAfter("div-2",myDiv)
// 19. Create a new <div> saying "Dynamic Box" with yellow background and append inside #div-2.
var newDiv = document.createElement("div");
newDiv.innerText = "Dynamic Box";
newDiv.style.backgroundColor = "yellow";
document.getElementById("div-2").appendChild(newDiv);
// 20. Insert a new <p> BEFORE the first child of #div-2 (insertBefore).
var newP = document.createElement("p");
newP.innerText = "newP";
document.getElementById("div-2").insertAdjacentElement("afterBegin", newP);
// 21. Insert a <span> with text "AFTER END" right after #div-2 using insertAdjacentHTML.
var newSpan = document.createElement("span");
newSpan.innerText = "newSpan";
document.getElementById("div-2").insertAdjacentElement("afterend", newSpan);
// 22. Form onsubmit: prevent default and log values of text, email, and select inputs.
document.getElementById('myForm').addEventListener('submit', function(event) {
event.preventDefault();
var textValue = document.getElementById('my-input').value;
var emailValue = document.getElementById('my-email').value;
var selectValue = document.getElementById('my-select').value;
console.log('Text Input:', textValue);
console.log('Email Input:', emailValue);
console.log('Select Input:', selectValue);
});
// 23. Add input event on the text input that logs its length whenever it changes.
var textInput = document.querySelector('input');
textInput.addEventListener('input', () => {
console.log(`Input length: ${textInput.value.length}`);
});

// 24. Write validateEmailSimple(value) returning true if value contains both '@' and '.'; add 2 passing / 2 failing examples (comments).
function validateEmailSimple(value) {
return value.includes('@') && value.includes('.');
}
console.log(validateEmailSimple("hassan@mail.com"));
console.log(validateEmailSimple("mah.nddf@domain.org"));
console.log(validateEmailSimple("jknsdjkvgd.com")); 
console.log(validateEmailSimple("dxvabsdvk@mailcom"));
// 25. Create an element, append it to #div-2, then remove it using parent.removeChild(child).
var elem = document.createElement("div");
document.getElementById("div-2").appendChild(elem);
document.getElementById("div-2").removeChild(elem);
// 25. Create an element, append it to <div id="wrapper">
//   <p id="first">First</p>
//   <p id="second">Second</p>
// </div>
var wrapper = document.createElement("div");
var firstPara = document.createElement("p");
firstPara.id = "first";
firstPara.innerText = "First";
var secondPara = document.createElement("p");
secondPara.id = "second";
secondPara.innerText = "Second";
wrapper.appendChild(firstPara);
wrapper.appendChild(secondPara);
document.body.appendChild(wrapper);
document.getElementById("first").insertAdjacentElement("afterend", document.createElement("div").innerText = "Inserted Div");

// 26. Clone #div-2 , set clone id="div-2-clone", and insert it after original using insertAfter.
var clone = document.getElementById("div-2").cloneNode(true);
clone.id = "div-2-clone";
insertAfter("div-2", clone);
// 27. Highlight all text & email inputs (green border) in a function highlightInputs(form) and call it on DOMContentLoaded.
function highlightInputs(form) {
  var textInput = form.querySelector('input[type="text"]');
  var emailInput = form.querySelector('input[type="email"]');
  textInput.style.border = "2px solid green";
  emailInput.style.border = "2px solid green";
}
document.addEventListener("DOMContentLoaded", function() {
  highlightInputs(document.getElementById('myForm'));
});

// 28. Build function buildCard(title, content) returning <div class="card"> with an <h3> and <p>; append two cards to body.
function buildCard(title, content) {
  var card = document.createElement("div");
  card.className = "card";
  var cardTitle = document.createElement("h3");
  cardTitle.innerText = title;
  var cardContent = document.createElement("p");
  cardContent.innerText = content;
  card.appendChild(cardTitle);
  card.appendChild(cardContent);
  return card;
}
document.body.appendChild(buildCard("Card 1", "first card"));
document.body.appendChild(buildCard("Card 2", "second card"));

// 29. Add delegated click listener on body logging when a .card is clicked.
document.body.addEventListener("click", function(event) {
  if (event.target.closest(".card")) {
    console.log("Card clicked:", event.target.closest(".card").querySelector("h3").innerText);
  }
});

// 30. Reflection (comment): Which two tasks were most challenging and why?
// i think q8 and q28
// 31. create and unordered list dynamically with at 10 items, the odd list items should have class "odd" and even items "even", -create the two classes in your CSS file-
var ul = document.createElement("ul");
for (var i = 1; i <= 10; i++) {
  var li = document.createElement("li");
  li.innerText = "Item " + i;
  li.className = (i % 2 === 0) ? "even" : "odd";
  ul.appendChild(li);
}
document.body.appendChild(ul);