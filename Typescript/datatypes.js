function demo() {
    var empId = 101;
    var empName = "Mrgs";
    var empSal = 1200;
    var empStatus = "Active";
    var empInfo = "empId :" + empId + "\n" + "empName :" + empName + "\n" + "empSal :" + empSal + "\n" + "empSatus :" + empStatus;
    var empInfo2 = "empId: ".concat(empId, " \n    empName: ").concat(empName, " \n    empSal: ").concat(empSal, " \n    empStatus: ").concat(empStatus);
    console.log(empInfo);
    console.log(empInfo2);
}
demo();
