// LC 102. Binary Tree Level Order Traversal

import { buildTree } from "../utils/index.js";

// Recursion approach
let levelOrder = function(root) {
  if(!root) return [];
  let ans = [];

  let traverse = (curr, level) => {
    if(!ans[level]) ans[level] = [];

    ans[level].push(curr.val);

    curr.left && traverse(curr.left, level + 1);
    curr.right && traverse(curr.right, level + 1);
  }

  traverse(root, 0);
  return ans;
}

const treeInput1 = buildTree([3,9,20,null,null,15,7]);
console.log(levelOrder(treeInput1));

const treeInput2 = buildTree([1]);
console.log(levelOrder(treeInput2));

const treeInput3 = buildTree([]);
console.log(levelOrder(treeInput3));