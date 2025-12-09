// --- CẤU HÌNH CHUNG ---
const MENU_MUSIC_FILE = "chill.mp3"; 
const defaultSpeed = 40; 

// --- DANH SÁCH ẢNH CẦN TẢI TRƯỚC (PRELOAD) ---
const imagesToPreload = [
    "tn1.jpg",
    "nnhammat1.png",
    "nmomat2.png",
    "nnhammat2.png",
    "nmomat1.png",
    "pokeball.png",
    "hide" 
];

function preloadImages() {
    imagesToPreload.forEach((src) => {
        if(src !== "hide" && src.startsWith("http") || src.endsWith(".png") || src.endsWith(".jpg")) {
             const img = new Image(); img.src = src;
        }
    });
}
preloadImages(); // Chạy ngay khi mở web

// --- KỊCH BẢN STORY ---
const story = [
    { 
        text: "Mặt trời đã ngả sang màu cam rực rỡ của buổi hoàng hôn... [p1000]Cả ngày hôm nay bạn đã vấp ngã, [p200] ném trượt Poké Ball, [p200] và làm hoảng sợ vô số Pidgey. [p800] \nN đi phía sau, [p200] đội chiếc mũ lưỡi trai đặc trưng, [p200] [s60]đôi mắt nhìn xa xăm... [s40] [p600] thỉnh thoảng thở dài [p100] khi thấy bạn vấp cỏ.",
        sound: "", 
        speed: 35, 
        type: "timeskip",
        bgm: "chill.mp3"
    },
    { 
        text: "[s80](Lau mồ hôi, cười trừ...) [s180]\nHa... [s125]lại trượt nữa rồi.[s60] Xin lỗi nhé N,[p400] bắt anh đi theo cả ngày mà em chẳng làm nên trò trống gì.[p400] Chắc em không có khiếu làm huấn luyện viên rồi.",
        name: "User", 
        img: "tn1.jpg", 
        pos: "side",   
        voice: "nu"
    },
    {
        text: "(Đứng tựa lưng vào thân cây, giọng đều đều nhưng không gay gắt)\n[p400]Cậu ồn ào quá.[p600] Và bước chân của cậu...[p400] [s80]quá nặng nề.",
        img: "nnhammat1.png",
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Pokémon rất nhạy cảm với những rung động bất thường.[p500] Cậu càng nôn nóng muốn 'chiếm hữu' chúng,[p200] chúng sẽ càng chạy xa cậu.",
        img: "nmomat2.png",
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "[s60]Đó là định luật bảo toàn của tự nhiên.",
        img: "nnhammat2.png", 
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Em đâu có muốn chiếm hữu... [p1000]Em chỉ muốn có một người bạn đồng hành thôi mà. [p400][s60]Nhưng mà khó thật đấy.",
        name: "User",
        pos: "side",
        voice: "nu",
        speed: 40
    },
    {
        text: "(Khẽ liếc nhìn bạn, [p200]ánh mắt dịu lại một chút)\n[p400]Một người bạn... [p800]Hừm. [p800]Ít nhất trong phương trình hành động của cậu không chứa ác ý.",
        img: "nmomat2.png", 
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Tôi đã nghe thấy tiếng thở dài của những Pokémon cậu làm hoảng sợ hồi sáng.[p400] \nChúng không ghét cậu, [p200][s70]chúng chỉ... [p800][s40]buồn cười vì sự vụng về đó thôi.",
        img: "nmomat1.png", 
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "(Đột nhiên, [p500]bụi cỏ trước mặt rung rinh. [p200]Một cái đuôi bông xù màu kem lộ ra. [p200]Một chú Eevee ló đầu ra, [p200]đôi mắt to tròn nhìn chằm chằm vào bạn.)",
        speed: 40,
        shake: true,
        img: "hide" ,
        sound: "bụi cỏ rung ring.mp3"
    },
    {
        text: "(Hoảng hốt, [p300]định đứng dậy)\n[p400]A! [p1000]Là một con Pokémon kìa! [p700]Lần này phải nhanh...",
        name: "User",
        pos: "side",
        voice: "nu",
        speed: 40
    },
    {
        text: "(Giơ tay chặn bạn lại, giọng nghiêm nghị)\n[p400]Dừng lại. [p800]Đừng cử động mạnh. [p500]Cậu sẽ phá vỡ biến số hiện tại. [p400]Hãy lắng nghe đi.",
        img: "nmomat1.png",
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Lắng... [p300]nghe?",
        name: "User",
        pos: "side",
        voice: "nu",
        speed: 90
    },
    {
        text: "(Nhắm mắt lại một giây, như đang giao tiếp trong vô thức)\n[p400]Nó đang nói... [p700]nó đã quan sát cậu từ trưa đến giờ. [p200]Nó tò mò tại sao một con người lại có thể ngã nhiều lần đến thế mà vẫn cười.",
        img: "nnhammat1.png", 
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Nó không sợ cậu. [p400]Đây là cơ hội duy nhất khi các thuật toán của định mệnh giao nhau. [p300]Đừng ném bóng như một công cụ bắt giữ. [p400]Hãy mời nó đi cùng.",
        img: "nnhammat2.png", 
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "(Bối rối)\n[p500][s100]Mời... [p500][s50]bằng quả bóng này hả?",
        name: "User",
        pos: "side",
        voice: "nu",
        speed: 40
    },
    {
        text: "Hãy lăn nhẹ quả bóng đến trước mặt nó. [p300]Hãy để nó tự quyết định xem cậu có xứng đáng bước vào thế giới của nó hay không.",
        img: "nmomat2.png", 
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "(Bạn hít sâu, [p300]làm theo lời N. [p200]Thay vì ném mạnh, [p200]bạn lăn nhẹ quả Poké Ball trên cỏ).",
        speed: 40,
        img: "hide" 
    },
    { 
        text: "(Eevee nghiêng đầu, [p200]tiến lại gần, [p200]ngửi ngửi quả bóng rồi chạm nhẹ cái mũi ướt át vào nút bấm. [p200]Ánh sáng đỏ lóe lên, [p300]quả bóng lắc nhẹ một cái rồi đứng yên. [p600]Thành công!).",
        speed: 40,
        sound: "eevee tiến lại gần.mp3"
    },
    {
        type: "item-get",
        text: "Congratulations!", 
        img: "pokeball.png", 
        sound: "tiengbatduoc.mp3"
    },
    {
        text: "(Nhảy cẫng lên)\n[p400]Bắt được rồi! [p600]N ơi, [p300]em làm được rồi! [p600]Cảm ơn anh nhiều lắm!",
        name: "User",
        pos: "side",
        voice: "nu",
        speed: 40
    },
    {
        text: "(N nhặt quả Poké Ball lên, nhìn nó một lúc lâu với ánh mắt phức tạp, sau đó đặt nó vào tay bạn. [p200]Không khí trở nên trầm lắng.)",
        speed: 40
    },
    {
        text: "[s80]Đừng cảm ơn tôi. [p400]Chính Eevee đã chọn cậu. [p400][s100]Nghe này...",
        img: "nmomat2.png", 
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "(N nhìn thẳng vào mắt bạn, thái độ trở nên cực kỳ nghiêm túc, giọng nói nhanh hơn vì xúc động)",
        speed: 40
    },
    {
        text: "Cậu đang nắm giữ một sinh mệnh đặc biệt. [p300]Eevee không giống những Pokémon khác. ",
        img: "nmomat1.png", 
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Bộ gen của nó là một tập hợp các biến số không ổn định, [p200]chứa đựng khả năng thích nghi vô tận với môi trường. [p500]Nó là đại diện cho những ngã rẽ của tương lai.",
        img: "nnhammat1.png", 
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Biến số? [p700]Ý anh là nó có thể biến hình hả?",
        name: "User",
        pos: "side",
        voice: "nu",
        speed: 40
    },
    {
        text: "(Gật đầu, chỉ tay vào quả bóng)\n[p400]Nó có thể tiến hóa thành 8 dạng khác nhau, [p300]tùy thuộc vào cách cậu đối xử với nó và môi trường cậu đưa nó đến.",
        img: "nmomat2.png", 
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "[s80]Hãy nhớ kỹ điều này, [p400]vì cậu là người chịu trách nhiệm cho tương lai đó:",
        img: "nmomat1.png", 
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Nếu cậu đưa nó đến gần dòng nước trong lành, [p200]nó sẽ trở thành Vaporeon, [p200]hòa mình vào đại dương.",
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Nếu tiếp xúc với đá sấm sét, [p200]nó sẽ là Jolteon, [p200]nhanh như một tia chớp giận dữ.",
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Nếu ngọn lửa nhiệt huyết chạm vào nó, [p200]nó sẽ là Flareon, [p200]rực cháy.",
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Nếu cậu huấn luyện nó dưới ánh mặt trời ban ngày, [p200]trí tuệ của nó sẽ phát triển thành Espeon - loài có thể dự đoán tương lai.",
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Ngược lại, [p350]nếu cậu bầu bạn với nó dưới ánh trăng, [p200]nó sẽ trở thành Umbreon, [p200]kẻ bảo vệ thầm lặng trong bóng tối.",
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Gần những tảng đá phủ rêu trong rừng sâu, [p200]nó sẽ hóa thành Leafeon để bảo vệ thiên nhiên.",
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Ở vùng băng giá vĩnh cửu, [p200]nó sẽ trở thành Glaceon, [p200]xinh đẹp nhưng lạnh lùng.",
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "(N ngừng lại một chút, [p200]ánh mắt trở nên dịu dàng hơn bao giờ hết)",
        img: "nnhammat1.png", 
        speed: 40
    },
    {
        text: "Và... [p900]nếu cậu yêu thương nó thật lòng, [p400]nếu mối liên kết giữa cậu và nó vượt qua cả rào cản ngôn ngữ, [p400]nó sẽ trở thành Sylveon. [p300]Một dạng tiến hóa kết tinh từ tình yêu thuần khiết.",
        img: "nmomat2.png", 
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "(Ngây người, cố gắng nhớ hết)\n[p400]Wow... [p900][s80]Nhiều quá... [p600]Em không biết mình có nhớ hết không nữa, [p300][s40]nhưng em hứa sẽ chăm sóc nó tốt nhất có thể.",
        name: "User",
        pos: "side",
        voice: "nu",
        speed: 40
    },
    {
        text: "(Quay người bước đi, [p200]nói vọng lại, giọng trở về vẻ xa xăm)\n[p400]Tốt nhất là hãy nhớ. [p350]Pokémon không phải là công cụ để lấp đầy bộ sưu tập.",
        img: "hide", 
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Chúng là những người bạn, [p400]và hình dáng tương lai của Eevee sẽ là tấm gương phản chiếu chính tâm hồn của cậu.",
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Đừng làm tôi thất vọng, [p200][s60]và quan trọng hơn... [p500][s80]đừng làm nó tổn thương.",
        name: "N",
        voice: "nam",
        speed: 40
    },
    {
        text: "Này N! [p500]Chờ đã, [p400]anh đi đâu thế?!",
        name: "User",
        pos: "side",
        voice: "nu",
        speed: 40
    },
    {
        text: "(Giơ tay chào mà không quay đầu lại)\n[p400][s60]Tương lai của hai người, [p300]hãy tự mình giải đi. [p500]Công thức của tôi ở đây đã xong rồi.",
        name: "N",
        voice: "nam",
        speed: 40
    }
];

