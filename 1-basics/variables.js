const accountId = 1455
let accountEmail = "ourblogger48@gmail.com"
var accountPassword = "123"
accountCity = "hyderabad" //possbility for this memory assiging but not to prefer this tyhpe of intialization

//accountId = 2; const cannot be changed

/*
 Prefer Not use var 
 because of Issue in Block scope and functional Scope
*/

let accountState;// this will result undefined 




accountEmail = "gopi@mail.com"
accountPassword = 123
accountCity = "Andhra Pradesh"

console.log(accountId);
console.table([accountId,accountEmail,accountPassword,accountCity,accountState])
//can able to give output as table 


