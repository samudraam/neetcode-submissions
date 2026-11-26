


class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head) {
        let prev = null;
        let curr = head;

        while(curr) {
            //save next
            let dupe = curr.next;
            //write next to prev
            curr.next = prev;
            prev = curr;
            curr = dupe;
        }
        return prev;
    }
}
