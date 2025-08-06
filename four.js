class account{
    acc_name;
    acc_addr;
    acc_mobile;
    constructor(name,addr,phno){
        this.acc_name;
        this.acc_addr;
        this.acc_mobile;
    }
    update_mobileno(phno){}
    update_address(addr){}
}
class SA extends account{
    acc_id;
    acc_bal;
    min_bal=500;
    construction(id,name,addr,phno,amount){
        (name,addr,phno);
        this.acc_id=id;
        this.acc_bal=amount;
    }
    deposit_amount(amount){}
    withdrawl_amount(amount){}
    get_bal(){return 0}
}
class CA extends account{
    acc_id;
    acc_bal;
    min_bal=5000;
    constructor(id,name,addr,phno,amount){
        (name,addr,phno);
        this.acc_id=id;
        this.acc_id=amount;
    }
    deposit_amount(amount){}
    withdrawl_amount(amount){}
    get_bal(){return 0}
}
let sa1=new SA(101,'jk','WAYNAD',9398948262,5000)
let cal=new CA(1001,'kj','ND',9398948362,15000)
console.log(sal)
console.log(cal)