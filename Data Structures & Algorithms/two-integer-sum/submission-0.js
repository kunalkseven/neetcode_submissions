class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */


/**
Create an empty HashMap.

Loop through the array.

For each number

    complement = target - currentNumber

    If complement exists in HashMap
        return both indices

    Otherwise
        store current number and its index
**/

    twoSum(nums, target) {
        const hasMap = {}

        for(let i=0;i<=nums.length;i++){
            const total  = target - nums[i];

            if(hasMap[total] != undefined){
                return [hasMap[total],i]
            }else{
                hasMap[nums[i]] = i
            }
        }
    }
}
