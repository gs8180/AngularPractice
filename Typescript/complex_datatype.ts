//it mean non-primitive datatypes ->ennums,arrays,tuples,class,interfaces.
//Ennum
function SampleFun() {
    enum Color {
        Red=1212,
        Yellow, 
        Green=6565,
        Pink=1234,
        Balck=2541
    }
    console.log("----------------- Ennum -----------------");
    console.log(Color.Yellow);// it show her index no
    console.log(Color[6565]); //Green

    console.log("----------------- Array -----------------");
   
    let arr:number[]=[101,102,103,105,106];
    let Course:Array<string>=["java","python","angular"];
    //two way to write array

    console.log(arr[1]);
    console.log(Course[0]);
    for(var i=0; i<Course.length; i++)
    {
        console.log(Course[i]);
    }
    //using while 
    var i=0;
        console.log("----------------- array using while -----------------");
    while(i<Course.length)
    {
        console.log(Course[i]);
        i++;
    }
        console.log("----------------- Tuple ---------------------");
   //let dob:Array<number>=[03,jan,2000];

   let dob1:[number,string,number]=[3,"jan",2000];
   for(let item of dob1)
   {
    console.log(item);
   }
   console.log(dob1[1]);

   console.log("----------------- Object -----------------");
   let Emp=[

    {
                EmpId:101,
                EmpName:"Mrgs",
                EmpSal:1022,
                EmpSatus:"Active",
                EmpSkill:[
                    "java","python","angular","mysql"
                ]

   },
   {
                EmpId:101,
                EmpName:"Mrgs",
                EmpSal:1022,
                EmpSatus:"Active",
                EmpSkill:[
                    "java","python","angular","mysql"
                ]

   },
   {
                EmpId:101,
                EmpName:"Mrgs",
                EmpSal:1022,
                EmpSatus:"Active",
                EmpSkill:[
                    "java","python","angular","mysql"
                ]

   },
   {
                EmpId:101,
                EmpName:"Mrgs",
                EmpSal:1022,
                EmpSatus:"Active",
                EmpSkill:[
                    "java","python","angular","mysql"
                ]

   }
   ];

    for (var item of Emp)
         {
            console.log(item);

    }

}
SampleFun();
