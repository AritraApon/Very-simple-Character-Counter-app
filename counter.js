const textAreaSentence = document.getElementById('text_Area');
const characterLength = document.getElementById('length_counter');
const wordLength = document.getElementById('word_length');


textAreaSentence.addEventListener('input',
  function () {
    const sentenceValue = textAreaSentence.value;

    if (sentenceValue.length > 200) {
      alert('your limit is over ')
      return
    }


    characterLength.innerText = sentenceValue.length;
    if (characterLength.innerText.length > 200) {
      alert('your limit is over ')
      return
    }

    let splitWord = sentenceValue.trim().split(" ")
    wordLength.innerText = splitWord.length;

    if (characterLength.innerText >= 190) {
      textAreaSentence.style.color = "red";

    }
  }
)






