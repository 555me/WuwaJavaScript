"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FixCheckResultItemTool = void 0;
const immer_1 = require("immer");
Util_1 = require("../../../Common/Misc/Util");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class FixCheckResultItemTool
{
    constructor(e, t, s, r)
    {
        this.znS = e;
        this.asS = t;
        this.JnS = s;
        this.usS = r;
        this.Definition = {
            Name: "fix_check_result_item",
            Description: "执行当前 Scheme 检查项提供的精确 OnFix；CheckResultId 必须来自 get_object_check_result_by_uid",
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
                    },
                    CheckResultId:
                    {
                        Type: "string",
                        Description: "检查结果返回的 CheckResultId"
                    },
                    DryRun:
                    {
                        Type: "boolean",
                        Description: "仅计算修复结果，不写回对象"
                    }
                },
                Required: ["Uid", "CheckResultId"]
            },
            Returns:
            {
                Type: "object",
                Description: "精确修复结果、修复后对象、复查结果和快照 ID"
            }
        }
    }
    Execute(t, e)
    {
        var s = String(t.Uid ?? "");
        const r = String(t.CheckResultId ?? "");
        var i = this.usS(s);
        if (!i) return {
            Success: !1,
            Error:
            {
                Code: "CHECK_RESULT_NOT_FOUND",
                Message: `对象 ${s} 没有当前检查结果`
            }
        };
        const c = i.Result.Items.find(e =>
        {
            var t;
            return !(!e.Type || !e.IdentifyData) && `${(t=e.IdentifyData).Uid}:${t.CheckPath}:${e.Type}:` + t.Index === r
        });
        if (!c) return {
            Success: !1,
            Error:
            {
                Code: "CHECK_RESULT_ITEM_NOT_FOUND",
                Message: "当前检查结果中不存在 " + r
            }
        };
        if (!c.OnFix) return {
            Success: !1,
            Error:
            {
                Code: "CHECK_RESULT_ITEM_NOT_FIXABLE",
                Message: `检查项 ${r} 不支持精确自动修复`
            }
        };
        const o = c.EditorReference?.DataPath;
        i = this.znS.GetObjectData(s);
        if (!i || !this.znS.GetSchemeType(s)) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `对象 ${s} 不存在`
            }
        };
        if (!o || void 0 === (0, Util_1.getValueByDataPath)(i, o)) return {
            Success: !1,
            Error:
            {
                Code: "FIX_TARGET_NOT_FOUND",
                Message: "无法定位检查项修复目标: " + (o ?? "未知路径")
            }
        };
        const u = {
            Result: "nothing"
        };
        i = (0, immer_1.default)(i; e =>
        {
            e = (0, Util_1.getValueByDataPath)(e, o);
            u.Result = c.OnFix(e)
        });
        if ("fixed" !== u.Result) return {
            Success: !1,
            Error:
            {
                Code: "FIX_NOT_APPLIED",
                Message: "检查项自动修复未产生修改: " + u.Result
            }
        };
        if (t.DryRun) return {
            Success: !0,
            Data:
            {
                Result: u.Result,
                Data: i,
                CheckResultId: r
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [s]
            }
        };
        t = this.asS.CreateSnapshot(s, "fix_check_result_item:" + r);
        e.SnapshotStack.push(t);
        try
        {
            this.asS.SaveObject(i, s);
            var a = (0, AiToolUtils_1.validateObjectAfterChange)(s; this.znS; this.JnS);
            return {
                Success: !0,
                Data:
                {
                    Result: u.Result,
                    Data: i,
                    CheckResultId: r,
                    Validation: a,
                    SnapshotId: t.OperationId
                },
                Metadata:
                {
                    ExecutionTimeMs: 0,
                    AffectedObjects: [s]
                }
            }
        }
        catch (e)
        {
            return this.asS.RestoreSnapshot(t),
            {
                Success: !1,
                Error:
                {
                    Code: "MUTATION_FAILED",
                    Message: "检查项自动修复失败，已回滚: " + (e instanceof Error ? e.message : String(e))
                }
            }
        }
    }
}
exports.FixCheckResultItemTool = FixCheckResultItemTool;
//# sourceMappingURL=FixCheckResultItemTool.js.map
