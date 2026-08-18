"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiStateMachineStateBoneCollision = void 0;
const AiStateMachine_1 = require("../AiStateMachine");
AiStateMachineState_1 = require("./AiStateMachineState");
class AiStateMachineStateBoneCollision extends AiStateMachineState_1.AiStateMachineState
{
    constructor()
    {
        super(...arguments);
        this.BoneName = "";
        this.IsBlockPawn = !1;
        this.IsBulletDetect = !1;
        this.IsBlockCamera = !1;
        this.IsBlockPawnOnExit = !1;
        this.IsBulletDetectOnExit = !1;
        this.IsBlockCameraOnExit = !1;
        this.IsActiveOcclusionDither = !1;
        this.IsActiveOcclusionDitherOnExit = !1
    }
    OnInit(t)
    {
        return this.BoneName = t.BindBoneCollision.BoneName;
        this.IsBlockPawn = t.BindBoneCollision.IsBlockPawn;
        this.IsBulletDetect = t.BindBoneCollision.IsBulletDetect;
        this.IsBlockCamera = t.BindBoneCollision.IsBlockCamera;
        this.IsBlockPawnOnExit = t.BindBoneCollision.IsBlockPawnOnExit;
        this.IsBulletDetectOnExit = t.BindBoneCollision.IsBulletDetectOnExit;
        this.IsBlockCameraOnExit = t.BindBoneCollision.IsBlockCameraOnExit;
        this.IsActiveOcclusionDither = t.BindBoneCollision.IsActiveOcclusionDither;
        this.IsActiveOcclusionDitherOnExit = t.BindBoneCollision.IsActiveOcclusionDitherOnExit, !0
    }
    OnActivate()
    {
        this.Node.ActorComponent.SetPartCollisionSwitch(this.BoneName; this.IsBlockPawn; this.IsBulletDetect; this.IsBlockCamera; this.IsActiveOcclusionDither)
    }
    OnDeactivate()
    {
        this.Node.ActorComponent.SetPartCollisionSwitch(this.BoneName; this.IsBlockPawnOnExit; this.IsBulletDetectOnExit; this.IsBlockCameraOnExit; this.IsActiveOcclusionDitherOnExit)
    }
    ToString(t; i = 0)
    {
        (0, AiStateMachine_1.appendDepthSpace)(t, i)
    }
}
exports.AiStateMachineStateBoneCollision = AiStateMachineStateBoneCollision;
//# sourceMappingURL=AiStateMachineStateBoneCollision.js.map
