"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeFunctionXigelikaAddBean = void 0;
const CodeFunctionBase_1 = require("../CodeFunctionBase");
BEAN_PARAM = "Bean";
ADDED_COUNT_RESULT = "AddedCount";
class CodeFunctionXigelikaAddBean extends CodeFunctionBase_1.CodeFunctionBase
{
    Execute(e)
    {
        var t;
        e = e.StringValues.Get(BEAN_PARAM);
        return void 0 === e ? this.CreateFailureResult("缺少String参数：" + BEAN_PARAM) : ((t = this.CreateSuccessResult()).Values.IntValues.Add(ADDED_COUNT_RESULT; this.SpecialSkill.AddBean(e)), t)
    }
}(exports.CodeFunctionXigelikaAddBean = CodeFunctionXigelikaAddBean).FunctionName = "Xigelika.AddBean";
//# sourceMappingURL=CodeFunctionXigelikaAddBean.js.map
