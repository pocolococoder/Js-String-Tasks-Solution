const str = "hakuna mAtaTA";

const targetCharLow = "a";
const targetCharUp = "A";

let count = 0;

for (let i = 0; i < str.length; i++) {
	if (str[i] === targetCharUp || str[i] === targetCharLow) {
		count++;
	}
}

console.log(count);