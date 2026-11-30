class Node {
	constructor(val) {
		this.val = val;
		this.prev = null;
		this.next = null;
	}
}

class DoublyLinkedList {
	constructor() {
		this.head = null;
		this.size = 0;
	}

	addAtHead(val) {
		const newNode = new Node(val);
		if (this.head) {
			this.head.prev = newNode;
		}
		newNode.next = this.head;
		this.head = newNode;
		this.size++;
	}

	addAtTail(val) {
		const newNode = new Node(val);
		if (!this.head) {
			this.head = newNode;
		} else {
			let curr = this.head;
			while (curr.next) {
				curr = curr.next;
			}
			newNode.prev = curr;
			curr.next = newNode;
		}
		this.size++;
	}

	addAtIndex(val, index) {
		if (index < 0 || index > this.size) return;
		if (index === 0) {
			this.addAtHead(val);
		} else {
			let curr = this.head;
			for (let i = 0; i < index - 1; i++) {
				curr = curr.next;
			}
			const newNode = new Node(val);
			const temp = curr.next;
			if (temp) {
				temp.prev = newNode;
			}
			newNode.prev = curr;
			curr.next = newNode;
			newNode.next = temp;
			this.size++;
		}
	}

	deleteAtIndex(val, i) {}

	// Prints forward AND backward to verify `.prev` pointers are intact!
	print() {
		let current = this.head;
		let tail = null;
		let forward = "";

		while (current) {
			forward += current.val + " <-> ";
			tail = current;
			current = current.next;
		}
		forward += "null";

		let backward = "";
		while (tail) {
			backward += tail.val + " <-> ";
			tail = tail.prev;
		}
		backward += "null";

		console.log("Forward: ", forward);
		console.log("Backward:", backward);
	}
}

const dll = new DoublyLinkedList();
dll.addAtHead(30);
dll.addAtTail(40);
dll.addAtIndex(10, 1);
dll.print();
