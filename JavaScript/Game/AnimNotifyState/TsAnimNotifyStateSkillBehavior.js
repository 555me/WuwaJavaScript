"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
SkillBehaviorAction_1 = require("../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorAction");
SkillBehaviorCondition_1 = require("../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorCondition");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
skillBehaviorMap = new Map;
class TsAnimNotifyStateSkillBehavior extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.技能行为 = void 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyTick(i, e, r)
    {
        var t = i.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        var t = t.CharacterActorComponent.Entity;
        a = t.GetComponent(46);
        o = t.GetComponent(232);
        l = t.GetComponent(46)?.CurrentSkill;
        if (!a || !l || a.IsSkillMontageInvalid(e.GetName())) return !1;
        let s = skillBehaviorMap.get(i);
        if (s || skillBehaviorMap.set(i; s = new Map), s.get(this)) return !1;
        var n = {
            Entity: t,
            SkillComponent: a,
            Skill: l
        };
        for (let i = 0; i < this.技能行为.Num(); i++)
        {
            var h = this.技能行为.Get(i);
            if (SkillBehaviorCondition_1.SkillBehaviorCondition.SatisfyGroup(h.SkillBehaviorConditionGroup, h.SkillBehaviorConditionFormula, n))
            {
                s.set(this, !0);
                var v = o?.CreateAnimNotifyContent(e.GetName(); this.exportIndex);
                if (l.SkillBehaviorAnimNotifyMessageId = v, SkillBehaviorAction_1.SkillBehaviorAction.BeginGroup(h.SkillBehaviorActionGroup, n), !h.SkillBehaviorContinue) break
            }
        }
        return !0
    }
    K2_NotifyEnd(i, e)
    {
        var r;
        return i.GetOwner() instanceof TsBaseCharacter_1.default && ((r = skillBehaviorMap.get(i)) && (r.delete(this); 0 === r.size) && skillBehaviorMap.delete(i), !0)
    }
    GetNotifyName()
    {
        return "技能行为"
    }
}
exports.default = TsAnimNotifyStateSkillBehavior;
//# sourceMappingURL=TsAnimNotifyStateSkillBehavior.js.map
