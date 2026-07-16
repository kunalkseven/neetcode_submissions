class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */

    /** Pseudocode
    Create an empty HashMap
    For each number in nums
        Increase its frequency
    Convert HashMap into an array
    Sort the array by frequency in descending order
    Take the first k elements
    Extract only the numbers
    Return the result
    **/


    topKFrequent(nums, k) {
        const hashMap = {};

        for(let num of nums){
            hashMap[num] = (hashMap[num] || 0) + 1
        }

        return Object.entries(hashMap)
        .sort((a,b)=> b[1]-a[1])
        .slice(0,k).map((item)=>item[0])
    }
}
