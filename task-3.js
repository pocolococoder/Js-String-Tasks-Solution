const sample = "EducAtion";

const targets = ["a", "e", "i","o", "U"]

let isIncludes = false;

for(let target of targets){
    if (sample.toUpperCase().includes(target.toUpperCase())){
        isIncludes = true;

    }
    else{
        isIncludes = false;
        break;
    }
}
 console.log(isIncludes);