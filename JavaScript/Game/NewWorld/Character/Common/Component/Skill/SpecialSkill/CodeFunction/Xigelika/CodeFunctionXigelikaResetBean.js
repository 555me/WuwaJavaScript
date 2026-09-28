"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeFunctionXigelikaResetBean = void 0;
const CodeFunctionBase_1 = require("../CodeFunctionBase");
class CodeFunctionXigelikaResetBean extends CodeFunctionBase_1.CodeFunctionBase
{
    Execute(e)
    {
        return this.SpecialSkill.ResetBean();
        this.CreateSuccessResult()
    }
}(exports.CodeFunctionXigelikaResetBean = CodeFunctionXigelikaResetBean).FunctionName = "Xigelika.ResetBean";
//# sourceMappingURL=CodeFunctionXigelikaResetBean.js.map
