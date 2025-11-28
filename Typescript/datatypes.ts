function demo()
{
    let empId:number=101;
    let empName:string="Mrgs";
    let empSal:number=1200;
    let empStatus:String="Active";

    let empInfo="empId :"+empId+"\n"+"empName :"+empName+"\n"+"empSal :"+empSal+"\n"+"empSatus :"+empStatus;

    let empInfo2= `empId: ${empId} 
    empName: ${empName} 
    empSal: ${empSal} 
    empStatus: ${empStatus}`;

   // console.log(empInfo);
    console.log(empInfo2);

}
demo();