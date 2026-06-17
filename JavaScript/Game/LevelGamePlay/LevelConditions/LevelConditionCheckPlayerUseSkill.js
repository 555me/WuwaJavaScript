"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckPlayerUseSkill = void 0;
const ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckPlayerUseSkill extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, r, a) {
        if (!e) return !1;
        let l = void 0;
        if (!(l = (l = 1 === a?.Type && a.EntityId ? ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(a
                        .EntityId, {
                            ParamType: 1
                        })
                    ?.EntityHandle?.Entity : l) || ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity
                ?.Entity)) return !1;
        a = l.GetComponent(44);
        if (!a || !a.CurrentSkill) return !1;
        const n = a.CurrentSkill.SkillId;
        return 0 === e.CheckType ? e.CheckSkills.every(e => n === e.SkillId) : 1 === e.CheckType ? e.CheckSkills
            .some(e => n === e.SkillId) : !e.CheckSkills.some(e => n === e.SkillId)
    }
}
exports.LevelConditionCheckPlayerUseSkill = LevelConditionCheckPlayerUseSkill;
//# sourceMappingURL=LevelConditionCheckPlayerUseSkill.js.map
