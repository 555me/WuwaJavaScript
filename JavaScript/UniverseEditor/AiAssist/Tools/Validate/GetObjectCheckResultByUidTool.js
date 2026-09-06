"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GetObjectCheckResultByUidTool = void 0;
const CheckResultIdentity_1 = require("../../../EditorCommon/DataChecker/CheckResult/CheckResultIdentity");
DataCheckManager_1 = require("../../../EditorCommon/DataChecker/DataCheckManager");
Type_1 = require("../../../EditorCommon/Type");
DataPathUtil_1 = require("../Shared/DataPathUtil");

function toCheckItem(e)
{
    return {
        Level: e.Level,
        Type: e.Type?.toString(),
        Description: e.Description,
        FieldPath: (0, DataPathUtil_1.getCheckItemFieldPath)(e.EditorReference?.DataPath, e.ExtendedDataPath),
        FilePath: e.FilePath,
        CanAutoFix: Boolean(e.OnFix),
        CheckResultId: e.Type && e.IdentifyData ? (0, CheckResultIdentity_1.getWarningIdentity)(e.Type, e.IdentifyData) : void 0
    }
}

function toObjectCheckResult(e)
{
    var t = e.Result.Items.filter(e => "Error" === e.Level);
    return {
        ...e,
        Result:
        {
            ...e.Result,
            Result: 0 < t.length ? Type_1.ECheckResult.HasError : Type_1.ECheckResult.Pass,
            Items: t.map(toCheckItem)
        }
    }
}
class GetObjectCheckResultByUidTool
{
    constructor()
    {
        this.Definition = {
            Name: "get_object_check_result_by_uid",
            Description: "读取指定对象当前的 Error 级别 Scheme 检查结果",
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
                    IncludeStale:
                    {
                        Type: "boolean",
                        Description: "是否包含已过期结果，默认否"
                    }
                },
                Required: ["Uid"]
            },
            Returns:
            {
                Type: "object",
                Description: "对象检查结果"
            }
        }
    }
    Execute(e)
    {
        var t = String(e.Uid ?? "");
        e = DataCheckManager_1.DataCheckManager.Instance.GetObjectCheckResultByUid(t, Boolean(e.IncludeStale));
        return e ?
        {
            Success: !0,
            Data: toObjectCheckResult(e)
        } :
        {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `对象 ${t} 没有当前检查结果`
            }
        }
    }
}
exports.GetObjectCheckResultByUidTool = GetObjectCheckResultByUidTool;
//# sourceMappingURL=GetObjectCheckResultByUidTool.js.map
