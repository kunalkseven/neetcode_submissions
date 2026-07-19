class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */

    /**
     FUNCTION encode(list_of_strings):

    SET encoded_string = ""

    FOR EACH string IN list_of_strings:
        APPEND length of string
        APPEND "#"
        APPEND string

    RETURN encoded_string
---------------------------------------------

    FUNCTION decode(encoded_string):

    CREATE empty list result
    SET i = 0

    WHILE i is less than length of encoded_string:

        SET j = i

        // Find the separator '#'
        WHILE character at position j is not '#':
            INCREMENT j

        // Read the length
        SET length = integer value of substring from i to j

        // Extract the original string
        SET word = substring starting at (j + 1)
                   with length = length

        ADD word to result

        // Move to the next encoded string
        SET i = j + 1 + length

    RETURN result
     **/
    encode(strs) {
        let encoded = "";

        for (const str of strs) {
            encoded += str.length + "#" + str;
        }

        return encoded;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const result = [];
        let i = 0;

        while (i < str.length) {
            let j = i;

            // Find the '#'
            while (str[j] !== "#") {
                j++;
            }

            // Get the length
            const length = Number(str.substring(i, j));

            // Extract the word
            const word = str.substring(j + 1, j + 1 + length);

            result.push(word);

            // Move to the next encoded string
            i = j + 1 + length;
        }

        return result;
    }
}