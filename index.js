let slideBtnleft = document.getElementById("slide-btn-left");
let slideBtnright = document.getElementById("slide-btn-right");
let imgItem = document.querySelectorAll(".image-item");


let currentIndex = 0;

console.log(imgItem.length-1);

let startSlider = 0;
let endSlider = (imgItem.length-1) * 100 //700

slideBtnleft.addEventListener("click",handleLeftBtn)
function handleLeftBtn(){
    if(startSlider < 0){
        startSlider = startSlider + 100;
    }
    imgItem.forEach(element =>{
        element.style.transform = `translateX(${startSlider}%)`
    });
};

slideBtnright.addEventListener("click", handleRightBtn) 

function handleRightBtn(){
    if(startSlider >= -endSlider+100){
    startSlider = startSlider - 100;
    }
    imgItem.forEach(element =>{
        element.style.transform = `translateX(${startSlider}%)`
    }) ;   
};
// render auomatic function
 function renderSlideAuto(){
    if(startSlider >= -endSlider+100){
        handleRightBtn()
    }
    else{
     startSlider = 0;
    }
 }
 setInterval(renderSlideAuto,2000);
 
/***sidebar navigation */
const sidebarNavigationEl = document.getElementById("sidebar-container-navigation-id")
const sidebarOpenNavigationEl = document.getElementById("open-nav-sidebar")
const sidebarCloseNavigationEl = document.getElementById("sidebar-navigation-close")

console.log(sidebarNavigationEl)

sidebarOpenNavigationEl.addEventListener("click", () => {
    sidebarNavigationEl.classList.toggle("sidebar-show");
}); 

sidebarCloseNavigationEl.addEventListener("click",()=>{
    sidebarNavigationEl.classList.toggle("sidebar-show");
}
)

/***todays deals container */
let today_deal_btn_prevEl = document.getElementById("today_deal_btn_prev");
let today_deal_btn_nextEl = document.getElementById("today_deal_btn_next");
let productList = document.getElementById("today_deals_prodect_list");

let scrollAmount = 0;

let maxScroll = productList.length;

today_deal_btn_nextEl.addEventListener("click", () => {

    scrollAmount += 230;

    if(scrollAmount > maxScroll){
        scrollAmount = maxScroll;
    }

    productList.style.transform = `translateX(-${scrollAmount}px)`;
});

today_deal_btn_prevEl.addEventListener("click", () => {

    scrollAmount -= 230;

    if(scrollAmount < 0){
        scrollAmount = 0;
    }

    productList.style.transform = `translateX(-${scrollAmount}px)`;
});