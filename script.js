/*==================================================
            PROJECT JAANNNNNUUUUUUU
            SCRIPT.JS
            PART 1
==================================================*/

/*=========================
        LOADER
=========================*/

window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

const fill=document.querySelector(".loaderFill");

let progress=0;

const loading=setInterval(()=>{

progress++;

fill.style.width=progress+"%";

if(progress>=100){

clearInterval(loading);

setTimeout(()=>{

loader.style.opacity="0";

loader.style.pointerEvents="none";

setTimeout(()=>{

loader.remove();

},1000);

},600);

}

},25);

});

/*=========================
        MUSIC
=========================*/

const music = document.getElementById("music");

const musicButton = document.getElementById("musicButton");

let playing = false;

musicButton.onclick = async () => {

    if (!playing) {

        try {

            await music.play();

            playing = true;

            musicButton.innerHTML = "💜";

        } catch (error) {

            console.log("Music could not start:", error);

        }

    } else {

        music.pause();

        playing = false;

        musicButton.innerHTML = "🎵";

    }

};

/*=========================
        START BUTTON
=========================*/

document.getElementById("startJourney").onclick=()=>{

document.getElementById("story").scrollIntoView({

behavior:"smooth"

});

};

/*=========================
        STORY BOOK
=========================*/

const pages=document.querySelectorAll(".page");

const buttons=document.querySelectorAll(".nextPage");

let currentPage=0;

pages[0].classList.add("active");

buttons.forEach(button=>{

button.onclick=()=>{

pages[currentPage].classList.remove("active");

currentPage++;

if(currentPage>=pages.length){

document.getElementById("gallery").scrollIntoView({

behavior:"smooth"

});

return;

}

pages[currentPage].classList.add("active");

};

});

/*=========================
        365 REASONS
=========================*/

const reasons=[

"Kyukii Aapp meri Jaannnnnuuuuuuu ho💜",

"aaappkiii muusskkkaaann 🌷",

"aaaappkkiii aaannkkkhheee 😭",

"aaappp jo carreee krrttii hooo",

"haammee joo achanaakk se dhaapppaa kiyyyaa jaattaa 😭",

"aaappkkkiii awwaaazz 🙌",

"aaapp joo haammee pyyyaarrr kkrrttteeee",

"kyyuukkiii aappkkee chheeehhrree parrr musskkaaan deekkhh krr haamm bhhhi khusshh ho jaattteee ",

"aaapp hammaareee arree duuaaaoo kaa ( jo ham ekk waaqqt par kiya krte the ) usshkkaa jawwaaabb hoo😭",

"aaapp joo haamm parrr bhhaarroossaaa krrtttee💜",

"aaappkkkee saaathh haammee boohhoott acchhhaaa laagtttaa aur ham khuusshh rhhtttee",

"aaapp joo haammee harrr choottiii chootttii chheejo ka yaadd dilaattee ho ham bhoooll jaattee",

"aabhhhii tohhh aauuurr bhhii boohhooohhtt bbooohhoooottttt jyyyaaddaa reeeaasssoonnss haaii bbaaaaabbbbyyy 😭🙌"

];

const reasonText=document.getElementById("reasonText");

const nextReason=document.getElementById("nextReason");

let reason=0;

nextReason.onclick=()=>{

reason++;

if(reason>=reasons.length){

reason=0;

}

document.querySelector("#reasonCard h3").innerHTML=

"Reason #"+(reason+1)+" 💜";

reasonText.innerHTML=reasons[reason];

};
/*==================================================
            SCRIPT.JS
            PART 2
            LETTER • TIMER • EFFECTS
==================================================*/

/*=========================
        LETTER
=========================*/

const envelope=document.getElementById("openLetter");

const letter=document.getElementById("letterPaper");

