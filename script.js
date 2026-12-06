function stringChop(str, size) {
  // your code here
	if (str === null) {
        return [];
    }

    let ans = [];

    if (str === "") {
        return ans;
    }
	let i=0;
	let j=i+size;
	
	
	while (j<=str.length) {
		ans.push(str.substring(i,j));
		i=j;
		j=i+size;
	}
	if(i<str.length)ans.push(str.substring(i));
	return ans;
	
	
}

// Do not change the code below
const str = prompt("Enter String.");
const size = prompt("Enter Chunk Size.");
alert(stringChop(str, size));
