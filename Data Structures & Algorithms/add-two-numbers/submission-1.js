

class Solution {
    /**
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
      // create a new dummy head (might not need this?)
      let dummy = new ListNode(-1)
      let tail = dummy;
      let carry = 0;

      while (l1 || l2 || carry){
        let sum = carry + (l1?.val || 0 ) + (l2?.val || 0 );
        let nodeVal = sum % 10;
        carry = Math.floor(sum / 10);

        //create a list node for nodeVal
        let node = new ListNode(nodeVal);

        //append to tail and iterate forward
        tail.next = node;
        tail = tail.next

        // advance l1 and l2
        if (l1 && l2){
          l1 = l1.next;
          l2 = l2.next;
        }
        else if (l1 && !l2){
          l1 = l1.next;
        }
        else if (!l1 && l2){
          l2 = l2.next;
        }

      }

      return dummy.next;
    }
}
