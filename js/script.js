//console.log("aaa");
const pageTop = document.querySelector('#js-page-top');

pageTop.addEventListener('click',()=>{
    window.scrollTo({
        top:0,
        behavior:'smooth'
    });
});
const fadeTexts = document.querySelector('.mv');

const showText = (entries,observer)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.animate(
                {
                    opacity:[0,1],
                    transform:['translateY(20px)','translateY(0)']
                },
                {
                    duration:800,
                    easing:'ease-out',
                    fill:'forwards'
                }
            );
            observer.unobserve(entry.target);
        }
    });
};

const textObserver =new IntersectionObserver(showText,{
    rootMargin:'0px 0px -150px 0px'
});

// fadeTexts.forEach((text)={
//     textObserver(text)
// });