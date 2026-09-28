"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeFunctionAnimalFoxTrySwitchWalkRun = void 0;
const CodeFunctionBase_1 = require("../CodeFunctionBase");
class CodeFunctionAnimalFoxTrySwitchWalkRun extends CodeFunctionBase_1.CodeFunctionBase
{
    Execute(e)
    {
        var t = this.SpecialSkill.GetOwnerEntity().GetComponent(193);
        return t ? (t.WalkPress(); this.DefaultSuccessResult()) : this.DefaultFailureResult("CharacterUnifiedStateComponent not found")
    }
}(exports.CodeFunctionAnimalFoxTrySwitchWalkRun = CodeFunctionAnimalFoxTrySwitchWalkRun).FunctionName = "AnimalFox.TrySwitchWalkRun";
//# sourceMappingURL=CodeFunctionAnimalFoxTrySwitchWalkRun.js.map
