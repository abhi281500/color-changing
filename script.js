const body = document.querySelector('body')
    
    const grey=document.getElementById('grey')
    const white=document.getElementById('white')
    const pink=document.getElementById('pink')
    const green=document.getElementById('green')
    const yellow=document.getElementById('yellow')

    grey.addEventListener('click',function(){
        body.style.backgroundColor='grey'
    })
    white.addEventListener('click',function(){
        body.style.backgroundColor ='white'
    })
   green.addEventListener('click',function(){
        body.style.backgroundColor ='green'
    })
    yellow.addEventListener('click',function(){
        body.style.backgroundColor ='yellow'
    })
    pink.addEventListener('click',function(){
        body.style.backgroundColor ='pink'
    })