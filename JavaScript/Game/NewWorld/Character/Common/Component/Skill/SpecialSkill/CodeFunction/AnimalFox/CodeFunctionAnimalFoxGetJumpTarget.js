"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeFunctionAnimalFoxGetJumpTarget = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../../../Core/Common/Log");
CodeFunctionBase_1 = require("../CodeFunctionBase");
JUMP_TARGET = "JumpTarget";
class CodeFunctionAnimalFoxGetJumpTarget extends CodeFunctionBase_1.CodeFunctionBase
{
    constructor()
    {
        super(...arguments);
        this.$rS = new UE.Vector(0, 0, 0)
    }
    Execute(e)
    {
        var t;
        return this.SpecialSkill.TryGetJumpTarget(this.$rS) ? ((t = this.GetCachedResult()).Values.VectorValues.Add(JUMP_TARGET; this.$rS), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxGetJumpTarget]", ["x", Math.round(this.$rS.X)], ["y", Math.round(this.$rS.Y)], ["z", Math.round(this.$rS.Z)]), t) : this.DefaultFailureResult("无合法JumpTarget")
    }
}(exports.CodeFunctionAnimalFoxGetJumpTarget = CodeFunctionAnimalFoxGetJumpTarget).FunctionName = "AnimalFox.GetJumpTarget";
//# sourceMappingURL=CodeFunctionAnimalFoxGetJumpTarget.js.map
