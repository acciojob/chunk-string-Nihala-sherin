function stringChop(str, size) {
  // your code here
	let i=0;
	let j=i+size;
	let ans=[];
	if(str===null ) return [];
	if(str==="") return ans;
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
