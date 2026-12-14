class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        // let l = 0;
        // let size = 0;
        // let set = new Set();

        // for(let i = 0; i < s.length; i++) {
        //     while(set.has(s[i])) {
        //         set.delete(s[l])
        //         l++;
        //     }

        //     set.add(s[i]);
        //     size = Math.max(size, i - l + 1)

        // }

       
        // return size;

        let left = 0;
        const lastSeen = new Map();
        let maxLength = 0

        for (let i = 0; i < s.length; i++) {
            if(lastSeen.has(s[i]) && lastSeen.get(s[i]) >= left) {
                left = Math.max(lastSeen.get(s[i]) + 1, left)
            }

            lastSeen.set(s[i], i)

            const currentLength = i - left + 1

            maxLength = Math.max(currentLength, maxLength)
        }

        return maxLength
    }
}
