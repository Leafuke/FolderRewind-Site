using System.Text.Json;
using FolderRewind.Plugin.Abstractions;

namespace GameRewind;

public sealed partial class Plugin
{
    public IReadOnlyList<PluginCommandDescriptor> Commands { get; } =
        [new(new PluginCommandId(Id, "backup"), "Back up a reviewed example config",
            JsonSerializer.SerializeToElement(new {
                type = "object", properties = new { configId = new { type = "string" } },
                required = new[] { "configId" }, additionalProperties = false })),
         new(new PluginCommandId(Id, "backup-single"), "Back up the only GameRewind project",
            JsonSerializer.SerializeToElement(new { type = "object", additionalProperties = false }))
            { DefaultHotkey = "Ctrl+Shift+F8", IsGlobalHotkey = false }];

    public async ValueTask<PluginCommandResult> ExecuteAsync(
        PluginCommandRequest request, PluginInvocationContext context)
    {
        using var linked = CancellationTokenSource.CreateLinkedTokenSource(
            context.OperationCancellation, context.PluginLifetime);
        var token = linked.Token;
        token.ThrowIfCancellationRequested();
        string configId;
        if (request.Id == Commands[1].Id && request.Arguments.Count == 0)
        {
            var projects = await context.HostServices.Configs.QueryAsync(Kind, token);
            if (projects.Count != 1)
            {
                var code = projects.Count == 0 ? "example.no_project" : "example.multiple_projects";
                return new(OperationOutcome.Blocked, new Dictionary<string, JsonElement>(),
                    [new(code, DiagnosticSeverity.Warning, "PluginCommand", Id.Value,
                        new Dictionary<string, string>())]);
            }
            configId = projects[0].ConfigId;
        }
        else if (request.Id == Commands[0].Id && request.Arguments.Count == 1
            && request.Arguments.TryGetValue("configId", out var id)
            && id.ValueKind == JsonValueKind.String && !string.IsNullOrWhiteSpace(id.GetString()))
        {
            configId = id.GetString()!;
        }
        else return Result(OperationOutcome.Blocked);

        token.ThrowIfCancellationRequested();
        context.HostServices.Logger.Log(DiagnosticSeverity.Information, "Example backup requested.");
        var outcome = await context.HostServices.Backups.RequestAsync(configId, null,
            new BackupRequestOptions { Comment = "GameRewind example" }, token);
        return Result(outcome);
    }
}
