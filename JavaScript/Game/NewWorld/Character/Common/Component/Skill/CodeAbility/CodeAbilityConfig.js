"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GetCodeAbilityConstructor = void 0;
const CodeAbilityRecordPlayerPos_1 = require("./RecordPlayerPos/CodeAbilityRecordPlayerPos");
CodeAbilityTargetSelection_1 = require("./TargetSelection/CodeAbilityTargetSelection");
codeAbilityConstructors = new Map([["TargetSelection", CodeAbilityTargetSelection_1.CodeAbilityTargetSelection], ["RecordPlayerPos", CodeAbilityRecordPlayerPos_1.CodeAbilityRecordPlayerPos]]);

function GetCodeAbilityConstructor(e)
{
    return codeAbilityConstructors.get(e)
}
exports.GetCodeAbilityConstructor = GetCodeAbilityConstructor;
//# sourceMappingURL=CodeAbilityConfig.js.map
