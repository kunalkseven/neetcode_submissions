class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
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
