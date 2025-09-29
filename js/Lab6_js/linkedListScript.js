function Node(value) {
this.value = value;
this.next = null;
}
function LinkedList() {
this.head = null;
this.tail = null;
this.length = 0;
}

LinkedList.prototype.push = function(value) {
var newNode = new Node(value);
if (!this.head) {
this.head = newNode;
this.tail = newNode;
} else {
this.tail.next = newNode;
this.tail = newNode;
}
this.length++;
};

LinkedList.prototype.pop = function() {
if (!this.head) return null;
var current = this.head;
var prev = null;
while (current.next) {
prev = current;
current = current.next;
}
if (prev) {
prev.next = null;
this.tail = prev;
} else {
this.head = null;
this.tail = null;
}
this.length--;
return current.value;
};
LinkedList.prototype.display = function() {
    var current = this.head;
    var values = [];
    var listContainer = document.getElementById("listContainer");
    listContainer.innerHTML = "";
    while (current) {
        var nodeElement = document.createElement("div");
        nodeElement.className = "node";
        nodeElement.textContent = current.value;
        var arrowElement = document.createElement("span");
        arrowElement.className = "arrow";
        arrowElement.textContent = " -> ";
        listContainer.appendChild(nodeElement);
        if (current.next) {
            listContainer.appendChild(arrowElement);
        }
        values.push(current.value);
        current = current.next;
    }
    console.log(values.join(" "));
    return values;
};
var Llist = new LinkedList();

function displayPushedValue() {
    var inputValue = document.getElementById("valueInput").value;
    if(inputValue === "") {
        alert("Please enter a value.");
        return;
    }else{
        Llist.push(inputValue);
    }
    Llist.display();
    }
function displayPop() {
    if (Llist.length === 0) {
        alert("The list is empty. Cannot pop.");
        return;
    }
    const nodes = document.querySelectorAll("#listContainer .node");
    if (nodes.length > 0) {
        const lastNode = nodes[nodes.length - 1];
        lastNode.classList.add("fade-out");
        lastNode.addEventListener("animationend", function() {
            Llist.pop();
            Llist.display();
        }, { once: true });
    }
}
