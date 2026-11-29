"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RemoveFieldTool = void 0;
const IAiSchemeService_1 = require("../../Services/IAiSchemeService");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class RemoveFieldTool
{
    constructor(e, i, t)
    {
        this.UvS = e;
        this.HvS = i;
        this.xvS = t;
        this.Definition = {
            Name: "remove_field",
            Description: "删除对象字段，使该字段不再存在；实体字段可借此恢复模板的缺失字段状态",
            Category: "mutate",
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
                    FieldPath:
                    {
                        Type: "string",
                        Description: "要删除的字段路径；不支持直接删除数组元素"
                    }
                },
                Required: ["Uid", "FieldPath"]
            },
            Returns:
            {
                Type: "object",
                Description: "删除结果"
            }
        }
    }
    Execute(e, i)
    {
        var t = String(e.Uid ?? "");
        e = String(e.FieldPath ?? "");
        s = this.UvS.GetObjectData(t);
        r = this.UvS.GetSchemeType(t);
        if (!s || !r) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `对象 ${t} 不存在`
            }
        };
        var o = (0, AiToolUtils_1.resolveSchemeLevelId)(t, r);
        c = (0, AiToolUtils_1.checkObjectByUid)(t, r, s; this.xvS);
        a = this.xvS.TryGetFieldValue(
        {
            ObjectUid: t,
            SchemeType: r,
            Value: s,
            FieldPath: e,
            LevelId: o
        });
        if (!a.Found) return {
            Success: !1,
            Error:
            {
                Code: "FIELD_PATH_NOT_FOUND",
                Message: "字段路径不存在: " + e
            }
        };
        var l = this.HvS.CreateSnapshot(t, "remove_field:" + e);
        i.SnapshotStack.push(l);
        try
        {
            var h, d;
            u = this.xvS.RemoveFieldValue(
            {
                ObjectUid: t,
                SchemeType: r,
                Value: s,
                FieldPath: e,
                LevelId: o
            });
            T = (this.HvS.SaveObject(u, t); this.UvS.GetObjectData(t));
            if (T) return (h = this.xvS.TryGetFieldValue(
            {
                ObjectUid: t,
                SchemeType: r,
                Value: T,
                FieldPath: e,
                LevelId: o
            })).Found ? (this.HvS.RestoreSnapshot(l),
            {
                Success: !1,
                Error:
                {
                    Code: "WRITE_NOT_APPLIED",
                    Message: "字段保存后仍然存在，已回滚",
                    Details:
                    {
                        ActualValue: h.Value
                    }
                }
            }) : (d = (0, AiToolUtils_1.validateObjectAfterChange)(t; this.UvS; this.xvS), (0, AiToolUtils_1.hasNewValidationErrors)(c, d) ? (this.HvS.RestoreSnapshot(l),
            {
                Success: !1,
                Error:
                {
                    Code: "VALIDATION_FAILED",
                    Message: "字段删除后出现新增校验错误，已回滚",
                    Details: d
                }
            }) :
            {
                Success: !0,
                Data:
                {
                    PreviousValue: a.Value,
                    Validation: d,
                    SnapshotId: l.OperationId
                },
                Metadata:
                {
                    ExecutionTimeMs: 0,
                    AffectedObjects: [t]
                }
            });
            throw new Error("保存后无法读取对象 " + t)
        }
        catch (e)
        {
            return this.HvS.RestoreSnapshot(l), e instanceof IAiSchemeService_1.AiFieldPathNotFoundError ?
            {
                Success: !1,
                Error:
                {
                    Code: "FIELD_PATH_NOT_FOUND",
                    Message: e.message
                }
            } :
            {
                Success: !1,
                Error:
                {
                    Code: "MUTATION_FAILED",
                    Message: "字段删除失败，已回滚: " + (e instanceof Error ? e.message : String(e))
                }
            }
        }
    }
}
exports.RemoveFieldTool = RemoveFieldTool;
//# sourceMappingURL=RemoveFieldTool.js.map
