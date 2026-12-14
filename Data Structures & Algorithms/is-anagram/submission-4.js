class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

    //    if (s.length !== t.length){
    //     return false
    //    } else if (s.split("").sort().join("") !== t.split("").sort().join("")){
    //     return false
    //    }

    //    return true


        // More optimal
        if (s.length !== t.length) return false;

  const map = new Map();

  // Count characters in the first string
  for (const char of s) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  // Subtract characters in the second string
  for (const char of t) {
    if (!map.has(char) || map.get(char) === 0) {
      return false;
    }

    map.set(char, map.get(char) - 1);
  }

  return true;

        

        


        
        
    }
}
