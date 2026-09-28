"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GetAllObjectCheckResultsTool = void 0;
const DataCheckManager_1 = require("../../../EditorCommon/DataChecker/DataCheckManager");
Type_1 = require("../../../EditorCommon/Type");
DataPathUtil_1 = require("../Shared/DataPathUtil");

function toCheckItem(e)
{
    return {
        Level: e.Level,
        Type: e.Type?.toString(),
        Description: e.Description,
        FieldPath: (0, DataPathUtil_1.getCheckItemFieldPath)(e.EditorReference?.DataPath, e.ExtendedDataPath),
        FilePath: e.FilePath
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
class GetAllObjectCheckResultsTool
{
    constructor()
    {
        this.Definition = {
            Name: "get_all_object_check_results",
            Description: "读取所有对象当前的 Error 级别 Scheme 检查结果",
            Category: "validate",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    IncludeStale:
                    {
                        Type: "boolean",
                        Description: "是否包含已过期结果，默认否"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "对象检查结果 { Results, TotalCount }"
            }
        }
    }
    Execute(e)
    {
        e = Boolean(e.IncludeStale);
        e = DataCheckManager_1.DataCheckManager.Instance.GetAllObjectCheckResults(e).filter(e => e.Result.Items.some(e => "Error" === e.Level)).map(toObjectCheckResult);
        return {
            Success: !0,
            Data:
            {
                Results: e,
                TotalCount: e.length
            }
        }
    }
}
exports.GetAllObjectCheckResultsTool = GetAllObjectCheckResultsTool;
//# sourceMappingURL=GetAllObjectCheckResultsTool.js.map
