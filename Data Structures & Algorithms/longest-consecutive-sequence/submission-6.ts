class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        let numSet = new Set(nums);
        const uniqueNums = Array.from(numSet);
        console.log(uniqueNums);
        if(uniqueNums.length===0)return 0
        let highest_count = 1;
        let count = 0;
        let num;
        let i = 0;
        while (i <= uniqueNums.length - 1) {
            num = uniqueNums[i];

            // console.log(
            //     `currentnum:${num} fresh start count:${count}, current highestcount:${highest_count}`,
            // );
            // console.log(`will this go in the if:${!numSet.has(num - 1)}`);

            if (!numSet.has(num - 1)) {
                count++;
                while (numSet.has(num + 1)) {
                    count++;
                    num++;
                    // console.log(`incremented ++${count} and looking for more`);
                    if (count > highest_count) {
                        highest_count = count;
                        // console.log(`new highest :${highest_count}`);
                    }
                }
            }
            i++;
            // console.log(`iteration end\n`);
            count = 0;
        }

        return highest_count;
    }
}
