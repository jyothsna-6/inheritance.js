class Account{
    acc_Name;
    acc_Addr;
    acc_Mobile;
    constructor(name,addr,phno){
        this.acc_Name=name;
        this.acc_Addr=addr;
        this.acc_Mobile=phno;
    }
}
class CA extends Account{
    acc_id;
    acc_bal;
    min_bal=500;
}
let Ca1=new CA(1001,'js','nd',7702,25000)
console.log(Ca1)