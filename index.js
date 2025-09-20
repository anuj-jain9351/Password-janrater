
const copeicon = document.getElementById('copybtn')
const pass = document.getElementById('genpass')
const b = document.getElementById('head')
const random = Math.random(b)
const range = document.getElementById('range')
const rangevalue = document.getElementById('rangevalue')
rangevalue.innerText = range.value


const upercase = document.getElementById('capLet')
const lovercase = document.getElementById('smaLet')
const number = document.getElementById('number')
const symble = document.getElementById('symbol')

range.addEventListener('input',(e)=>{
    rangevalue.innerText = e.target.value
})


pass.addEventListener('click',()=>{
     let capitalLater = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
     let smallLater = 'abcdefghijklmnopqrstuvwxyz'
     let Number = '0123456789'
     let Symble = '!@#$%&*?'

     let finalStr = ''
     let latesPass = ''
    

     
     if(upercase.checked){
        finalStr += capitalLater;  
    }

    
     if(lovercase.checked){
        finalStr += smallLater;  
    }

    
     if(number.checked){
        finalStr += Number;  
    }

    
     if(symble.checked){
        finalStr += Symble;  
    }


    
         if(finalStr === ""){
        alert("please select any one fild")
        return;

    }

     for(let i = 0; i < range.value;i++){
       let random = Math.floor(Math.random()* finalStr.length)
       latesPass +=finalStr[random]
     }

         
     b.innerText = `${latesPass}`
})


copeicon.addEventListener('click',()=>{
    window.navigator.clipboard.writeText( b.innerText) 
})