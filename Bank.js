let bankAccount = {
    accountHolderName: "Aditya",
    accountNumber: "9412464983",
    accountBalance: 5000,

    deposit: function(amount) {
        this.accountBalance += amount;
        console.log("Amount Deposited: ₹" + amount);
    },

    withdraw: function(amount) {
        if (amount > this.accountBalance) {
            console.log("Insufficient Balance");
        } else {
            this.accountBalance -= amount;
            console.log("Amount Withdrawn: ₹" + amount);
        }
    },

    displayBalance: function() {
        console.log("Current Balance: ₹" + this.accountBalance);
    }
};

bankAccount.displayBalance();

bankAccount.deposit(5000);
bankAccount.displayBalance();

bankAccount.withdraw(3000);
bankAccount.displayBalance();

bankAccount.withdraw(20000);