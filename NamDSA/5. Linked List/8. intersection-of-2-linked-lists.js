// LC 160. Intersection of Two Linked Lists

import { arrayToList } from "../utils/index.js";

// 2 approaches to solve this
// Approach 1 - Using set.
// Approach 2 - You can solve LeetCode 160 (Intersection of Two Linked Lists) in $O(1)$ space using two pointers by 
// having each pointer traverse both lists back-to-back.


// Solved using Approach 2
let getIntersectionNode = function(headA, headB) {
  let currA = headA;
  let currB = headB;

  while(currA !== currB) {
      currA = (currA === null) ? headB : currA.next;
      currB = (currB === null) ? headA : currB.next;
  }

  return currA;
}
