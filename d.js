let pic=['1','2','3','4','5','6','7','8','9','10','11','12','13','14','15']

 setInterval(inTime,10000)
 double()
function inTime(){

let s=document.getElementsByTagName('section')[0]
s.innerHTML= ""
double()

}


function double(){
let p1=[]
let p2=[] 

for(let i=0;i<30;i++)
{let r1=Math.floor(Math.random() * pic.length)
    let r2=Math.floor(Math.random() * pic.length)
    let temp=pic[r1]
    pic[r1]=pic[r2]
    pic[r2]=temp
}
p1[0]=pic[0]
p2[0]=pic[0]
let j1=1,j2=1;
console.log(pic.length);
// מילוי המערכים הקטנים לאחר ערבוב המערך הראשי
for(let i=1; i<pic.length;i+=2){    
p1[j1++]=pic[i]

if((i+1)<pic.length)
{
p2[j2++]=pic[i+1] 

}

}
console.log(p2.length);
let a1=Math.floor(Math.random() * p1.length)
let a2=Math.floor(Math.random() * p2.length)
let temp1=p1[a1]
p1[a1]=p1[0]
p1[0]=temp1
let temp2=p2[a2]
p2[a2]=p2[0]
p2[0]=temp2

createC(p1,p2)
}

function createC(arr1,arr2){
    let d1=document.createElement('div')
    let d2=document.createElement('div')
   let sec=document.getElementsByTagName('section')[0]
    sec.appendChild(d1)
    sec.appendChild(d2)

    for(let index=0; index<arr1.length; index++)
    {
       let pics=document.createElement('img')
        d1.appendChild(pics)
      pics.src="./pic/"+arr1[index]+".png"}
        for(let index=0; index<arr2.length; index++) 
    {
        let pics=document.createElement('img')
        d2.appendChild(pics)
      pics.src="./pic/"+arr2[index]+".png"
   } 

}


