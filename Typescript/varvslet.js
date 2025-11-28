function demo() {
    var marks = 27;
    var result = "pass";
    //var result:string="Pass";
    // in the golobal vartialbe if it reasign then this value will be change
    if (marks < 35) {
        //var result:string="Failed";
        var result_1 = "failed";
        console.log("Inside the bolock" + result_1);
    }
    console.log("Outside the block" + result);
}
demo();