envelope.onclick=()=>{

envelope.style.display="none";

letter.style.display="block";

letter.animate([

{

opacity:0,

transform:"translateY(50px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:900,

fill:"forwards"

});

};

/*=========================
        RELATIONSHIP TIMER
=========================*/

const relationshipDate=new Date(

"2026-01-17T16:58:00"

);

function updateTimer(){

const now=new Date();

const difference=now-relationshipDate;

if(difference<0){

return;

}

const days=Math.floor(

difference/

(1000*60*60*24)

);

const hours=Math.floor(

(difference%

(1000*60*60*24))

/

(1000*60*60)

);

const minutes=Math.floor(

(difference%

(1000*60*60))

/

(1000*60)

);

const seconds=Math.floor(

(difference%

(1000*60))

/

1000

);

document.getElementById("days").innerHTML=days;

document.getElementById("hours").innerHTML=hours;

document.getElementById("minutes").innerHTML=minutes;

document.getElementById("seconds").innerHTML=seconds;

}

updateTimer();

setInterval(updateTimer,1000);

/*=========================
        CURSOR GLOW
=========================*/

const glow=document.getElementById("cursorGlow");

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});

/*=========================
        STARS
=========================*/

const stars=document.getElementById("stars");

for(let i=0;i<220;i++){

const star=document.createElement("span");

star.style.position="absolute";

star.style.width=Math.random()*3+1+"px";

star.style.height=star.style.width;

star.style.borderRadius="50%";

star.style.background="white";

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

star.style.opacity=Math.random();

star.style.animation=

"twinkle "+

(2+Math.random()*5)

+"s infinite";

stars.appendChild(star);

}

/*=========================
        FIREFLIES
=========================*/

const fireflies=document.getElementById("fireflies");

for(let i=0;i<25;i++){

const fly=document.createElement("div");

fly.style.position="absolute";

fly.style.width="6px";

fly.style.height="6px";

fly.style.borderRadius="50%";

fly.style.background="#fff4a5";

fly.style.boxShadow=

"0 0 20px #fff4a5";

fly.style.left=Math.random()*100+"%";

fly.style.top=Math.random()*100+"%";

fly.style.animation=

"float"+

(i%2+1)

+" "+

(8+Math.random()*5)

+"s linear infinite";

fireflies.appendChild(fly);

}
/*==================================================
            SCRIPT.JS
            PART 3
            PETALS • CLOUDS • TULIPS • SECRET
==================================================*/

/*=========================
        CHERRY BLOSSOMS
=========================*/

const petals=document.getElementById("petals");

function createPetal(){

const petal=document.createElement("div");

petal.innerHTML="🌸";

petal.style.position="absolute";

petal.style.fontSize=(18+Math.random()*18)+"px";

petal.style.left=Math.random()*100+"vw";

petal.style.top="-50px";

petal.style.opacity=.7+Math.random()*.3;

petal.style.pointerEvents="none";

petal.style.animation=

"fallPetal "+

(8+Math.random()*6)

+"s linear forwards";

petals.appendChild(petal);

setTimeout(()=>{

petal.remove();

},14000);

}

setInterval(createPetal,450);

/*=========================
        FLOATING CLOUDS
=========================*/

const clouds=document.getElementById("clouds");

for(let i=0;i<8;i++){

const cloud=document.createElement("div");

cloud.style.position="absolute";

cloud.style.width=(180+Math.random()*220)+"px";

cloud.style.height=(70+Math.random()*40)+"px";

cloud.style.background="rgba(255,255,255,.08)";

cloud.style.filter="blur(10px)";

cloud.style.borderRadius="100px";

cloud.style.top=(5+Math.random()*40)+"%";

cloud.style.left=(-40-Math.random()*60)+"%";

cloud.style.animation=

"cloudMove "+

(70+Math.random()*40)

+"s linear infinite";

cloud.style.animationDelay=

(-Math.random()*60)+"s";

clouds.appendChild(cloud);

}

/*=========================
        HIDDEN TULIPS
=========================*/

let tulipsFound=0;

const tulipCounter=document.getElementById("tulipCounter");

