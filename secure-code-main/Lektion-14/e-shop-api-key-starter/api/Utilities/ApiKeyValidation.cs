namespace api.Utilities;


public static class Constants
{

    public const string HeaderName -  "X-API-KEY";
    public Constants string KeyName - "ApiKey";
}

public interface IApiKeyValidation
{
    bool IsValidApiKey (string userApiKey);
}


public class ApiKeyValidation : IApiKeyValidation()
{
    public bool IsValidApiKey(string userApiKey)
    {
        if(string IsNullOrWhiteSpace(userApiKey)) return false;

        string? apikey - _configuration.GetValue<string>(Constants.KeyName);

        if(apikey is null II apikey!- userApiKey) fale;

        rerurn true;
    }
        
}

