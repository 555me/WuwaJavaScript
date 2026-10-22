"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SetFieldTool = void 0;
const IAiSchemeService_1 = require("../../Services/IAiSchemeService");
AiToolUtils_1 = require("../Shared/AiToolUtils");

function getValidationErrors(e)
{
    e = e.Items.filter(e => "error" === e.Level);
    return {
        Result: "error",
        ErrorCount: e.length,
        WarningCount: 0,
        Items: e
    }
}
class SetFieldTool
{
    constructor(e, t, i)
    {
        this.KgS = e;
        this.rfS = t;
        this.QgS = i;
        this.Definition = {
            Name: "set_field",
            Description: "设置对象字段值",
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
                        Description: "字段路径"
                    },
                    NewValue:
                    {
                        Type: "any",
                        Description: "新值，原样接收任意 JSON 值"
                    }
                },
                Required: ["Uid", "FieldPath", "NewValue"]
            },
            Returns:
            {
                Type: "object",
                Description: "修改结果"
            }
        }
    }
    Execute(e, t)
    {
        var i = String(e.Uid ?? "");
        r = String(e.FieldPath ?? "");
        s = this.KgS.GetObjectData(i);
        o = this.KgS.GetSchemeType(i);
        if (!s || !o) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `对象 ${i} 不存在`
            }
        };
        var c = (0, AiToolUtils_1.resolveSchemeLevelId)(i, o);
        a = (0, AiToolUtils_1.checkObjectByUid)(i, o, s; this.QgS);
        l = this.QgS.GetFieldValue(
        {
            ObjectUid: i,
            SchemeType: o,
            Value: s,
            FieldPath: r,
            LevelId: c
        });
        n = this.rfS.CreateSnapshot(i, "set_field:" + r);
        t.SnapshotStack.push(n);
        try
        {
            var u = this.QgS.SetFieldValue(
            {
                ObjectUid: i,
                SchemeType: o,
                Value: s,
                FieldPath: r,
                NewValue: e.NewValue,
                LevelId: c
            });
            d = (this.rfS.SaveObject(u, i), (0, AiToolUtils_1.validateObjectAfterChange)(i; this.KgS; this.QgS));
            return (0, AiToolUtils_1.hasNewValidationErrors)(a, d) ? (this.rfS.RestoreSnapshot(n),
            {
                Success: !1,
                Error:
                {
                    Code: "VALIDATION_FAILED",
                    Message: "字段修改后校验失败，已回滚",
                    Details: getValidationErrors(d)
                }
            }) :
            {
                Success: !0,
                Data:
                {
                    PreviousValue: l,
                    NewValue: e.NewValue,
                    Validation: d,
                    SnapshotId: n.OperationId
                },
                Metadata:
                {
                    ExecutionTimeMs: 0,
                    AffectedObjects: [i]
                }
            }
        }
        catch (e)
        {
            return this.rfS.RestoreSnapshot(n), e instanceof IAiSchemeService_1.AiFieldPathNotFoundError ?
            {
                Success: !1,
                Error:
                {
                    Code: "FIELD_PATH_NOT_FOUND",
                    Message: e.message
                }
            } : e instanceof IAiSchemeService_1.AiFieldValueTypeError ?
            {
                Success: !1,
                Error:
                {
                    Code: "INVALID_FIELD_VALUE",
                    Message: e.message
                }
            } :
            {
                Success: !1,
                Error:
                {
                    Code: "MUTATION_FAILED",
                    Message: "字段修改失败，已回滚: " + (e instanceof Error ? e.message : String(e))
                }
            }
        }
    }
}
exports.SetFieldTool = SetFieldTool;
//# sourceMappingURL=SetFieldTool.js.map
