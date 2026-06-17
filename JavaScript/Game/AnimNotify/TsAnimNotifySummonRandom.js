"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    SkillBehaviorAction_1 = require("../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorAction"),
    CreatureController_1 = require("../World/Controller/CreatureController");
class TsAnimNotifySummonRandom extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.SummonIndex = 0, this.Action = void 0, this.SkillId = 0, this.IsVisible = !0
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, r) {
        var t, i, e = e.GetOwner();
        return !!(e && e instanceof TsBaseCharacter_1.default) && !(!e?.CharacterActorComponent
            ?.IsAutonomousProxy || !(e = e?.CharacterActorComponent?.Entity)
            ?.Valid || !((i = e.GetComponent(45)) && i.CurrentSkill && this.Action) || (i = {
                    Entity: e,
                    SkillComponent: i,
                    Skill: i.CurrentSkill
                }, t = SkillBehaviorAction_1.SkillBehaviorAction.CalculateLocation(this.Action, i), i =
                SkillBehaviorAction_1.SkillBehaviorAction.CalculateRotation(this.Action, i), i = new UE
                .TransformDouble(i, t, Vector_1.Vector.OneVectorDouble), CreatureController_1
                .CreatureController.SummonRandomRequest(e.Id, this.SummonIndex, i, this.SkillId, this
                    .IsVisible), 0))
    }
    GetNotifyName() {
        return "随机召唤"
    }
}
exports.default = TsAnimNotifySummonRandom;
//# sourceMappingURL=TsAnimNotifySummonRandom.js.map
