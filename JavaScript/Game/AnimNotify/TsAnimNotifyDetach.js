"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyDetach extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.IsDetachFollower = !1, this.IsRecursion = !1
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(s, t) {
        var e, r, s = s.GetOwner();
        return s instanceof TsBaseCharacter_1.default && !(!(e = s.CharacterActorComponent)
            ?.Valid || !e.IsAutonomousProxy || !(r = e.Entity.GetComponent(45))
            ?.Valid || !r.SkillTarget?.Entity || !(r = s.GetEntityNoBlueprint()
                ?.GetComponent(194))
            ?.Valid || (s = e.Entity.GetComponent(226)
                .CreateAnimNotifyContent(t.GetName(), this.exportIndex), r.DetachFromHost(this
                    .IsDetachFollower, this.IsRecursion, !0, s), 0))
    }
    GetNotifyName() {
        return "从目标身上解绑"
    }
}
exports.default = TsAnimNotifyDetach;
//# sourceMappingURL=TsAnimNotifyDetach.js.map
