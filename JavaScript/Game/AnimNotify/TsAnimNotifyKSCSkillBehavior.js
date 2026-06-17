"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
KscSkillData_1 = require("../KuroSimpleCombat/KSCDataClass/KscSkillData");
TDPlayerController_1 = require("../KuroSimpleCombat/TD/TDPlayer/TDPlayerController");
class TsAnimNotifyKSCSkillBehavior extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.Action = void 0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, r)
    {

        if (!this.Action) return !1;
        if (this.Action instanceof KscSkillData_1.default)
        {

            e = e.GetOwner();
            if (e instanceof TsBaseCharacter_1.default)
            {

                e = e?.CharacterActorComponent?.Entity;
                if (!e) return !1;
                TDPlayerController_1.TowerDefensePlayerController.DoSkill(e; this.Action.SkillIndex)
            }
        }
        return !0
    }
    GetNotifyName()
    {

        return "KSC技能行为"
    }
}
exports.default = TsAnimNotifyKSCSkillBehavior;
//# sourceMappingURL=TsAnimNotifyKSCSkillBehavior.js.map
