"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UniverseEditorMcpAdapter = void 0;
const Extension_1 = require("../../Common/Instantiation/Extension");
InstantiationService_1 = require("../../Common/Instantiation/InstantiationService");
Service_1 = require("../../Common/Service");
AiRegister_1 = require("../AiRegister");
IAiToolRegistry_1 = require("../Runtime/IAiToolRegistry");
ActiveContextTracker_1 = require("./ActiveContextTracker");

function getToolRegistry()
{
    try
    {
        return (0, Service_1.getInstantiationService)().InvokeFunction(e => e.Get(IAiToolRegistry_1.IAiToolRegistry))
    }
    catch (e)
    {
        if (!(e instanceof Error && e.message.includes("unknown service 'IAiToolRegistry'"))) throw e;
        (0, AiRegister_1.registerAiAssistServices)();
        var r = new InstantiationService_1.InstantiationService(Extension_1.singletonManager.GetServiceCollection());
        return (0, Service_1.setInstantiationService)(r), r.InvokeFunction(e => e.Get(IAiToolRegistry_1.IAiToolRegistry))
    }
}

function createMcpResponse(e; r = !1)
{
    return {
        IsError: r,
        StructuredContent: e
    }
}
class UniverseEditorMcpAdapter
{
    constructor()
    {
        ActiveContextTracker_1.ActiveContextTracker.Instance.Start()
    }
    ListTools()
    {
        return {
            Tools: getToolRegistry().GetAllDefinitions().map(e => (
            {
                Name: e.Name,
                Description: e.Description,
                Category: e.Category,
                InputSchema:
                {
                    Type: "object",
                    Properties: e.Parameters.Properties,
                    Required: e.Parameters.Required
                }
            }))
        }
    }
    CreateContext()
    {
        return ActiveContextTracker_1.ActiveContextTracker.Instance.Start(), getToolRegistry().CreateContext(ActiveContextTracker_1.ActiveContextTracker.Instance.GetLastActive()?.PrimaryUid)
    }
    async CallTool(e, r)
    {
        var t = getToolRegistry();
        const
        {
            Parameters: o,
            ToolName: n
        } = e;
        i = new Set(["ToolName", "Parameters"]);
        e = e && "object" == typeof e ? Object.keys(e).filter(e => !i.has(e)) : [];
        if (0 < e.length) return createMcpResponse(
        {
            Code: "INVALID_ARGS",
            Message: `CallTool 收到未知字段: ${e.join(", ")}。` + "工具参数必须放在 'Parameters' 字段下，而不是 'Args' / 'Arguments' / 'Params' / 'Input' 等。完整契约：{ ToolName, Parameters? }。",
            UnknownFields: e
        }, !0);
        if (!n) return createMcpResponse(
        {
            Code: "INVALID_ARGS",
            Message: "CallTool 缺少必填字段 ToolName。完整契约：{ ToolName, Parameters? }。"
        }, !0);
        if (void 0 !== o && ("object" != typeof o || Array.isArray(o) || !o)) return createMcpResponse(
        {
            Code: "INVALID_ARGS",
            Message: "字段 'Parameters' 必须是已解析的对象（不接受 JSON 字符串、数组或 null）。请把 JSON 字符串先解析成对象再传入。"
        }, !0);
        e = await t.Execute(
        {
            Context: r,
            ToolName: n,
            Parameters: o ??
            {}
        });
        if (!e.Success && "INVALID_PARAMETERS" === e.Error?.Code)
        {
            r = t.GetAllDefinitions().find(e => e.Name === n);
            if (r) return createMcpResponse(
            {
                ...e,
                Hint: "工具调用失败。请按下方 ToolInputSchema 检查 Parameters；注意工具参数必须放在 CallTool 的 'Parameters' 字段下（不是 'Args' / 'Arguments' / 'Params' / 'Input'）。",
                ToolInputSchema:
                {
                    Type: "object",
                    Properties: r.Parameters.Properties,
                    Required: r.Parameters.Required
                }
            }, !0)
        }
        return createMcpResponse(e, !e.Success)
    }
}
exports.UniverseEditorMcpAdapter = UniverseEditorMcpAdapter;
//# sourceMappingURL=UniverseEditorMcpAdapter.js.map
