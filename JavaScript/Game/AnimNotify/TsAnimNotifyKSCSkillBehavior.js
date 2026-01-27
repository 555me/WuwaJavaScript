"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    KscSkillData_1 = require("../KuroSimpleCombat/KSCDataClass/KscSkillData"),
    TDPlayerController_1 = require("../KuroSimpleCombat/TD/TDPlayer/TDPlayerController");
class TsAnimNotifyKSCSkillBehavior extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.Action = void 0
    }
    Constructor() {}
    K2_Notify(r, e) {
        if (!this.Action) return !1;
        if (this.Action instanceof KscSkillData_1.default) {
            r = r.GetOwner();
            if (r instanceof TsBaseCharacter_1.default) {
                r = r?.CharacterActorComponent?.Entity;
                if (!r) return !1;
                TDPlayerController_1.TowerDefensePlayerController.DoSkill(r, this.Action.SkillIndex)
            }
        }
        return !0
    }
    GetNotifyName() {
        return "KSC技能行为"
    }
}
exports.default = TsAnimNotifyKSCSkillBehavior;
//# sourceMappingURL=TsAnimNotifyKSCSkillBehavior.js.map