function autoPreloadImages() {
    const imagesList = new Set(); 
    story.forEach(scene => {
        if (scene.img && scene.img !== "hide" && scene.img.trim() !== "") {
            imagesList.add(scene.img);
        }
    });

    
    imagesList.add("khung_avatar_la_pixel.png");
    imagesList.add("pokeball.png");
    console.log("Đang tải trước các ảnh:", imagesList);
    imagesList.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

autoPreloadImages();

// --- KHAI BÁO BIẾN HỆ THỐNG ---
const textElement = document.getElementById('text-display');
const timeskipScreen = document.getElementById('timeskip-screen');
const timeskipTextElement = document.getElementById('timeskip-text');
const timeskipHint = document.getElementById('timeskip-hint');
const itemScreen = document.getElementById('item-screen');
const itemImage = document.getElementById('item-image');
const itemText = document.getElementById('item-text');
const dialogueWrapper = document.getElementById('dialogue-wrapper');
const actionBtn = document.querySelector('.retry-btn');
const nameElement = document.querySelector('.name-tag');
const portraitCenter = document.getElementById('portrait-center');
const portraitSide = document.getElementById('portrait-side');

let currentLineIndex = 0;
let charIndex = 0;
let typingTimeout;
let audioCtx;
let isTyping = false;
let currentDynamicSpeed = defaultSpeed;
let activeOutputElement = textElement; 
let currentBgmAudio = null;
let currentBgmName = "";
let menuAudio = null; 

// --- BIẾN GHI NHỚ TRẠNG THÁI ẢNH ---
let currentCenterImgSrc = null; 
let currentSideImgSrc = null;  

// --- LOGIC ÂM THANH ---
function playBGM(filename) {
    if (filename === "stop") {
        if (currentBgmAudio) { currentBgmAudio.pause(); currentBgmAudio = null; currentBgmName = ""; }
        return;
    }
    if (filename === currentBgmName) return;
    if (currentBgmAudio) currentBgmAudio.pause();
    if (filename && filename.trim() !== "") {
        currentBgmAudio = new Audio(filename);
        currentBgmAudio.loop = true; 
        currentBgmAudio.volume = 0.3; 
        currentBgmAudio.play().catch(e => console.log(e));
        currentBgmName = filename;
    }
}

function playTypingSound(voiceType) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine'; 
    let pitch = 600; 
    if (voiceType === "nam") pitch = 200; else if (voiceType === "nu") pitch = 900;
    osc.frequency.value = pitch + (Math.random() * 50); 
    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + 0.1);
}

