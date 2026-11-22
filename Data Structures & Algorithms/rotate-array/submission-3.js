class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    rotate(nums, k) {
        let change = 0;
        let moveTo = 0;
        let rotatedArr = new Array(nums.length);
        while (change < nums.length){
          //gives us the position we will move change to
          moveTo = (change + k) % nums.length;
          rotatedArr[moveTo] = nums[change];
          change++;
        }
      for(let n in nums){
        nums[n] = rotatedArr[n];
      }
      console.log(nums);
    }
}