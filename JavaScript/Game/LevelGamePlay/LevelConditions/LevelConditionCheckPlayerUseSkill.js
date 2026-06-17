"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionCheckPlayerUseSkill = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckPlayerUseSkill extends LevelGeneralBase_1.LevelConditionBase
{

    CheckNew(e, r)
    {

        if (!e) return !1;
        var l = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        if (!l) return !1;
        l = l.GetComponent(44);
        if (!l || !l.CurrentSkill) return !1;
        const a = l.CurrentSkill.SkillId;
        return 0 === e.CheckType ? e.CheckSkills.every(e => a === e.SkillId) : 1 === e.CheckType ? e.CheckSkills.some(e => a === e.SkillId) : !e.CheckSkills.some(e => a === e.SkillId)
    }
}
exports.LevelConditionCheckPlayerUseSkill = LevelConditionCheckPlayerUseSkill;
//# sourceMappingURL=LevelConditionCheckPlayerUseSkill.js.map
