class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */

/** 
 Create a HashMap

For every word

    Sort the word

    If sorted word is not in map
        create an empty array

    Push the original word

Return all map values
 **/

    groupAnagrams(strs) {
        const hasMap = {};

        for(let word of strs){
            const sorted_word = word.split('').sort().join('')

            if(!hasMap[sorted_word]){
                hasMap[sorted_word] = []
            }

            hasMap[sorted_word].push(word)
        }
        return Object.values(hasMap)
    }
}
