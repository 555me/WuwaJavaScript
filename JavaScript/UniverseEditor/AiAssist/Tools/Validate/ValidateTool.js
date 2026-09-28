"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ValidateTool = void 0;
const AiToolUtils_1 = require("../Shared/AiToolUtils");
class ValidateTool
{
    constructor(e, t)
    {
        this.znS = e;
        this.JnS = t;
        this.Definition = {
            Name: "validate",
            Description: "执行对象 Scheme 校验",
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
                Description: "校验结果"
            }
        }
    }
    Execute(e)
    {
        var e = String(e.Uid ?? "");
        t = this.znS.GetObjectData(e);
        s = this.znS.GetSchemeType(e);
        return t && s ?
        {
            Success: !0,
            Data: (0, AiToolUtils_1.checkObjectByUid)(e, s, t; this.JnS)
        } :
        {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `对象 ${e} 不存在`
            }
        }
    }
}
exports.ValidateTool = ValidateTool;
//# sourceMappingURL=ValidateTool.js.map
