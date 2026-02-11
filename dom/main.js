let btn2 = document.getElementById('open');
let btn = document.getElementById('close');
let container = document.querySelector('.container');
  

btn.onclick = function(){
    container.classList.add('hide');
    this.classList.add('hide');
    btn2.classList.remove('hide');
}
btn2.onclick = function(){
    this.classList.add('hide');
    container.classList.remove('hide');
    btn.classList.remove('hide');
}
