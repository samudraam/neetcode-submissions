/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        let carry = 0;
        let head = new ListNode(-1);
        let tail = head;
        while (l1 || l2 || carry){
            let sum = carry + (l1?.val || 0) + (l2?.val || 0);
            let nodeVal = sum % 10;
            carry = Math.floor(sum/10);

            let node = new ListNode(nodeVal);
            tail.next = node;
            tail = tail.next;

            if (l1){
                l1 = l1.next;
            }
            if (l2){
                l2 = l2.next;
            }
        }
      return head.next;
    }
}