function createTulip(){

const tulip=document.createElement("div");

tulip.innerHTML="🌷";

tulip.className="hiddenTulip";

tulip.style.position="absolute";

tulip.style.fontSize="34px";

tulip.style.cursor="pointer";

tulip.style.userSelect="none";

tulip.style.left=(5+Math.random()*90)+"vw";

tulip.style.top=(5+Math.random()*90)+"vh";

tulip.style.zIndex="999";

document.body.appendChild(tulip);

tulip.onclick=()=>{

tulipsFound++;

tulip.remove();

tulipCounter.innerHTML=

tulipsFound+" / 7 Tulips Found 🌷";

if(tulipsFound===7){

showSecret();

}

};

}

for(let i=0;i<7;i++){

createTulip();

}

/*=========================
        SECRET SURPRISE
=========================*/

function showSecret(){

const secret=document.createElement("div");

secret.style.position="fixed";

secret.style.inset="0";

secret.style.background="rgba(5,0,15,.92)";

secret.style.display="flex";

secret.style.justifyContent="center";

secret.style.alignItems="center";

secret.style.padding="30px";

secret.style.zIndex="999999";

secret.innerHTML=

`

<div style="max-width:700px;text-align:center;color:white;font-family:Poppins">

<h1 style="font-family:Great Vibes,cursive;font-size:70px;color:#ffd9ff">

Hehehehehe 😭🌷

</h1>

<p style="line-height:2.2;font-size:20px;margin-top:30px;">

Aarreeeee Jaannnnnuuuuu

Aappne sach me

Saare 7 tulips dhoondh liyeee

Hehehehehe

laagggaa hhee thhaa muujhhhhee 

hhhhaaa tooohhh aajj girlfriends dayy haaii 

paattaa haai hamko ish cheej ke baare mae 

phele bilkul nhi pata thhaa ki 

ye girlfriends day bhi hota hai 

waaahhhhhhhh parr aabb ham khuuudd aappnni jaannnuuu 

keee liiiyyyee kucchh baannnaa rhhee haaaaiii

hammaarrii haallaaatt thheek nhi auurr jeebbb mae paiisee nhi tohh aiisaa kucchh gifftt kr ke ham 

aapkkee chehhree ki muskaan toh nhi deekhh skttee par ham bas 

itna chahttee hai ki ye dekhne ke baaadd aapke chehre par ek badi si muskaan aaye 

🫠🌷💜



💜🌷😭

</p>

<h2 style="margin-top:40px;font-family:Great Vibes,cursive;font-size:55px;">

Hhhaa Baaaabbbbyyy...

I loooooovvvvveeeee yyoouuuuuuuuuuu...

🫠🌷💜

</h2>

</div>

`;

document.body.appendChild(secret);

secret.onclick=()=>{

secret.remove();

};

}

/*=========================
        ANIMATION CSS
=========================*/

const animationStyle=document.createElement("style");

animationStyle.innerHTML=`

@keyframes twinkle{

0%,100%{opacity:.2;transform:scale(.8);}

50%{opacity:1;transform:scale(1.3);}

}

@keyframes float1{

0%{transform:translate(0,0);}

50%{transform:translate(60px,-40px);}

100%{transform:translate(0,0);}

}

@keyframes float2{

0%{transform:translate(0,0);}

50%{transform:translate(-70px,30px);}

100%{transform:translate(0,0);}

}

@keyframes fallPetal{

0%{

transform:translateY(-60px) rotate(0deg);

opacity:1;

}

100%{

transform:translateY(120vh) translateX(120px) rotate(720deg);

opacity:0;

}

}

@keyframes cloudMove{

0%{

transform:translateX(0);

}

100%{

transform:translateX(170vw);

}

}

#cursorGlow{

position:fixed;

width:160px;

height:160px;

border-radius:50%;

pointer-events:none;

background:radial-gradient(circle,rgba(185,120,255,.18),transparent);

transform:translate(-50%,-50%);

filter:blur(25px);

z-index:9999;

}

`;

document.head.appendChild(animationStyle);

console.log("💜 Project Jaannnnnuuuuuuu Loaded Successfully 🌷");
