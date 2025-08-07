let str = "eXample with x and X";

if(str.includes("x")){
    str = str.replaceAll("x", "y")
    if(str.includes("X")){
        str = str.replaceAll("X", "Y")
    }
}
console.log(str);