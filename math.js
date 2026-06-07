let defaultVal=30;

function sum(a,b){
    return a+b+defaultVal;
}

function sub(a,b){
    return a-b-defaultVal;
}

module.exports={sum,sub,defaultVal};