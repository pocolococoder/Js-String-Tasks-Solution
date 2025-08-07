const str = "hello worLd";

const targetCharLow = "l";
const targetCharUp = "L";

let count = 0;

for (let i = 0; i < str.length; i++) {
	if (str[i] === targetCharUp || str[i] === targetCharLow) {
		count++;
	}
}

console.log(count);