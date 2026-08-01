class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const str = s.toLowerCase().replace(/[^a-z0-9]/g,"")
        let Left = 0;
        let Right = str.length - 1;

        while(Left < Right){
            if(str[Left] !== str[Right]){
                return false
            }
            Left++;
            Right--;
        }
        return true
    }
}
