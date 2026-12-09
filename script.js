/*let sum=function()
{
    console.log(10+20);
}
sum();*/
/*let sum=function(a,b)
{
    return a+b;
}
sum(10,20)
console.log(sum(10,20))*/
/*console.log("start")
setTimeout(()=>{
    console.log("delayed time");
},2000)
console.log("waiting")
console.log("end")
const mypromise=new Promise((resolve,reject)=>{
    let orderplaced=false
    if(orderplaced)
    {
        resolve("ordersuccesfull")
    }
    else{
        reject("order rejected");
    }
   
   
})
 //console.log(mypromise)//
 mypromise.then((result)=>{
    console.log(result)

}).
catch((result)=>{
    console.log(result)
}).
finally(()=>
{
    console.log("no orders");
})
*/
async function getDatas()
{
    return new Promise((resolve)=>
    {
        setTimeout(()=>
        {
            console.log("delayed time")
        },2000)
        resolve();
    })

}
/*getDatas()
//console.log(getDatas())
getDatas().then((result)=>
{
  console.log(result)
})*/
/*function display(){
    console.log("start");
    let name=getDatas();
    console.log("end")
}*/
//display()
 async function display(){
    console.log("start");
    //let name=await getDatas();
    await getDatas()
    //console.log(name);
    console.log("end")
}
display()



