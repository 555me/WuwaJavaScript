"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiToolRegistry = void 0;
const Log_1 = require("../../Common/Misc/Log");
EditorObjectUid_1 = require("../../Common/Operation/EditorObjectUid");
Service_1 = require("../../Common/Service");
IAiAppearanceBlueprintToolsProvider_1 = require("../ToolProviders/IAiAppearanceBlueprintToolsProvider");
IAiCreateToolsProvider_1 = require("../ToolProviders/IAiCreateToolsProvider");
IAiDeleteToolsProvider_1 = require("../ToolProviders/IAiDeleteToolsProvider");
IAiIntrospectToolsProvider_1 = require("../ToolProviders/IAiIntrospectToolsProvider");
IAiMetaToolsProvider_1 = require("../ToolProviders/IAiMetaToolsProvider");
IAiMutateToolsProvider_1 = require("../ToolProviders/IAiMutateToolsProvider");
IAiReadToolsProvider_1 = require("../ToolProviders/IAiReadToolsProvider");
IAiSearchToolsProvider_1 = require("../ToolProviders/IAiSearchToolsProvider");
IAiValidateToolsProvider_1 = require("../ToolProviders/IAiValidateToolsProvider");
class AiToolRegistry
{
    constructor()
    {
        this.NgS = new Map, (0, Service_1.getInstantiationService)().InvokeFunction(r =>
        {
            for (const e of [r.Get(IAiSearchToolsProvider_1.IAiSearchToolsProvider);
r.Get(IAiReadToolsProvider_1.IAiReadToolsProvider);
r.Get(IAiValidateToolsProvider_1.IAiValidateToolsProvider);
r.Get(IAiCreateToolsProvider_1.IAiCreateToolsProvider);
r.Get(IAiMutateToolsProvider_1.IAiMutateToolsProvider);
r.Get(IAiDeleteToolsProvider_1.IAiDeleteToolsProvider);
r.Get(IAiMetaToolsProvider_1.IAiMetaToolsProvider);
r.Get(IAiIntrospectToolsProvider_1.IAiIntrospectToolsProvider);
r.Get(IAiAppearanceBlueprintToolsProvider_1.IAiAppearanceBlueprintToolsProvider)])
                for (const o of e.GetTools()) this.Register(o)
        })
    }
    Register(r)
    {
        if (this.NgS.has(r.Definition.Name)) throw new Error(`AiToolRegistry: Tool ${r.Definition.Name} 已注册`);
        this.NgS.set(r.Definition.Name, r)
    }
    GetAllDefinitions()
    {
        return Array.from(this.NgS.values()).map(r => r.Definition)
    }
    async Execute(r)
    {
        var e = this.NgS.get(r.ToolName);
        if (!e) return {
            Success: !1,
            Error:
            {
                Code: "UNKNOWN_TOOL",
                Message: `Tool ${r.ToolName} 不存在`
            }
        };
        var o = this.VgS(e, r.Parameters);
        i = this.HgS(e, o);
        if (i) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: i
            }
        };
        i = Date.now();
        try
        {
            var t = await e.Execute(o, r.Context);
            return t.Metadata = {
                ...t.Metadata ??
                {
                    AffectedObjects: []
                },
                ExecutionTimeMs: Date.now() - i
            }, t
        }
        catch (r)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "TOOL_EXECUTION_FAILED",
                    Message: r instanceof Error ? r.message : "未知错误"
                },
                Metadata:
                {
                    ExecutionTimeMs: Date.now() - i
                }
            }
        }
    }
    CreateContext(r)
    {
        let e = void 0;
        var o;
        return r && ((o = (0, EditorObjectUid_1.getEditorObjTypeByUid)(r)) ? e = {
            Uid: r,
            ObjectType: o
        } : (0, Log_1.warn)(`AiToolRegistry: 无法识别 uid ${r} 的类型，已创建空连接上下文`)),
        {
            CreatedAt: Date.now(),
            PrimaryObject: e,
            SnapshotStack: []
        }
    }
    HgS(r, e)
    {
        var o, i;
        r = r.Definition.Parameters;
        for (const s of r.Required ?? [])
            if (void 0 === e[s]) return "缺少必填参数 " + s;
        for ([o, i] of Object.entries(r.Properties))
        {
            var t = e[o];
            if (void 0 !== t && (i.Enum && !i.Enum.includes(t))) return `参数 ${o} 不在允许范围内`
        }
    }
    VgS(r, e)
    {
        var o, i;
        t = {
            ...e
        };
        for ([o, i] of Object.entries(r.Definition.Parameters.Properties))
        {
            var s = t[o];
            void 0 !== s && (t[o] = this.jgS(s, i))
        }
        return t
    }
    jgS(r, e)
    {
        switch (e.Type)
        {
            case "any":
                return r;
            case "array":
                var o = this.$gS(r);
                return Array.isArray(o) ? o.map(r => this.jgS(r, e.Items)) : r;
            case "boolean":
                if ("string" == typeof r)
                {
                    o = r.trim().toLowerCase();
                    if ("true" === o) return !0;
                    if ("false" === o) return !1
                }
                return 1 === r || 0 === r ? 1 === r : r;
            case "number":
                return "string" != typeof r || "" === r.trim() ? r : (o = Number(r), Number.isFinite(o) ? o : r);
            case "object":
                o = this.$gS(r);
                return void 0 === o || "object" != typeof o || Array.isArray(o) ? r : o;
            case "string":
                return "number" == typeof r || "boolean" == typeof r ? String(r) : r;
            default:
                return r
        }
    }
    $gS(r)
    {
        if ("string" != typeof r) return r;
        try
        {
            return JSON.parse(r)
        }
        catch
        {
            return r
        }
    }
}
exports.AiToolRegistry = AiToolRegistry;
//# sourceMappingURL=AiToolRegistry.js.map
