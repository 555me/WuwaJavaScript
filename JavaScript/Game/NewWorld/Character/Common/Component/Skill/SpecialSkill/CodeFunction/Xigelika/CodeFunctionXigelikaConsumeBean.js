"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeFunctionXigelikaConsumeBean = void 0;
const CodeFunctionBase_1 = require("../CodeFunctionBase");
class CodeFunctionXigelikaConsumeBean extends CodeFunctionBase_1.CodeFunctionBase
{
    Execute(e)
    {
        return this.SpecialSkill.ConsumeBean();
        this.CreateSuccessResult()
    }
}(exports.CodeFunctionXigelikaConsumeBean = CodeFunctionXigelikaConsumeBean).FunctionName = "Xigelika.ConsumeBean";
//# sourceMappingURL=CodeFunctionXigelikaConsumeBean.js.map
