"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyCatapultToTarget extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.LocationOffset = new UE.Vector(0, 0, 0), this.Time = 1.5
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(t, e) {
        var r, a, t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(r = (t = t.CharacterActorComponent?.Entity)
            ?.GetComponent(31)) && !!(t = (t?.GetComponent(60))
            ?.GetInteractingTargetLocation()) && ((a = TsAnimNotifyCatapultToTarget.TmpPos)
            .DeepCopy(t), (t = TsAnimNotifyCatapultToTarget.TmpOffset)
            .FromUeVector(this.LocationOffset), r.StartCatapultToTargetByTime(a, t, this.Time), !0)
    }
    GetNotifyName() {
        return "角色弹射到目标"
    }
}
TsAnimNotifyCatapultToTarget.TmpPos = Vector_1.Vector.Create(), TsAnimNotifyCatapultToTarget.TmpOffset = Vector_1.Vector
    .Create(), exports.default = TsAnimNotifyCatapultToTarget;
//# sourceMappingURL=TsAnimNotifyCatapultToTarget.js.map
