namespace BankingSystem;

public class Account
{
    public decimal Balance { get; protected set; }
    public bool IsBlocked { get; set; } = false;

    public virtual void Deposit(decimal amount)
    {
        Balance += amount;
    }

    public void Withdraw(decimal amount)
    {
        if (Balance < amount) 
            throw new InvalidOperationException("Not enough Balance, STUPID!");
        Balance -= amount;
    }
}
