"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o)
{
    var r;
    n = arguments.length;
    s = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, o);
    else
        for (var a = t.length - 1; 0 <= a; a--)(r = t[a]) && (s = (n < 3 ? r(s) : 3 < n ? r(e, i, s) : r(e, i)) || s);
    return 3 < n && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
ue_1 = require("ue");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
SkillBehaviorCondition_1 = require("../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorCondition");
class TsAnimNotifyStateBase extends UE.KuroAnimNotifyState
{
    constructor()
    {
        super(...arguments);
        this.ConditionFail = void 0;
        this.ANS执行的前提条件 = void 0
    }
    Constructor()
    {
        this.ConditionFail = void 0
    }
    SetConditionFail(t)
    {
        return this.ConditionFail = this.ConditionFail ?? new Set, t && this.ConditionFail.add(t), !1
    }
    GetConditionResult(t)
    {
        return !!t && !this.ConditionFail?.has(t)
    }
    ClearConditionResult(t)
    {
        t && this.ConditionFail?.delete(t)
    }
    CreateBeginConditionParam(t)
    {
        t = t?.GetOwner();
        if (t instanceof TsBaseCharacter_1.default)
        {
            var e;
            t = t.CharacterActorComponent?.Entity;
            if (t) return e = t.GetComponent(45),
            {
                Entity: t,
                SkillComponent: e,
                Skill: e?.CurrentSkill
            }
        }
    }
    K2_NotifyBeginConditionCheck(t, e, i)
    {
        var o;
        return 0 === (this.ANS执行的前提条件?.Num() ?? 0) || (o = this.CreateBeginConditionParam(t)) && !!SkillBehaviorCondition_1.SkillBehaviorCondition.SatisfyGroup(this.ANS执行的前提条件, "", o) || this.SetConditionFail(t)
    }
    K2_NotifyTickConditionCheck(t, e, i)
    {
        return this.GetConditionResult(t)
    }
    K2_NotifyEndConditionCheck(t, e)
    {
        var i = this.GetConditionResult(t);
        return this.ClearConditionResult(t), i
    }
}
__decorate([ue_1.uproperty.umeta(ue_1.uproperty.Category = "KURO AnimNotifyBaseSettings")], TsAnimNotifyStateBase.prototype, "ANS执行的前提条件", void 0);
exports.default = TsAnimNotifyStateBase;
//# sourceMappingURL=TsAnimNotifyStateBase.js.map
