// LC 19. Remove Nth Node From End of List

import { arrayToList, listToArray } from "../utils/index.js";

function ListNode(val, next) {
  this.val = (val === undefined ? 0 : val);
  this.next = (next === undefined ? null: next);
}

// Solved using one pass
let removeNthFromEnd = function(head, n) {
  let sentinel = new ListNode();
  sentinel.next = head;

  let slow = sentinel;
  let fast = sentinel;

  for(let i=0; i<n; i++) {
    fast = fast.next;
  }

  while(fast.next) {
    slow = slow.next;
    fast = fast.next;
  }

  slow.next = slow.next.next;

  return sentinel.next;
}

let ll1 = arrayToList([1,2,3,4,5]);
console.log(listToArray(removeNthFromEnd(ll1, 2)));

let ll2 = arrayToList([1,2,3,4,5,6,7,8,9]);
console.log(listToArray(removeNthFromEnd(ll2, 6)));

let ll3 = arrayToList([1]);
console.log(listToArray(removeNthFromEnd(ll3, 1)));

let ll4 = arrayToList([1,2]);
console.log(listToArray(removeNthFromEnd(ll4, 1)));

