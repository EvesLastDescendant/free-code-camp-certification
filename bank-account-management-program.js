class BankAccount {
    constructor(balance = 0) {
        this.balance = balance;
        this.transactions = [];
    }

    deposit(amount) {
        if (amount > 0) {
            this.transactions.push({type: "deposit", amount});
            this.balance += amount;
            return `Successfully deposited $${amount}. New balance: $${this.balance}`;
        }
        if (amount <= 0) {
            return `Deposit amount must be greater than zero.`;
        }
    }

    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.transactions.push({type: "withdraw", amount});
            this.balance -= amount;
            return `Successfully withdrew $${amount}. New balance: $${this.balance}`;
        }
        if (amount <= 0 || amount > this.balance) {
            return `Insufficient balance or invalid amount.`
        }
    }

    checkBalance() {
        return `Current balance: $${this.balance}`;
    }

    listAllDeposits() {
        const allDeposits = this.transactions.filter(transaction => transaction.type === "deposit");
        const depositAmounts = allDeposits.map(deposit => deposit.amount);
        return `Deposits: ${depositAmounts.join(",")}`;
    }

    listAllWithdrawals() {
        const allWithdrawals = this.transactions.filter(transaction => transaction.type === "withdraw");
        const withdrawalAmounts = allWithdrawals.map(deposit => deposit.amount);
        return `Withdrawals: ${withdrawalAmounts.join(",")}`;
    }
}

const myAccount = new BankAccount(1500);
console.log(myAccount.deposit(50));
console.log(myAccount.deposit(50));
console.log(myAccount.withdraw(100));
console.log(myAccount.withdraw(500));
console.log(myAccount.withdraw(100));
console.log("\n");
console.log(myAccount.transactions);
console.log("\n");
console.log(myAccount.checkBalance());
console.log(myAccount.listAllDeposits());
console.log(myAccount.listAllWithdrawals());


