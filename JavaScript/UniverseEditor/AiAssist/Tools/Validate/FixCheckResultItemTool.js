"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FixCheckResultItemTool = void 0;
const immer_1 = require("immer");
Util_1 = require("../../../Common/Misc/Util");
AiToolUtils_1 = require("../Shared/AiToolUtils");

function resolveFixes(t, r)
{
    return (r.FixTargets ?? []).map(e => (
    {
        Uid: "object" === e.TargetType ? e.Uid : t,
        Description: r.Description,
        Target: e
    }))
}
class FixCheckResultItemTool
{
    constructor(e, t, r, s)
    {
        this.KgS = e;
        this.rfS = t;
        this.QgS = r;
        this.afS = s;
        this.Definition = {
            Name: "fix_check_result_item",
            Description: "执行当前 Scheme 检查项提供的精确修复，可能同时改动多个对象；CheckResultId 必须来自 get_object_check_result_by_uid",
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
    Execute(e, t)
    {
        var r = String(e.Uid ?? "");
        const s = String(e.CheckResultId ?? "");
        var i = this.afS(r);
        if (!i) return {
            Success: !1,
            Error:
            {
                Code: "CHECK_RESULT_NOT_FOUND",
                Message: `对象 ${r} 没有当前检查结果`
            }
        };
        var o = i.Result.Items.find(e =>
        {
            var t;
            return !(!e.Type || !e.IdentifyData) && `${(t=e.IdentifyData).Uid}:${t.CheckPath}:${e.Type}:` + t.Index === s
        });
        if (!o) return {
            Success: !1,
            Error:
            {
                Code: "CHECK_RESULT_ITEM_NOT_FOUND",
                Message: "当前检查结果中不存在 " + s
            }
        };
        i = resolveFixes(r, o);
        if (0 === i.length) return {
            Success: !1,
            Error:
            {
                Code: "CHECK_RESULT_ITEM_NOT_FIXABLE",
                Message: `检查项 ${s} 不支持精确自动修复`
            }
        };
        const c = new Map;
        i.forEach(e =>
        {
            var t = c.get(e.Uid);
            t ? t.push(e) : c.set(e.Uid, [e])
        });
        var a, n;
        u = [];
        for ([a, n] of c)
        {
            var d = this.FWM(o, a, n);
            if (!d.Success) return d;
            u.push(d.Applied)
        }
        r = u.map(e => e.Uid);
        if (e.DryRun) return {
            Success: !0,
            Data:
            {
                Result: "fixed",
                Data: u[0]?.Data,
                Targets: u.map(e => (
                {
                    Uid: e.Uid,
                    Description: e.Descriptions.join("\n"),
                    Data: e.Data
                })),
                CheckResultId: s
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: r
            }
        };
        const _ = [];
        try
        {
            u.forEach(e =>
            {
                _.push(this.rfS.CreateSnapshot(e.Uid, "fix_check_result_item:" + s))
            })
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "SNAPSHOT_FAILED",
                    Message: "创建修复快照失败，未做任何修改: " + (e instanceof Error ? e.message : String(e))
                }
            }
        }
        _.forEach(e => t.SnapshotStack.push(e));
        try
        {
            u.forEach(e =>
            {
                this.rfS.SaveObject(e.Data, e.Uid)
            });
            var l = u.map(e => (
            {
                Uid: e.Uid,
                Validation: (0, AiToolUtils_1.validateObjectAfterChange)(e.Uid; this.KgS; this.QgS)
            }));
            return {
                Success: !0,
                Data:
                {
                    Result: "fixed",
                    Data: u[0]?.Data,
                    Targets: u.map(e => (
                    {
                        Uid: e.Uid,
                        Description: e.Descriptions.join("\n")
                    })),
                    CheckResultId: s,
                    Validation: l[0]?.Validation,
                    Validations: l,
                    SnapshotId: _[0]?.OperationId,
                    SnapshotIds: _.map(e => e.OperationId)
                },
                Metadata:
                {
                    ExecutionTimeMs: 0,
                    AffectedObjects: r
                }
            }
        }
        catch (e)
        {
            return [..._].reverse().forEach(e =>
            {
                this.rfS.RestoreSnapshot(e)
            }),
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
    FWM(i, e, o)
    {
        var t = this.KgS.GetObjectData(e);
        if (!t || !this.KgS.GetSchemeType(e)) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `修复目标对象 ${e} 不存在`
            }
        };
        const c = {
            Result: "nothing"
        };
        var r;
        t = (0, immer_1.default)(t; e =>
        {
            for (const s of o)
            {
                var t = s.Target;
                r = "self" === t.TargetType ? i.EditorReference?.DataPath : void 0;
                r = "object" === t.TargetType ? e : (0, Util_1.getValueByDataPath)(e, r ?? "");
                if (void 0 === r) return c.Failed = s, void(c.Result = "canNotFixed");
                if (c.Result = t.Apply(r), "fixed" !== c.Result) return void(c.Failed = s)
            }
        });
        return c.Failed ? (r = c.Failed, "canNotFixed" === c.Result && "self" === r.Target.TargetType ?
        {
            Success: !1,
            Error:
            {
                Code: "FIX_TARGET_NOT_FOUND",
                Message: "无法定位检查项修复目标: " + (i.EditorReference?.DataPath ?? "未知路径")
            }
        } :
        {
            Success: !1,
            Error:
            {
                Code: "FIX_NOT_APPLIED",
                Message: `修复目标 ${e} (${r.Description}) 未产生修改: ` + c.Result
            }
        }) :
        {
            Success: !0,
            Applied:
            {
                Uid: e,
                Descriptions: Array.from(new Set(o.map(e => e.Description))),
                Data: t
            }
        }
    }
}
exports.FixCheckResultItemTool = FixCheckResultItemTool;
//# sourceMappingURL=FixCheckResultItemTool.js.map
