function getID(idName) {
    return document.getElementById(idName);
}

const btnLesson = getID('btn_lesson');
const navLesson = getID('nav_lesson');

const btnFaq = getID('btn_faq');
const navFaq = getID('nav_faq');



const scrollToLesson = () => {
    const lesson_section = getID("lesson_section");

    lesson_section.scrollIntoView(
        { behavior: "smooth" }
    )
}

navLesson?.addEventListener("click", scrollToLesson)
btnLesson?.addEventListener("click", scrollToLesson)

const scrollToFaq = () => {
    const question_section = getID("question_container")

    question_section.scrollIntoView(
        { behavior: "smooth" }
    )
}

navFaq?.addEventListener("click", scrollToFaq)
btnFaq?.addEventListener("click", scrollToFaq)



const handleLevelButton = (isLoading) => {
    const lesson_container = document.getElementById(`lesson_container`);

    if(isLoading) {
        lesson_container.innerHTML = "";

        lesson_container.innerHTML = `
            <span class="loading loading-spinner text-primary"></span>
        `
    }
}



const loadData = async () => {

    const all_Lessons_URL = "https://openapi.programming-hero.com/api/levels/all";

    const lesson_container = getID("lesson_container");

    handleLevelButton(true);

    try {

        const response = await fetch(all_Lessons_URL);

        if (!response.ok) {
            throw new Error(`HTTP Error | status: ${response.status}`)
        }

        const jsonObject = await response.json();

        setTimeout(() => {
            displayData(jsonObject.data);
        }, 800)

    }


    catch (error) {
        console.error("Error found: ", error);

        getID("card_container").innerHTML = `
            <p class="text-error text-center w-full">Something went wrong!</p>
        `;
    }

    finally {
        console.log("loading finished")
    }
}

loadData()


// lesson_btn

function handleLessonClick(btn, level) {
    
    document.querySelectorAll('.lesson_btn').forEach(b => b.classList.add("btn-outline"));
    
    btn.classList.toggle("btn-outline")

    load_Lesson_Words(level);
}




function displayData(allData) {
    const lesson_container = getID("lesson_container");

    lesson_container.innerHTML = ""

    allData.forEach(data => {

        const level_no = data.level_no;

        const lesson_BTN =
            `
        <button 
            onclick="handleLessonClick(this, '${level_no}')"
            
            data-level = "${level_no}"
            class="btn lesson_btn btn-outline btn-primary">
            <i class="fa-solid fa-book-open"></i>Lesson-${level_no}
         </button>
        `

        lesson_container.insertAdjacentHTML("beforeend", lesson_BTN);
    })


}


// .....................................................................................................



const lesson_container = getID(`lesson_container`);

lesson_container.addEventListener("click",
    (e) => {
        e.preventDefault();

        const card_container = getID("card_container");
        const instruction_container = getID("instruction_container");

        card_container.classList.remove("hidden")
        card_container.classList.add("flex", "flex-wrap", "gap-4", "px-4")
        instruction_container.classList.add("hidden")

        const level_btn = e.target.closest(`.btn`)

        if (level_btn && level_btn.dataset.level) {
            const level = level_btn.dataset.level;

            console.log("eventlistener")

            load_Lesson_Words(level);
        }
    }
)


const toggleLevelSpinner = (isLoading) => {
    const card_container = getID("card_container");
    const instruction_container = getID("instruction_container");

    if(isLoading) {
        card_container.innerHTML = `
            <div class="flex justify-center items-center w-full min-h-[200px]">
                <span class="loading loading-spinner loading-lg text-primary"></span>
            </div>
        `;
        instruction_container.classList.add("hidden");
    }

    // লোডিং শেষ হলে displayWords ফাংশন এমনিতেই innerHTML ক্লিয়ার করে নতুন ডেটা বসাবে, 
    // তাই আলাদা করে এখানে ক্লিয়ার করার প্রয়োজন নেই।
}


const load_Lesson_Words = async (levelNumber) => {

    const levelWords_URL = `https://openapi.programming-hero.com/api/level/${levelNumber}`;

    toggleLevelSpinner(true)

    try {
        const response = await fetch(levelWords_URL);

        if (!response.ok) {
            throw new Error(`HTTP Error | status: ${response.status}`)
        }

        const result = await response.json();
        const data = result.data;

        console.log("load_Lesson_Words")

        setTimeout(() => {
            displayWords(data);
        }, 1000);
    }

    catch (error) {
        console.error("Error found: ", error)
    }

}

const displayWords = (allData) => {
    const card_container = getID("card_container");

    card_container.innerHTML = ""

    console.log("displayWords")

    if (allData.length === 0) {
        const instruction_container = getID("instruction_container");

        instruction_container.classList.remove("hidden")
        instruction_container.classList.add("flex", "flex-col", "justify-center", "items-center");

        instruction_container.innerHTML =  `
            <img src="./assets/exclaimation.svg" class="w-[clamp(150px,25vw,180px)] h-[clamp(150px,25vw,180px)] mb-4" alt="caution">

            <p class="font-bangla text-slate-700 font-medium text-[clamp(1rem,2vw,1.125rem)] mb-2">এই <span class="font-poppins">Lesson</span> এ এখনো কোন <span class="font-poppins">Vocabulary</span> যুক্ত করা হয়নি।</p>

            <h3 class="font-bangla text-4xl font-bold text-slate-700 text-[clamp(1.5rem,5vw,2.25rem)] leading-tight">নেক্সট <span class="font-poppins">Lesson</span> এ যান</h3>
        `

        return;
    }

    allData.forEach(
        data => {


            const word = data.word;
            const meaning = data.meaning;
            const pronunciation = data.pronunciation;
            const id = data.id;



            const card =

                `
            <div class="card w-100 bg-base-100 card-md shadow-sm">
                <div class="card-body space-y-2 text-center">

                    <h2 class="font-bold text-2xl">${word}</h2>
                    <p class="font-semibold">Meaning / Pronunciation</p>
                    <p class="font-bangla text-2xl">"${meaning} / ${pronunciation}"</p>

                    <div class="flex justify-between mt-2">
                    <button
                            onclick="pronounceWord('${word}')"
                            class="hover:text-blue-500 hover:cursor-pointer duration-300 text-2xl text-slate-800">
                            <i class="fa-solid fa-volume-high"></i>
                        </button>

                        <button
                            onclick="fetchWordDetails('${id}')"
                            class="hover:text-blue-500 hover:cursor-pointer duration-300 text-2xl text-slate-800">
                            <i class="fa-solid fa-circle-info"></i>
                        </button>
                    </div>
                </div>
            </div>
            `

            card_container.insertAdjacentHTML("beforeend", card);

        }
    )


}



