function demo()
{
    var marks:number=27;
    let result: string ="pass";
    //var result:string="Pass";
    // in the golobal vartialbe if it reasign then this value will be change

    if(marks<35)
    {
        //var result:string="Failed";
        let result:string="failed";
        console.log("Inside the bolock" +result);
    }
    
        console.log("Outside the block"+result);
}
demo();