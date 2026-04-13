let img = document.querySelector(".img");
let banner = document.querySelector(".banner-img")

let picture = ['banner1.jpg','banner2.jpg','banner3.jpg','banner4.jpg'];

let count = 0;

function cutimg(){
    img.src = './images/' + picture[count];
    
}
let timer = setInterval(function(){
    count++;
    if(count > picture.length - 1){
        count = 0;
    }
    cutimg();
},3000);
//鼠标划入计时器清除
banner.onmouseover = function(){
    clearInterval(timer);

}
//鼠标划出计时器继续
banner.onmouseout = function(){
    timer = setInterval(function(){
    count++;
    if(count > picture.length - 1){
        count = 0;
    }
    cutimg();
},3000);
}
