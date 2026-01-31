namespace BankingSystem;

public class SavingsAccount : Account
{
    public decimal InterestRate { get; set; }
    override public void Deposit (decimal amount)
    {
        Balance += amount;
        Balance *= 1 + InterestRate;
        //Balance = Balance * (1 + InterestRate);
    }
} 



