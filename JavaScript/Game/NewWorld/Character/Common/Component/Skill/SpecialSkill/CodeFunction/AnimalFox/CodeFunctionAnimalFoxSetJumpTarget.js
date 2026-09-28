"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeFunctionAnimalFoxSetJumpTarget = void 0;
const Log_1 = require("../../../../../../../../../Core/Common/Log");
CodeFunctionBase_1 = require("../CodeFunctionBase");
JUMP_TARGET = "JumpTarget";
class CodeFunctionAnimalFoxSetJumpTarget extends CodeFunctionBase_1.CodeFunctionBase
{
    Execute(e)
    {
        e = e.VectorValues.Get(JUMP_TARGET);
        return void 0 === e ? this.DefaultFailureResult("缺少JumpTarget参数") : (this.SpecialSkill.SetJumpTarget(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxSetJumpTarget]", ["x", Math.round(e.X)], ["y", Math.round(e.Y)], ["z", Math.round(e.Z)]); this.DefaultSuccessResult())
    }
}(exports.CodeFunctionAnimalFoxSetJumpTarget = CodeFunctionAnimalFoxSetJumpTarget).FunctionName = "AnimalFox.SetJumpTarget";
//# sourceMappingURL=CodeFunctionAnimalFoxSetJumpTarget.js.map
