function demo() {
    var EmpId = 101;
    var EmpName = "MrGs";
    var EmpSal = 1245.23;
    var EmpStatus = true;
    var EmpInfo2 = " EmpId :" + EmpId + "\n" + "EmpName :" + EmpName + "\n" + "EmpSal :" + EmpSal + "\n" + "EmpStatus :" + EmpStatus;
    var EmpInfo = "  EmpId:".concat(EmpId, "\n                    EmpName:").concat(EmpName, "\n                    EmpSal:").concat(EmpSal, "\n                    EmpStatus:").concat(EmpStatus, "\n            ");
    console.log(EmpInfo);
    console.log(EmpInfo2);
}
demo();
