const atmAccount = {
    owner: "Nugo Natroshvili",
    pin: 1234,
    balance: 500,
    dailyLimit: 400,
    failedAttempts: 0,
    isLocked: false,
    transactions: []
};

// TASK 1
function authenticate(account, enteredPin) {
    if (account === atmAccount.isLocked) {
        console.log("False");
    }
    if (enteredPin === atmAccount.pin) {
        atmAccount.failedAttempts = 0;
        console.log("Failed Attempts -", atmAccount.failedAttempts);
    } else if (enteredPin !== atmAccount.pin) {
        atmAccount.failedAttempts ++;
        console.log("Failed Attempts -", atmAccount.failedAttempts);
    }
    if (atmAccount.failedAttempts === 3) {
        atmAccount.isLocked = true;
        console.log("Account is locked");
    }
}
authenticate(atmAccount, 2313);


// TASK 2
function checkBalance(account) {
    account = atmAccount.balance;
    console.log(account);
}
checkBalance(atmAccount);


// TASK 3
function deposit(account, amount) {
    if (0 > amount) {
        console.log("Amount must be positive number");
    }
    if (amount > 0) {
        atmAccount.balance = atmAccount.balance + amount;
        console.log(atmAccount.balance);
        console.log("type: DEPOSIT, amount:", amount);
    }
}
deposit(atmAccount, 400);


// TASK 4
function withdraw(account, amount) {
    if (0 > amount) {
        console.log("Amount must be positive number");
    }
    if (amount > atmAccount.balance) {
        console.log("Amount should not be more than balance");
    }
    if (amount > atmAccount.dailyLimit) {
        console.log("Amount should not be more than daily limit");
    }
    if (atmAccount.balance !== atmAccount.balance) {
        console.log(atmAccount.balance);
        console.log("type: WITHDRAW, amount:", amount);
    }
}
withdraw(atmAccount, 500);


// TASK 5
function getTodayWithdrawTotal(account) {
    account = atmAccount.balance;
    console.log(account);
}
getTodayWithdrawTotal(atmAccount);


// TASK 6
function printTransaction(account) {
    account = atmAccount.balance;
    let deposit = 200;
    let output1 = account + deposit;
    if (output1 > atmAccount.balance) {
        console.log("Deposit: +", deposit);
    }
    let withdraw = 100;
    let output2 = account - deposit;
    if (output2 < atmAccount.balance) {
        console.log("Withdraw: -", withdraw);
    }
}
printTransaction(atmAccount);


// TASK 8
function atmMenu(account, pin) {
}
atmMenu(atmAccount, 1234);