function playSFX(filename) {
    if (filename && filename.trim() !== "") {
        const audio = new Audio(filename);
        audio.volume = 0.8; 
        audio.play().catch(e => console.log(e));
    }
}

// --- LOGIC GÕ CHỮ & HỘI THOẠI ---
function typeWriter() {
    if (currentLineIndex >= story.length) return;
    const currentText = story[currentLineIndex].text;
    if (charIndex < currentText.length) {
        isTyping = true;
        actionBtn.classList.add('typing'); actionBtn.innerHTML = "Skip >>"; 
        if (currentText.substring(charIndex).startsWith("[s")) { 
            let end = currentText.indexOf("]", charIndex);
            if (end !== -1) { let val = parseInt(currentText.substring(charIndex + 2, end)); if (!isNaN(val)) currentDynamicSpeed = val; charIndex = end + 1; typeWriter(); return; } 
        }
        if (currentText.substring(charIndex).startsWith("[p")) { 
            let end = currentText.indexOf("]", charIndex);
            if (end !== -1) { let val = parseInt(currentText.substring(charIndex + 2, end)); if (!isNaN(val)) { charIndex = end + 1; typingTimeout = setTimeout(typeWriter, val); return; } } 
        }
        const char = currentText.charAt(charIndex);
        if (char === "\n") activeOutputElement.innerHTML += "<br>";
        else { activeOutputElement.innerHTML += char; if (char !== " ") playTypingSound(story[currentLineIndex].voice); }
        charIndex++;
        typingTimeout = setTimeout(typeWriter, currentDynamicSpeed);
    } else { finishTyping(); }
}

