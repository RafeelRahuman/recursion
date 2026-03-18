function fibs(n){

    const result = [];

    if(n<=0) return result;
    result.push(0);

    if(n===1) return result;
    result.push(1);

    for (let i =2; i<n;i++){
        result.push(result[i-1]+ result[i-2]);
    }
    return result;

}
console.log(fibs(8));


function fibsRec (n){

    console.log("This was printed Recursively");
    
    if(n <= 0) return [];
    if (n === 1) return [0];
    if(n===2) return [0,1];

    const prev = fibsRec(n-1);
    const next = prev[prev.length-1] + prev[prev.length-2];
   
    prev.push(next);
    return prev;
}

console.log(fibsRec(8));


function mergeSort(arr) {

    if(arr.length<=1) return arr;

    const mid = Math.floor(arr.length/2);
    const left = arr.slice(0,mid);
    const right = arr.slice(mid);

    return merge( mergeSort(left), mergeSort(right));
}


function merge( left , right){

    const result =[];

    let i=0;
    let j=0;
    while ( i < left.length && j <  right.length){
        if (left[i] < right [j]) {

            result.push(left[i]);
            i++
    }

    else {
        result.push(right[j]);
        j++
    }
}
return result.concat(left.slice(i).concat(right.slice(j)));
}
console.log(mergeSort([])); 
// []

console.log(mergeSort([73])); 
// [73]

console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
// [0, 1, 1, 2, 3, 5, 8, 13]

console.log(mergeSort([105, 79, 100, 110]));
// [79, 100, 105, 110]