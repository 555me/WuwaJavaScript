"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    Protocol_1 = require("../../Core/Define/Net/Protocol"),
    MathCommon_1 = require("../../Core/Utils/Math/MathCommon"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    PhantomUtil_1 = require("../Module/Phantom/PhantomUtil"),
    SkillBehaviorAction_1 = require("../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorAction"),
    CombatLog_1 = require("../Utils/CombatLog");
class TsAnimNotifySummonBeginSkill extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.SummonIndex = 0, this.ActionSetLocation = void 0, this.ActionSetRotation =
            void 0, this.SkillId = 0, this.EnableEntity = !0
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(o, t) {
        var i, e, r, n, l, o = o.GetOwner();
        return !!(o && o instanceof TsBaseCharacter_1.default) && !(!this.ActionSetLocation || !this
            .ActionSetRotation || !(o = o?.CharacterActorComponent?.Entity)
            ?.Valid || !(i = o.GetComponent(45)) || !i.CurrentSkill || !(e = PhantomUtil_1.PhantomUtil
                .GetSummonedEntity(o, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom,
                    this.SummonIndex))
            ?.Valid || !(r = e.Entity.GetComponent(45)) || (o = {
                    Entity: o,
                    SkillComponent: i,
                    Skill: i.CurrentSkill
                }, n = SkillBehaviorAction_1.SkillBehaviorAction.CalculateLocation(this.ActionSetLocation,
                    o), o = SkillBehaviorAction_1.SkillBehaviorAction.CalculateRotation(this
                    .ActionSetRotation, o), n.Equals(Vector_1.Vector.ZeroVectorDouble, MathCommon_1
                    .MathCommon.KindaSmallNumber) || (l = e.Entity.GetComponent(3), CombatLog_1.CombatLog
                    .Info("Skill", e.Entity, "TsAnimNotifySummonBeginSkill.SetActorLocationAndRotation", [
                        "位置", n
                    ], ["旋转", o]), l.SetActorLocationAndRotation(n, o,
                        "TsAnimNotifySummonBeginSkill.SetActorLocationAndRotation", !1)), this
                .EnableEntity && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e
                    .Entity, !0, "TsAnimNotifySummonBeginSkill.SetEntityEnable", !0), r.BeginSkillAsync(this
                    .SkillId, {
                        Target: i.SkillTarget?.Entity,
                        Reason: "TsAnimNotifySummonBeginSkill.UseSummonSkill"
                    }), 0))
    }
    GetNotifyName() {
        return "召唤伴生物释放技能"
    }
}
exports.default = TsAnimNotifySummonBeginSkill;
//# sourceMappingURL=TsAnimNotifySummonBeginSkill.js.map
