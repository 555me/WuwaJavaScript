"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    SkillBehaviorAction_1 = require("../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorAction"),
    SkillBehaviorCondition_1 = require(
        "../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorCondition");
class TsAnimNotifySkillBehavior extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.技能行为 = void 0
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(i, e) {
        i = i.GetOwner();
        if (!(i instanceof TsBaseCharacter_1.default)) return !1;
        var i = i.CharacterActorComponent.Entity,
            r = i.GetComponent(45),
            o = i.GetComponent(226),
            t = i.GetComponent(45)
            ?.CurrentSkill;
        if (!r || !t || r.IsSkillMontageInvalid(e.GetName())) return !1;
        var o = o?.CreateAnimNotifyContent(e.GetName(), this.exportIndex),
            a = (t.SkillBehaviorAnimNotifyMessageId = o, {
                Entity: i,
                SkillComponent: r,
                Skill: t
            });
        for (let i = 0; i < this.技能行为.Num(); i++) {
            var l = this.技能行为.Get(i);
            if (SkillBehaviorCondition_1.SkillBehaviorCondition.SatisfyGroup(l.SkillBehaviorConditionGroup, l
                    .SkillBehaviorConditionFormula, a) && (SkillBehaviorAction_1.SkillBehaviorAction.BeginGroup(
                    l.SkillBehaviorActionGroup, a), !l.SkillBehaviorContinue)) break
        }
        return !0
    }
    GetNotifyName() {
        return "技能行为"
    }
}
exports.default = TsAnimNotifySkillBehavior;
//# sourceMappingURL=TsAnimNotifySkillBehavior.js.map
