class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        if(nums.length === 0){
            return 0
        }

        const sorted_arr = nums.sort((a,b)=>a-b)

        let current = 1;
        let longest = 1;

        for(let i=1;i<sorted_arr.length;i++){
            if(sorted_arr[i] === sorted_arr[i - 1]){
                continue;
            }
            if(sorted_arr[i] === sorted_arr[i-1]+1){
                current++
            }else{
                longest = Math.max(longest,current);
                current = 1
            }
        }
        return Math.max(longest,current)
    }
}
