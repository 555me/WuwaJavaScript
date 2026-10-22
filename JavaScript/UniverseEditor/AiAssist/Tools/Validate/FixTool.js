"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FixTool = void 0;
const AiToolUtils_1 = require("../Shared/AiToolUtils");
class FixTool
{
    constructor(e, t, i)
    {
        this.KgS = e;
        this.rfS = t;
        this.QgS = i;
        this.Definition = {
            Name: "fix",
            Description: "执行对象 Scheme 自动修复",
            Category: "validate",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "对象 UID"
                    }
                },
                Required: ["Uid"]
            },
            Returns:
            {
                Type: "object",
                Description: "修复结果 { Result, Data, Validation }"
            }
        }
    }
    Execute(e)
    {
        var t = String(e.Uid ?? "");
        i = this.KgS.GetObjectData(t);
        s = this.KgS.GetSchemeType(t);
        if (!i || !s) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `对象 ${t} 不存在`
            }
        };
        s = (0, AiToolUtils_1.fixObjectByUid)(t, s, i; this.QgS);
        if (e.DryRun) return {
            Success: !0,
            Data: s,
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [t]
            }
        };
        this.rfS.SaveObject(s.Data, t);
        i = (0, AiToolUtils_1.validateObjectAfterChange)(t; this.KgS; this.QgS);
        return {
            Success: !0,
            Data:
            {
                ...s,
                Validation: i
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [t]
            }
        }
    }
}
exports.FixTool = FixTool;
//# sourceMappingURL=FixTool.js.map
