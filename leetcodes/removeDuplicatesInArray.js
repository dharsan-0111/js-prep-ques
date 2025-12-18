function removeDuplicates(nums) {
    let uniqueArr = []
    let seen = {}

    for(let i=1; i<nums.length; i++) {
        if(!seen[nums[i]]) {
            seen[nums[i]] = nums[i]
            uniqueArr.push(nums[i])
        }
    }

    return uniqueArr;
};

// Leetcode optimised solution
function removeDuplicatesOpti(nums) {
    if (nums.length === 0) return 0;

    let i = 0;

    for (let j = 1; j < nums.length; j++) {
        if (nums[j] !== nums[i]) {
            i++;
            nums[i] = nums[j];
        }
    }
    return nums;
}

console.log(removeDuplicatesOpti([0,0,1,1,1,2,2,3,3,4]))