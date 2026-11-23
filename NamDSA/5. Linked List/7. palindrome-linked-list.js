// LC 34. Palindrome Linked List

import { arrayToList } from "../utils/index.js";

let isPalindrome = function(head) {
  let slow = head;
  let fast = head;

  // Reach till half
  while(fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Reverse the second half using slow pointer
  let prev = null;
  while(slow) {
    let temp = slow.next;
    slow.next = prev;
    prev = slow;
    slow = temp;
  }

// Compare prev and head's value
  while(prev) {
    if(prev.val !== head.val) {
      return false;
    }
    prev = prev.next;
    head = head.next;
  }
  return true;
}

const ll1 = arrayToList([1, 2, 2, 1]);
console.log(isPalindrome(ll1));

const ll2 = arrayToList([1, 2, 3, 2, 1]);
console.log(isPalindrome(ll2));

const ll3 = arrayToList([1, 2, 3, 1]);
console.log(isPalindrome(ll3));