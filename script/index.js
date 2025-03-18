
const showLoader = () => {
  document.getElementById("loader").classList.remove("hidden")
  document.getElementById("words-container").classList.add("hidden")
  
}
const hideLoader = () => {
  document.getElementById("loader").classList.add("hidden")
  document.getElementById("words-container").classList.remove("hidden")
  
}


function loadLessons() {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((response) => response.json())
    .then((data) => displayLessons(data.data));
}

function removeActiveClass() {
  const activeButtons = document.getElementsByClassName("active");

  for (const btn of activeButtons) {
    btn.classList.remove("active");
  }
  // console.log(activeButtons)
}


function loadWords() {
  showLoader();
  fetch("https://openapi.programming-hero.com/api/level/5")
    .then((response) => response.json())
    .then((data) => displayWords(data.data));
}

const loadVocabularyDetails = (detailsId) => {
  const url = `https://openapi.programming-hero.com/api/word/${detailsId}`;
  console.log(url);

  fetch(url)
    .then((response) => response.json())
    .then((data) => displayVocabularyDetails(data.data));
};

const displayVocabularyDetails = (details) => {
  console.log(details);
  document.getElementById("word_details").showModal();
  const detailsContainer = document.getElementById("details-container");
  detailsContainer.innerHTML = `


  <div class="card  bg-base-100 mx-auto">
  <div class="card-body  border-2 border-[#422AD520] space-y-3">
    <h2 class="card-title text-3xl ">${details.word} (<i class="fa-solid fa-microphone"></i>: ${details.meaning})</h2>
    <div>
      <h3 class="text-black font-bold mt-0 text-xl">Meaning</h3>
    <h2 class="text-black font-bold text-xl">${details.meaning}</h2>
    </div>
  <div>
    <h3 class="text-black font-bold text-xl">Example</h3>
    <p class="text-xl">${details.sentence}</p>
  </div>
    <h4 class="text-xl">সমার্থক শব্দ গুলো
    </h4>
    <div class="flex gap-2 ">
      <button class="btn bg-[#EDF7FF]">${details.synonyms[0]}</button>
    <button class="btn bg-[#EDF7FF]">${details.synonyms[1]}</button>
    <button class="btn bg-[#EDF7FF]">${details.synonyms[2]}</button>
    </div>
    
  </div>
</div>
  `;
};

const loadVocabularies = (levels) => {
  showLoader();
  // console.log(levels)
  const url = `https://openapi.programming-hero.com/api/level/${levels}`;
  console.log(url);

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      removeActiveClass();
      const clickedButton = document.getElementById(`btn-${levels}`);
      clickedButton.classList.add("active");
      // console.log(clickedButton)
      displayWords(data.data);
    });
};

function displayLessons(lessons) {
  const lessonContainer = document.getElementById("lesson-btn");
  for (const lesson of lessons) {
    const lessonDiv = document.createElement("div");
    lessonDiv.innerHTML = `
        <button id="btn-${lesson.level_no}" onclick = "loadVocabularies(${lesson.level_no})" class="btn hover:bg-[#422AD5] hover:text-[#FFFFFF]">
         <i class="fa-solid fa-book-open-reader"></i>
          Lesson-${lesson.level_no}</button>
        `;
    lessonContainer.append(lessonDiv);
  }
}

const displayWords = (words) => {
  const wordsContainer = document.getElementById("words-container");
  wordsContainer.innerHTML = "";

  if (words.length == 0) {
    hideLoader();
    wordsContainer.innerHTML = `
      <div class="col-span-full h-[200px] bg-[#F8F8F8] mx-auto w-11/12 rounded-xl  flex items-center justify-center flex-col gap-2">
        <img src="assets/alert-error.png" alt="">
        <h3 class="text-sm text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h3>
        <h2 class="text-3xl font-medium">নেক্সট Lesson এ যান</h2>
      </div>
      `;
    return;
  }

  words.forEach((word) => {
    // console.log(word)
    const div = document.createElement("div");
    div.innerHTML = `
    <div class="card card-border bg-base-100 py-2 h-full mx-auto ">
        <div class="card-body">
          <h2 class="text-2xl font-bold text-black text-center">${word.word}</h2>
          <p class="text-center text-xl">Meaning /Pronounciation</p>
          <h2 class="text-2xl text-center font-bold text-[#18181B]">
          ${word.meaning === null ? "অর্থ নেই" : word.meaning} / ${word.pronunciation}
          </h2>
          <div class="flex justify-between">
            <div onclick = "loadVocabularyDetails(${word.id})"><i class="fa-solid fa-circle-info p-3 bg-gray-100 rounded-md cursor-pointer"></i></div>
           <div><i class="fa-solid fa-volume-high p-3 bg-gray-100 rounded-md"></i></div>
          </div>
        </div>
      </div>
    `;
    wordsContainer.append(div);
  });
  hideLoader();
};

loadLessons();


const form = document.querySelector("form");

form.addEventListener("submit", (event)=>{
  event.preventDefault();
  const password = document.getElementById("inputUserPin").value;
  const inputValue = document.getElementById("inputUserName").value;
  
 if(inputValue.length > 1){
  if(password === "123456"){
    document.querySelector("header").classList.remove("hidden");
    document.getElementById("vocabulary-sec").classList.remove("hidden");
    document.getElementById("frequent-sec").classList.remove("hidden");
    document.getElementById("words-container").classList.remove("hidden");
    document.getElementById("words-container").classList.add("grid");
    document.getElementById("vocabulary-sec").classList.add("mt-[150px]");
    document.getElementById("Hero-seciton").classList.add("hidden");
  }
 
  else{
    alert("wrong password! enter a correct password");
  }
  
 }
 else{
  alert("Invalid user name! please enter your name")
 }
  
})

document.getElementById("logoutBtn").addEventListener("click", function(event){
  event.preventDefault();
  document.querySelector("header").classList.add("hidden");
    document.getElementById("vocabulary-sec").classList.add("hidden");
    document.getElementById("frequent-sec").classList.add("hidden");
    document.getElementById("words-container").classList.add("hidden");
    document.getElementById("words-container").classList.remove("grid");
    document.getElementById("vocabulary-sec").classList.remove("mt-[150px]");
    document.getElementById("Hero-seciton").classList.remove("hidden");
})





