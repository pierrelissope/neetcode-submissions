class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encodedStr = ""

        for (const str of strs) {
            encodedStr += String(str.length) + "#"
            encodedStr += str
        }
        return encodedStr;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const decodedStrs = new Array()

        //5#Hello5#World 

        for (let i = 0; i < str.length; i++) {
            const separatorIndex = str.indexOf("#", i)
            const lengthToRead = parseInt(str.slice(i, separatorIndex))

            i = separatorIndex + 1

            const strToPush = str.slice(i, i + lengthToRead)
            decodedStrs.push(strToPush)

            i += lengthToRead - 1;
        }
        return decodedStrs
    }
}
