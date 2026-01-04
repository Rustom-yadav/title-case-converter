function titleCase(str) {
  let wordsArr = str.split(" ");
  let result = [];
  for(let word of wordsArr) {
    let newWord = word[0].toUpperCase() + word.slice(1).toLowerCase();
    result.push(newWord);
  }
  return result.join(" ");
}

console.log(titleCase("i love coding"));
console.log(titleCase("i am a little tea pot"));
console.log(titleCase("sHoRT And sToUt"));
console.log(titleCase("hI guYSe"));
console.log(titleCase("THis iS A bAd wORd"));

