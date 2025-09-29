class Node{
    constructor(data){
        this.data = data;
        this.next = null;
    }
}
class LinkedList{
    constructor(){
        this.head = null;
        this.size = 0;
    }
    add(data){
        const newNode = new Node(data);
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
        return newNode;
    }
    removeStart(data){
        if (!this.head) return null;
        const removedNode = this.head;
        this.head = this.head.next;
        this.size--;
        return removedNode;
    }
    removeEnd(data){
        if (!this.head) return null;
        if (!this.head.next){
            const removedNode = this.head;
            this.head= null;
            this.size--;
            return removedNode;
        }
        let current = this.head;
        while(current.next.next){
            current = current.next;
        }
        const removedNode = current.next;
        current.next = null;
        this.size--;
        return removedNode;
    }
    display(){
        let current = this.head;
        let result = '';
        while(current){
            result += current.data + (current.next ? ' --> ' : '');
            current = current.next;
        }
        console.log(result);
    }
    getSize(){
        return this.size;
    }
    reverse(){
        let prev = null;
        let current = this.head;
        let next = null;
        while(current){
            next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        this.head = prev;
        return this.head;
    }
}
const list = new LinkedList();
 function displayList() {
      let current = list.head;
      let listContainer = document.getElementById("listContainer");
      listContainer.innerHTML = "";
      while (current) {
        let nodeElement = document.createElement("div");
        nodeElement.className = "node";
        nodeElement.textContent = current.data;
        let arrowElement = document.createElement("span");
        arrowElement.className = "arrow";
        arrowElement.textContent = "→";
        listContainer.appendChild(nodeElement);
        if (current.next) {
          listContainer.appendChild(arrowElement);
        }
        current = current.next;
      }
    }

    function addNode() {
        let inputValue = document.getElementById("valueInput").value;
        if (inputValue === "") {
            alert("Please enter a value.");
            return;
        }
        list.add(inputValue);
        document.getElementById("valueInput").value = "";
        displayList();
        const nodes = document.querySelectorAll("#listContainer .node");
        const newNode = nodes[nodes.length - 1];
        if (newNode) {
            newNode.classList.add("fade-in");
            newNode.addEventListener("animationend", () => {
            newNode.classList.remove("fade-in");
            }, { once: true });
        }
    }

    function removeFirst() {
        if (list.size === 0) {
        alert("The list is empty. Cannot remove.");
        return;
        }
      const nodes = document.querySelectorAll("#listContainer .node");
        if (nodes.length > 0) {
        const firstNode = nodes[0];
        firstNode.classList.add("fade-out");
        firstNode.addEventListener("animationend", function() {
            list.removeStart();
            displayList();
        }, { once: true });
        }
    }

    function removeLast() {
        if (list.size === 0) {
        alert("The list is empty. Cannot remove.");
        return;
        }
        const nodes = document.querySelectorAll("#listContainer .node");
        if (nodes.length > 0) {
        const lastNode = nodes[nodes.length - 1];
        lastNode.classList.add("fade-out");
        lastNode.addEventListener("animationend", function() {
            list.removeEnd();
            displayList();
        }, { once: true });
        }
    }
    function reverseList(){
        if (list.size === 0) {
        alert("The list is empty. add Values.");
        return;
        }
        list.reverse();
        displayList();
    }
    function getSize() {
      alert("Size of Linked List: " + list.getSize());
    }