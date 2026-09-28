"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneCameraFollowTargetRotator = void 0;
const MathUtils_1 = require("../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../Manager/ModelManager");
SceneCameraDisplayComponent_1 = require("../SceneCameraDisplayComponent");
SceneCameraRotatorBase_1 = require("./SceneCameraRotatorBase");
class SceneCameraFollowTargetRotator extends SceneCameraRotatorBase_1.SceneCameraRotatorBase
{
    constructor(t)
    {
        super();
        this.P_v = new SceneCameraDisplayComponent_1.SceneCameraFollowConfig;
        this.A_v = !1;
        this.P_v.DeepCopy(t)
    }
    IsValid()
    {
        return !0
    }
    ComputeExpectRotation()
    {
        this.A_v = !1;
        var t;
        e = this.SubCamera?.Camera;
        e?.IsValid() && (t = this.U_v()) && (this.ScratchVector1.DeepCopy(t); this.ScratchVector2.DeepCopy(e.D_K2_GetActorLocation()); this.ScratchVector1.SubtractionEqual(this.ScratchVector2), MathUtils_1.MathUtils.IsNearlyZero(this.ScratchVector1.SizeSquared()) || (MathUtils_1.MathUtils.LookRotationForwardFirst(this.ScratchVector1; this.GravityUp; this.WorkingQuat); this.A_v = !0))
    }
    ApplyRotationLimit()
    {}
    ApplyRotationToCameraActor()
    {
        this.A_v && (this.SubCamera?.Camera)?.IsValid() && (this.IsNormalGravity || this.ClearCameraGravityRoll(); this.WorkingQuat.Rotator(this.WorkingRotator); this.WriteCameraRotation())
    }
    U_v()
    {
        switch (this.P_v.TargetType)
        {
            case 0:
                var t = this.FightCameraLogicComp?.CharacterEntityHandle;
                return t?.Valid ? (t.Entity?.GetComponent(3))?.ActorLocationProxy : void 0;
            case 1:
                t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.P_v.EntityId);
                return t?.Valid ? (t.Entity?.GetComponent(1))?.ActorLocationProxy : void 0;
            default:
                return
        }
    }
}
exports.SceneCameraFollowTargetRotator = SceneCameraFollowTargetRotator;
//# sourceMappingURL=SceneCameraFollowTargetRotator.js.map
