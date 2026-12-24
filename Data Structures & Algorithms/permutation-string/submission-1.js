class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
    if (s1.length > s2.length) {
        return false;
    }

    const s1Freq = new Map();
    const windowFreq = new Map();

    // Build frequency map for s1
    for (const char of s1) {
        s1Freq.set(char, (s1Freq.get(char) || 0) + 1);
    }

    // Build frequency map for the first window
    for (let i = 0; i < s1.length; i++) {
        windowFreq.set(s2[i], (windowFreq.get(s2[i]) || 0) + 1);
    }

    // Compare frequency maps
    function matches() {
        for (const [char, count] of s1Freq) {
            if ((windowFreq.get(char) || 0) !== count) {
                return false;
            }
        }

        return true;
    };

    if (matches()) {
        return true;
    }

    // Slide the window
    for (let right = s1.length; right < s2.length; right++) {
        const incoming = s2[right];
        const outgoing = s2[right - s1.length];

        windowFreq.set(
            incoming,
            (windowFreq.get(incoming) || 0) + 1
        );

        windowFreq.set(
            outgoing,
            windowFreq.get(outgoing) - 1
        );

        if (matches()) {
            return true;
        }
    }

    return false;

    }
}
