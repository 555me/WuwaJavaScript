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

function toCheckItem(t)
{
    var e = t.FixTargets?.map(e => (
    {
        Uid: "object" === e.TargetType ? e.Uid : t.IdentifyData?.Uid
    }));
    return {
        Level: t.Level,
        Type: t.Type?.toString(),
        Description: t.Description,
        FieldPath: (0, DataPathUtil_1.getCheckItemFieldPath)(t.EditorReference?.DataPath, t.ExtendedDataPath),
        FilePath: t.FilePath,
        CanAutoFix: !!e?.length,
        FixTargets: e,
        CheckResultId: t.Type && t.IdentifyData ? (0, CheckResultIdentity_1.getWarningIdentity)(t.Type, t.IdentifyData) : void 0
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
