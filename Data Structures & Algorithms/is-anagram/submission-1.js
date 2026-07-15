class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length != t.length){
            return false
        }
        const hasMap = {}

        for(let char of s){
            hasMap[char] = (hasMap[char] || 0) + 1
        }


        for(let char of t){
            if(!hasMap[char]){
                return false
            }
            hasMap[char]--
        }

        return true

    }
}
