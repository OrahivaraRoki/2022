using System;
using System.Reflection;
using Azure.Identity;
using Microsoft.Azure.Functions.Extensions.DependencyInjection;
using Microsoft.Extensions.Configuration;
using Microsoft.FeatureManagement;

[assembly: FunctionsStartup(typeof(AzureAppConfigSampleFunction.AzureAppConfigStartup))]

namespace AzureAppConfigSampleFunction
{
    class AzureAppConfigStartup : FunctionsStartup
    {
        public const string SentinelKey = "TestApp:Settings:Sentinel";

        public override void ConfigureAppConfiguration(IFunctionsConfigurationBuilder builder)
        {
            var azAppConfigConnection = new ConfigurationBuilder().AddUserSecrets(Assembly.GetExecutingAssembly(), true).Build()["AppConfig"];

            if (string.IsNullOrEmpty(azAppConfigConnection))
            {
                throw new InvalidOperationException("The Azure App Configuration endpoint is not found in local secrets. Please manually assgin it to 'azAppConfigConnection'.");
            }

            if (Uri.TryCreate(azAppConfigConnection, UriKind.Absolute, out var endpoint))
            {
                // Use Azure Active Directory authentication.
                // The identity of this app should be assigned 'App Configuration Data Reader' or 'App Configuration Data Owner' role in App Configuration.
                // For more information, please visit https://aka.ms/vs/azure-app-configuration/concept-enable-rbac
                builder.ConfigurationBuilder.AddAzureAppConfiguration(options =>
                {
                    options.Connect(endpoint, new DefaultAzureCredential());
                    // Load all keys that start with 'TestApp:' and have no label
                    options.Select("TestApp:*");
                    // Configure to reload configuration if the registered key 'TestApp:Settings:Sentinel' is modified.
                    // Use the default cache expiration of 30 seconds. It can be overriden via AzureAppConfigurationRefreshOptions.SetCacheExpiration.
                    options.ConfigureRefresh(refresh =>
                    {
                        refresh.Register(SentinelKey, refreshAll: true);
                    });
                    // Load all feature flags with no label. To load specific feature flags and labels, set via FeatureFlagOptions.Select.
                    // Use the default cache expiration of 30 seconds. It can be overriden via FeatureFlagOptions.CacheExpirationInterval.
                    options.UseFeatureFlags();
                });
            }
        }

        public override void Configure(IFunctionsHostBuilder builder)
        {
            // Make Azure App Configuration services and feature manager available through dependency injection
            builder.Services.AddAzureAppConfiguration();
            builder.Services.AddFeatureManagement();
        }
    }
}
