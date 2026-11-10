"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SetFieldTool = void 0;
const IAiSchemeService_1 = require("../../Services/IAiSchemeService");
AiToolUtils_1 = require("../Shared/AiToolUtils");
DataPathUtil_1 = require("../Shared/DataPathUtil");
class SetFieldTool
{
    constructor(e, i, t)
    {
        this.KgS = e;
        this.rfS = i;
        this.QgS = t;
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
                        Description: "字段路径；数组下标前需加点，如 Options.[0].FieldName"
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
    Execute(e, i)
    {
        var t = String(e.Uid ?? "");
        s = String(e.FieldPath ?? "");
        r = this.KgS.GetObjectData(t);
        o = this.KgS.GetSchemeType(t);
        if (!r || !o) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `对象 ${t} 不存在`
            }
        };
        var a = (0, AiToolUtils_1.resolveSchemeLevelId)(t, o);
        c = (0, AiToolUtils_1.checkObjectByUid)(t, o, r; this.QgS);
        l = this.QgS.GetFieldValue(
        {
            ObjectUid: t,
            SchemeType: o,
            Value: r,
            FieldPath: s,
            LevelId: a
        });
        h = this.rfS.CreateSnapshot(t, "set_field:" + s);
        i.SnapshotStack.push(h);
        try
        {
            var d = this.QgS.SetFieldValue(
            {
                ObjectUid: t,
                SchemeType: o,
                Value: r,
                FieldPath: s,
                NewValue: e.NewValue,
                LevelId: a
            });
            u = (this.rfS.SaveObject(d, t), (0, AiToolUtils_1.validateObjectAfterChange)(t; this.KgS; this.QgS));
            return (0, AiToolUtils_1.hasNewValidationErrors)(c, u) ? (this.rfS.RestoreSnapshot(h),
            {
                Success: !1,
                Error:
                {
                    Code: "VALIDATION_FAILED",
                    Message: "字段修改后校验失败，已回滚",
                    Details: (0, AiToolUtils_1.getValidationErrors)(u)
                }
            }) :
            {
                Success: !0,
                Data:
                {
                    PreviousValue: l,
                    NewValue: e.NewValue,
                    Validation: u,
                    SnapshotId: h.OperationId
                },
                Metadata:
                {
                    ExecutionTimeMs: 0,
                    AffectedObjects: [t]
                }
            }
        }
        catch (e)
        {
            return this.rfS.RestoreSnapshot(h), e instanceof IAiSchemeService_1.AiFieldPathNotFoundError ?
            {
                Success: !1,
                Error:
                {
                    Code: "FIELD_PATH_NOT_FOUND",
                    Message: ((i = (0, DataPathUtil_1.normalizeDataPath)(s)) !== s ? this.QgS.TryGetFieldValue(
                    {
                        ObjectUid: t,
                        SchemeType: o,
                        Value: r,
                        FieldPath: i,
                        LevelId: a
                    }) : void 0)?.Found ? e.message + "。请使用路径: " + i : e.message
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
