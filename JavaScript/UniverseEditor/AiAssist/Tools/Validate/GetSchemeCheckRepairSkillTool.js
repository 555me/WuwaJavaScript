"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GetSchemeCheckRepairSkillTool = void 0;
const ErrorType_1 = require("../../../EditorCommon/DataChecker/ErrorType");
class GetSchemeCheckRepairSkillTool
{
    constructor()
    {
        this.Definition = {
            Name: "get_scheme_check_repair_skill",
            Description: "按 Scheme Check 问题类型查询专用修复 Skill",
            Category: "validate",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    CheckResultType:
                    {
                        Type: "string",
                        Description: "Scheme Check 问题类型"
                    }
                },
                Required: ["CheckResultType"]
            },
            Returns:
            {
                Type: "object",
                Description: "问题类型及其专用修复 Skill；未配置时 Skill 为空"
            }
        }
    }
    Execute(e)
    {
        var r;
        e = String(e.CheckResultType ?? "");
        return Object.values(ErrorType_1.ECheckResultType).includes(e) ?
        {
            Success: !0,
            Data:
            {
                CheckResultType: e,
                CnName: (r = ErrorType_1.checkResultTypeItem[e]).CnName,
                Skill: r.Skill
            }
        } :
        {
            Success: !1,
            Error:
            {
                Code: "CHECK_RESULT_TYPE_NOT_FOUND",
                Message: "未知的 Scheme Check 类型: " + e
            }
        }
    }
}
exports.GetSchemeCheckRepairSkillTool = GetSchemeCheckRepairSkillTool;
//# sourceMappingURL=GetSchemeCheckRepairSkillTool.js.map
