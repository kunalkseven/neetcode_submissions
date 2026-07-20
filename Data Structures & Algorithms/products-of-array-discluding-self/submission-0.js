class Solution {
    /**
        FUNCTION productExceptSelf(nums)

            n = length of nums

            Create output array of size n

            // Prefix products
            prefix = 1

            FOR i = 0 TO n-1
                output[i] = prefix
                prefix = prefix * nums[i]

            // Suffix products
            suffix = 1

            FOR i = n-1 DOWNTO 0
                output[i] = output[i] * suffix
                suffix = suffix * nums[i]

            RETURN output
     */
    productExceptSelf(nums) {
        const n = nums.length;
        const output = new Array(n);

        // Store prefix products
        let prefix = 1;
        for(let i=0;i<n;i++){
            output[i] = prefix
            prefix = prefix * nums[i]
        }
        
        // Multiply by suffix products
        let suffix = 1;
        for(let i=n-1;i>=0;i--){
            output[i] = output[i] * suffix;
            suffix = suffix * nums[i]
        }

        return output
    }
}
