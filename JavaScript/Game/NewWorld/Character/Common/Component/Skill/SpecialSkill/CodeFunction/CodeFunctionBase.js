"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeFunctionBase = exports.createCodeFunctionFailureResult = exports.createCodeFunctionSuccessResult = void 0;
const UE = require("ue");

function createCodeFunctionSuccessResult()
{
    var e = new UE.KuroCodeFunctionResult;
    return e.Success = !0, e
}

function createCodeFunctionFailureResult(e)
{
    var t = new UE.KuroCodeFunctionResult;
    return t.Success = !1;
    t.ErrorMessage = e, t
}
exports.createCodeFunctionSuccessResult = createCodeFunctionSuccessResult;
exports.createCodeFunctionFailureResult = createCodeFunctionFailureResult;
const defaultSuccessResult = createCodeFunctionSuccessResult();
defaultFailureResult = createCodeFunctionFailureResult("");
class CodeFunctionBase
{
    constructor(e)
    {
        this.SpecialSkill = e;
        this.xHy = void 0
    }
    GetCachedResult()
    {
        return this.xHy || (this.xHy = new UE.KuroCodeFunctionResult; this.xHy.Success = !0);
        this.xHy
    }
    CreateSuccessResult()
    {
        return createCodeFunctionSuccessResult()
    }
    CreateFailureResult(e)
    {
        return createCodeFunctionFailureResult(e)
    }
    DefaultSuccessResult()
    {
        return defaultSuccessResult
    }
    DefaultFailureResult(e)
    {
        return defaultFailureResult.ErrorMessage = e, defaultFailureResult
    }
}
exports.CodeFunctionBase = CodeFunctionBase;
//# sourceMappingURL=CodeFunctionBase.js.map
