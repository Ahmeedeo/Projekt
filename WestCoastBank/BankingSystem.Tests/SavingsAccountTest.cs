namespace BankingSystem.Tests;

public class SavingsAccountTest
{
    [Fact]
    public void ShouldCreateSavingsAccountWithBaseInterest()
    {
        // Arrange...
        SavingsAccount account = new();

        // Assert...
        account.InterestRate = 0.025m;
        decimal amount = 100M;
        account.Deposit(amount);
        decimal balance = amount * (1 + account.InterestRate);

        // 1+ 0.025 = 1.025 199 * 1.025
        // 100 * 0.025 =

        // Assert...
        Assert.Equal(balance, account.Balance);
    }

    [Fact]
    public void ShouldCalculateCorrectBalance()
    {
        //Arrange
        SavingsAccount account = new();


        //Act..
        account.InterestRate = 0.025M;
        decimal amount = 100M;
        account.Deposit(amount);
        decimal balance = amount * (1 + account.InterestRate);


        //Assert..
        Assert.Equal(balance, account.Balance);
    }
}
