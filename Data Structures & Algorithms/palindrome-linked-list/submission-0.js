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
     * @param {ListNode} head
     * @return {boolean}
     */
    isPalindrome(head) {
        let tail = head;
        let array = [];
        while(tail){
            array.push(tail.val);
            tail = tail.next;
        }
        console.log(array);

        let left = 0;
        let right = array.length -1;

        while(left <= right){
            if (array[left] != array[right]){
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}