function finishTyping() {
    isTyping = false;
    actionBtn.classList.remove('typing');
    actionBtn.innerHTML = 'Tiếp tục <span class="blink-arrow">▼</span>';
    if (activeOutputElement === timeskipTextElement && timeskipHint) timeskipHint.style.display = 'block';
}

function handleAction() {
    if (story[currentLineIndex] && story[currentLineIndex].type === "item-get") { nextScene(); return; }
    if (isTyping) {
        clearTimeout(typingTimeout);
        let cleanText = story[currentLineIndex].text.replace(/\[[sp]\d+\]/g, "");
        activeOutputElement.innerHTML = cleanText.replace(/\n/g, "<br>");
        finishTyping();
        return;
    }
    nextScene();
}

function nextScene() {
    currentLineIndex++; 
    if (currentLineIndex < story.length) {
        startDialogueLine(); 
    } else {
        // --- XỬ LÝ KHI HẾT TRUYỆN ---
        
        if (activeOutputElement === timeskipTextElement) {
            timeskipScreen.style.display = 'none';
            dialogueWrapper.style.display = 'block';
            activeOutputElement = textElement;
        }

        textElement.innerHTML = "<i>(Cốt truyện đã kết thúc. Cảm ơn bạn đã chơi!)</i>";
        actionBtn.innerHTML = "Về Menu";
        actionBtn.onclick = returnToMainMenu;
    }
}

