const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  item.addEventListener("click", () => {

    item.classList.toggle("active");

    const icon = item.querySelector(".icon2");

    if(item.classList.contains("active")){
      icon.textContent = "-";
    }else{
      icon.textContent = "+";
    }

  });
});


const container = document.getElementById("blogContainer");

document.getElementById("next").onclick = () =>{
container.scrollLeft += 400;
}

document.getElementById("prev").onclick = () =>{
container.scrollLeft -= 400;
}

const container2 = document.getElementById("cards-wrapper");

const leftBtn = document.querySelector(".btn-primary");
const rightBtn = document.querySelector(".btn-secondary");

leftBtn.onclick = () => {
  container2.scrollLeft -= 400;
};

rightBtn.onclick = () => {
  container2.scrollLeft += 400;
};


const container3 = document.getElementById("testi-cards-cont")
const leftBtn3 =document.getElementById("small-btn1");
const rightBtn3 =document.getElementById("small-btn2");

leftBtn3.onclick = () => {
  container3.scrollLeft -= 400;
};

rightBtn3.onclick = () => {
  container3.scrollLeft += 400;
};

