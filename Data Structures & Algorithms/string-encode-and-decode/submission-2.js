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
        return encodedStr
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        console.log("str: ", str)
        const decodedStrs = new Array()

        for (let i = 0; i < str.length; i++) {
            const subString = str.slice(i)
            const nextSplitIndex = subString.indexOf("#")
            const lengthToRead = parseInt(subString.slice(0, nextSplitIndex + 1))

            i += nextSplitIndex + 1
            let strToPush = ""
            for (let j = i; j < i + lengthToRead; j++) {
                strToPush += str[j]
            }
            i += lengthToRead - 1
            decodedStrs.push(strToPush)
        }

        return decodedStrs
    }
}
