"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletActionAttachActor = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    BulletConstant_1 = require("../BulletConstant"),
    BulletActionBase_1 = require("./BulletActionBase");
class BulletActionAttachActor extends BulletActionBase_1.BulletActionBase {
    OnExecute() {
        var t = this.ActionInfo;
        t.IsParentActor ? (this.BulletInfo.Actor.K2_AttachToActor(t.Actor, t.SocketName, t.LocationRule, t
                .RotationRule, t.ScaleRule, t.WeldSimulatedBodies), this.BulletInfo.ActorComponent
            .NeedDetach = !0, this.BulletInfo.ActorComponent.NeedDetachForBaseMovement = !1,
            BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("Bullet",
                20, "BulletActionAttachActor", ["Bullet", this.BulletInfo.BulletRowName], ["Actor", t.Actor
                    ?.GetName()
                ], ["NeedDetach", this.BulletInfo.ActorComponent.NeedDetach]), t.RelativeLocation && this
            .BulletInfo.Actor.D_K2_SetActorRelativeLocation(t.RelativeLocation, !0, void 0, !0), t
            .RelativeRotation && this.BulletInfo.Actor.K2_SetActorRelativeRotation(t.RelativeRotation, !0,
                void 0, !0)) : (t.Actor.K2_AttachToActor(this.BulletInfo.Actor, t.SocketName, t
                .LocationRule, t.RotationRule, t.ScaleRule, t.WeldSimulatedBodies), this.BulletInfo
            .ActorComponent.ChildrenAttached.push(t.Actor), t.RelativeLocation && t.Actor
            .D_K2_SetActorRelativeLocation(t.RelativeLocation, !0, void 0, !0), t.RelativeRotation && t
            .Actor.K2_SetActorRelativeRotation(t.RelativeRotation, !0, void 0, !0))
    }
}
exports.BulletActionAttachActor = BulletActionAttachActor;
//# sourceMappingURL=BulletActionAttachActor.js.map
