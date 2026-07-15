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
        const s_hasMap = {}
        const t_hasMap = {}

        for(let char of s){
            s_hasMap[char] = (s_hasMap[char] || 0) + 1
        }

        for(let char of t){
            if(t_hasMap[char] === undefined){
                t_hasMap[char] = 1
            }else{
                t_hasMap[char]++;
            }
        }

        for(let char in s_hasMap){
            if(s_hasMap[char] != t_hasMap[char]){
                return false
            }
        }
        return true
    }
}
