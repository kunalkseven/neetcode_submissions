class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const hasMap = {}
        for(let num of nums){
            if(hasMap[num]){
                return true
            }
            hasMap[num] = true
        }
        return false
    }
}
