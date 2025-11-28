//it mean non-primitive datatypes ->ennums,arrays,tuples,class,interfaces.
//Ennum
function SampleFun() {
    var Color;
    (function (Color) {
        Color[Color["Red"] = 1212] = "Red";
        Color[Color["Yellow"] = 1213] = "Yellow";
        Color[Color["Green"] = 6565] = "Green";
        Color[Color["Pink"] = 1234] = "Pink";
        Color[Color["Balck"] = 2541] = "Balck";
    })(Color || (Color = {}));
    console.log("----------------- Ennum -----------------");
    console.log(Color.Yellow); // it show her index no
    console.log(Color[6565]); //Green
    console.log("----------------- Array -----------------");
    var arr = [101, 102, 103, 105, 106];
    var Course = ["java", "python", "angular"];
    //two way to write array
    console.log(arr[1]);
    console.log(Course[0]);
    for (var i = 0; i < Course.length; i++) {
        console.log(Course[i]);
    }
    //using while 
    var i = 0;
    console.log("----------------- array using while -----------------");
    while (i < Course.length) {
        console.log(Course[i]);
        i++;
    }
    console.log("----------------- Tuple ---------------------");
    //let dob:Array<number>=[03,jan,2000];
    var dob1 = [3, "jan", 2000];
    for (var _i = 0, dob1_1 = dob1; _i < dob1_1.length; _i++) {
        var item_1 = dob1_1[_i];
        console.log(item_1);
    }
    console.log(dob1[1]);
    console.log("----------------- Object -----------------");
    var Emp = [
        {
            EmpId: 101,
            EmpName: "Mrgs",
            EmpSal: 1022,
            EmpSatus: "Active",
            EmpSkill: [
                "java", "python", "angular", "mysql"
            ]
        },
        {
            EmpId: 101,
            EmpName: "Mrgs",
            EmpSal: 1022,
            EmpSatus: "Active",
            EmpSkill: [
                "java", "python", "angular", "mysql"
            ]
        },
        {
            EmpId: 101,
            EmpName: "Mrgs",
            EmpSal: 1022,
            EmpSatus: "Active",
            EmpSkill: [
                "java", "python", "angular", "mysql"
            ]
        },
        {
            EmpId: 101,
            EmpName: "Mrgs",
            EmpSal: 1022,
            EmpSatus: "Active",
            EmpSkill: [
                "java", "python", "angular", "mysql"
            ]
        }
    ];
    for (var _a = 0, Emp_1 = Emp; _a < Emp_1.length; _a++) {
        var item = Emp_1[_a];
        console.log(item);
    }
}
SampleFun();