// --- HÀM CHÍNH: BẮT ĐẦU DÒNG THOẠI MỚI  ---
function startDialogueLine() {
    clearTimeout(typingTimeout);
    textElement.innerHTML = "";
    timeskipTextElement.innerHTML = "";
    charIndex = 0;
    const scene = story[currentLineIndex];
    currentDynamicSpeed = scene.speed ? scene.speed : defaultSpeed;

    timeskipScreen.style.display = "none";
    itemScreen.style.display = "none";
    dialogueWrapper.style.display = "none";

    if (scene.type === "timeskip") {
        timeskipScreen.style.display = "flex"; activeOutputElement = timeskipTextElement; if(timeskipHint) timeskipHint.style.display = 'none'; typeWriter();
    } else if (scene.type === "item-get") {
        itemScreen.style.display = "flex"; if(scene.img) itemImage.src = scene.img; if(scene.text) itemText.innerText = scene.text; isTyping = false; 
    } else {
        dialogueWrapper.style.display = "block";
        activeOutputElement = textElement;

        if (scene.img) {
            if (scene.pos === "side") {
                currentSideImgSrc = scene.img === "hide" ? null : scene.img;
            } else {
                currentCenterImgSrc = scene.img === "hide" ? null : scene.img;
            }
        }

        // --- VẼ LẠI ẢNH DỰA TRÊN BỘ NHỚ  ---
        
        if (currentSideImgSrc) {
            portraitSide.style.backgroundImage = `url('${currentSideImgSrc}'), url('khung_avatar_la_pixel.png')`; /*chu y*/
            portraitSide.style.display = 'block';
            if (scene.pos === "side") portraitSide.classList.add('active'); else portraitSide.classList.remove('active');
        } else {
            portraitSide.style.display = 'none';
        }

        if (currentCenterImgSrc) {
            if (!portraitCenter.style.backgroundImage.includes(currentCenterImgSrc)) {
                 portraitCenter.style.backgroundImage = `url('${currentCenterImgSrc}')`;
            }
            portraitCenter.style.display = 'block';
        } else {
            portraitCenter.style.display = 'none';
        }

        // Xử lý Tên
        if (scene.name) { nameElement.innerText = scene.name; nameElement.style.display = 'block'; } else { nameElement.style.display = 'none'; }
        
        typeWriter();
    }

    if(scene.sound) playSFX(scene.sound);
    if(scene.bgm) playBGM(scene.bgm);
    const gameContainer = document.querySelector('.game-container'); const dialogueBox = document.querySelector('.game-dialogue-box');
    if(gameContainer) { gameContainer.classList.remove('shake-effect'); if (scene.shake === true) setTimeout(() => { gameContainer.classList.add('shake-effect'); }, 30); }
    if(dialogueBox) { dialogueBox.classList.remove('shake-box-effect'); if (scene.boxShake === true) setTimeout(() => { dialogueBox.classList.add('shake-box-effect'); }, 10); }
}

// --- XỬ LÝ MENU ---
function chooseOption(choice) {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (menuAudio) { menuAudio.pause(); menuAudio = null; }
    document.getElementById('main-menu').style.display = 'none';
    if (choice === 'story') { actionBtn.onclick = handleAction; startDialogueLine(); } 
    else if (choice === 'skip') { window.location.href = "gameplay.html"; }
}
function nextScene() {
    currentLineIndex++; 
    if (currentLineIndex < story.length) {
        startDialogueLine(); 
    } else {
        if (activeOutputElement === timeskipTextElement) {
            timeskipScreen.style.display = 'none';
            dialogueWrapper.style.display = 'block';
            activeOutputElement = textElement;
        }

        textElement.innerHTML = "<i>(Cốt truyện đã kết thúc. Cảm ơn bạn đã chơi!)</i>";
        
        actionBtn.innerHTML = "Về Menu";
        actionBtn.onclick = returnToMainMenu;
    }
}
// --- HÀM QUAY VỀ MENU CHÍNH ---
function returnToMainMenu() {
    dialogueWrapper.style.display = 'none'; 
    timeskipScreen.style.display = 'none';
    itemScreen.style.display = 'none';
    document.getElementById('main-menu').style.display = 'flex';
    currentLineIndex = 0;
    charIndex = 0;
    isTyping = false;

    // 4. RESET ẢNH NHÂN VẬT & MÀN HÌNH
    portraitCenter.style.backgroundImage = '';
    portraitSide.style.backgroundImage = '';
    portraitCenter.style.display = 'none';
    portraitSide.style.display = 'none';
    
    // Xóa bộ nhớ đệm ảnh
    portraitCenter.dataset.currentImg = ""; 
    portraitSide.dataset.currentImg = ""; 
    currentCenterImgSrc = null;
    currentSideImgSrc = null;
    
    portraitSide.classList.remove('active');

    // 5. Reset nút bấm về trạng thái gốc
    actionBtn.innerHTML = 'Tiếp tục <span class="blink-arrow">▼</span>';
    actionBtn.onclick = handleAction;

    // 6. Xử lý Âm thanh
    if (currentBgmAudio) {
        currentBgmAudio.pause();
        currentBgmAudio = null;
        currentBgmName = "";
    }

    // Phát nhạc Menu
    if (menuAudio) {
        menuAudio.currentTime = 0; 
        menuAudio.play().catch(e => {});
    } else {
        tryPlayMenuMusic();
    }
}


