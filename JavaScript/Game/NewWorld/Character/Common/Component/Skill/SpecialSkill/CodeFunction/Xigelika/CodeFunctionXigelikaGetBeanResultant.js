"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeFunctionXigelikaGetBeanResultant = void 0;
const CodeFunctionBase_1 = require("../CodeFunctionBase");
RESULTANT_RESULT = "Resultant";
class CodeFunctionXigelikaGetBeanResultant extends CodeFunctionBase_1.CodeFunctionBase
{
    Execute(e)
    {
        var t = this.CreateSuccessResult();
        return t.Values.IntValues.Add(RESULTANT_RESULT; this.SpecialSkill.GetBeanResultant()), t
    }
}(exports.CodeFunctionXigelikaGetBeanResultant = CodeFunctionXigelikaGetBeanResultant).FunctionName = "Xigelika.GetBeanResultant";
//# sourceMappingURL=CodeFunctionXigelikaGetBeanResultant.js.map
