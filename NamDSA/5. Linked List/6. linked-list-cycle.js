// LC 141. Linked List Cycle

import { arrayToCyclicList } from "../utils/index.js";

let hasCycle = function(head) {
  let slow = head;
  let fast = head;

  while(fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if(slow === fast) {
      return true;
    }
  }
  return false;
}

let list1 = arrayToCyclicList([3,2,0,-4], 1);
console.log(hasCycle(list1));

let list2 = arrayToCyclicList([3,2,0,-4, 7, 11, 32], 5);
console.log(hasCycle(list2));

let list3 = arrayToCyclicList([11,22], 0);
console.log(hasCycle(list3));

let list4 = arrayToCyclicList([1], -1);
console.log(hasCycle(list4));

let list5 = arrayToCyclicList([]);
console.log(hasCycle(list5))