// .....................................................................................................




function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-EN'; // Japanese
    window.speechSynthesis.speak(utterance);
}

const hide_Word_Screen = () => {
    const word_details_container = getID(`word-details-container`);

    word_details_container.classList.add("hidden");
    word_details_container.classList.remove("flex", "justify-center", "items-center")

    word_details_container.innerHTML = "";

    document.body.classList.remove("overflow-hidden");
}

getID(`word-details-container`).addEventListener("click", (e) => {

    if (e.target.id === "word-details-container") {
        hide_Word_Screen();
    }

});

const displayWord = (data) => {

    const { word, sentence, synonyms, pronunciation, meaning, id } = data;
    const finalMeaning = (!meaning) ? pronunciation : meaning;

    const word_details_container = getID(`word-details-container`);
    word_details_container.classList.remove("hidden")
    word_details_container.classList.add("flex", "justify-center", "items-center")
    word_details_container.innerHTML = ""


    let synonymsHTML = '';


    // synonyms array theke map diye each element ekta button er moddhe deya hoyese and oi sob button guloke pore string e convert kore arekta html er vitore rakha hoyese then oi html pore modal er moddhe rakha hoyese!
    if (synonyms && synonyms.length > 0) {
        synonymsHTML = `
            <div class="space-y-1">
                <h5 class="font-bangla font-bold text-md">সমার্থক শব্দগুলো</h5>
                <div class="flex flex-wrap gap-2">
                    ${synonyms.map(syn => `<button class="btn btn-sm btn-ghost border-slate-300 capitalize">${syn}</button>`).join('')} 
                </div>
            </div>`;
    }


    const word_details_card =

        `<div class="p-6 rounded-lg bg-pink-50/70">
            <div class="p-8 text-left border rounded-lg border-blue-400/30 space-y-5">
                <h2 class="font-bold text-slate-800 text-2xl capitalize">${word} <span class="font-bangla">(<i
                            class="fa-solid fa-microphone"></i>${pronunciation})</span></h2>

                <div>
                    <h4 class="font-bold capitalize text-md">meaning</h4>
                    <p class="font-bangla font-medium">${finalMeaning}</p>
                </div>

                <div>
                    <h4 class="font-bold capitalize text-md">example</h4>
                    <p class="font-medium">${sentence}</p>
                </div>

                ${synonymsHTML}


            </div>

            <button 
                onclick="hide_Word_Screen()"
                class="btn btn-primary mt-6 capitalize">Complete Learning</button>
        </div>`

    word_details_container.insertAdjacentHTML("beforeend", word_details_card)
}


const fetchWordDetails = async (id) => {
    const word_URL = `https://openapi.programming-hero.com/api/word/${id}`

    try {
        const response = await fetch(word_URL);

        if (!response.ok) {
            throw new Error(`HTTP Error | status: ${response.status}`)
        }

        const result = await response.json();
        const data = result.data;

        displayWord(data);
    }

    catch (error) {
        console.error("Error found: ", error)
    }
}







let currentlyOpen = null;

const closeBtn = (btn) => {
    btn.querySelector('.question-text').classList.add('text-slate-800');
    btn.querySelector('.question-text').classList.remove('text-blue-700');

    btn.querySelector('i').classList.remove('rotate-90', 'text-blue-700');
    btn.querySelector('i').classList.add('text-slate-400');

    btn.querySelector('.ans_text').classList.remove('max-h-40', 'pt-4');
    btn.querySelector('.ans_text').classList.add('max-h-0', 'pt-0');
};

const openBtn = (btn) => {
    btn.querySelector('.question-text').classList.remove('text-slate-800');
    btn.querySelector('.question-text').classList.add('text-blue-700');

    btn.querySelector('i').classList.remove('text-slate-400');
    btn.querySelector('i').classList.add('rotate-90', 'text-blue-700');

    btn.querySelector('.ans_text').classList.remove('max-h-0', 'pt-0');
    btn.querySelector('.ans_text').classList.add('max-h-40', 'pt-4');
};

document.querySelectorAll('.faq-btn').forEach((btn) => {
    btn.addEventListener('click', function (e) {

        e.stopPropagation();

        if (window.innerWidth >= 768) return;

        const isAlreadyOpen = currentlyOpen === this;

        if (currentlyOpen) closeBtn(currentlyOpen);

        if (isAlreadyOpen) {
            currentlyOpen = null;
        } else {
            openBtn(this);
            currentlyOpen = this;
        }
    });
});

window.addEventListener("click",
    (e) => {
        e.preventDefault();

        if (currentlyOpen) {
            closeBtn(currentlyOpen);
            currentlyOpen = null;
        }
    }
)

