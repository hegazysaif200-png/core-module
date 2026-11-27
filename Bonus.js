
var findKthPositive = function (arr, k) {
    let missing = 0;
    let current = 1;

    while (missing < k) {
        if (!arr.includes(current)) {
            missing++;
        }

        if (missing === k) {
            return current;
        }

        current++;
    }
};


let arr1 = [2, 3, 4, 7, 11];
let k1 = 5;

console.log(findKthPositive(arr1, k1));


let arr2 = [1, 2, 3, 4];
let k2 = 2;

console.log(findKthPositive(arr2, k2)); 
