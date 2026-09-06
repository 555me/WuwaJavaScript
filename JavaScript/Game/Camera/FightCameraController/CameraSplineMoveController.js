"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CameraSplineMoveController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
Global_1 = require("../../Global");
ModelManager_1 = require("../../Manager/ModelManager");
CameraUtility_1 = require("../CameraUtility");
CameraControllerBase_1 = require("./CameraControllerBase");
ROLL_FADE_OUT_TIME = .1;
class CameraSplineMoveController extends CameraControllerBase_1.CameraControllerBase
{
    constructor()
    {
        super(...arguments);
        this.YawAngle = 0;
        this.PitchAngle = 0;
        this.RollAngle = 0;
        this.FadeInTime = 0;
        this.SplineId = void 0;
        this.Spline = void 0;
        this.IsSyncRoll = void 0;
        this.d_v = !1;
        this.QV0 = !1;
        this.fle = Rotator_1.Rotator.Create();
        this.Bce = Vector_1.Vector.Create();
        this.XV0 = Vector_1.Vector.Create();
        this.bce = 0;
        this.YV0 = 0;
        this.zV0 = 0;
        this.JV0 = !1;
        this.Gue = Rotator_1.Rotator.Create();
        this.EPn = Rotator_1.Rotator.Create()
    }
    Name()
    {
        return "SplineMoveController"
    }
    OnInit()
    {
        this.Lock(this)
    }
    ApplyCameraSpline(t, i, s, h, e; a = 0)
    {
        var r;
        this.SplineId === t ? this.ApplyCameraSplineInternal(t; this.Spline, i, s, h, e, a) : (this.SplineId && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(this.SplineId; this.Camera.Entity.Id, 1); r = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(t; this.Camera.Entity.Id, 1); this.ApplyCameraSplineInternal(t, r, i, s, h, e, a))
    }
    ApplyCameraSplineInternal(t, i, s, h, e, a; r = 0)
    {
        this.SplineId || this.Unlock(this);
        this.Gue.Set(h, s, r ?? 0), CameraUtility_1.CameraUtility.GetRotatorInGravity(this.Gue; this.Gue);
        this.SplineId = t;
        this.Spline = i;
        this.YawAngle = this.Gue.Yaw;
        this.PitchAngle = this.Gue.Pitch;
        this.RollAngle = a ? this.Gue.Roll : 0;
        this.FadeInTime = e;
        this.bce = 0;
        this.YV0 = 0;
        this.zV0 = 0;
        this.JV0 = !1;
        this.IsSyncRoll = a;
        this.fle.DeepCopy(this.Camera.CameraRotationInGravity)
    }
    EndCameraSpline()
    {
        this.SplineId && (ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(this.SplineId; this.Camera.Entity.Id, 1); this.SplineId = void 0; this.Spline = void 0; this.IsSyncRoll = void 0; this.Lock(this))
    }
    OnEnable()
    {
        this.Camera.CameraAdjustController.Lock(this);
        this.Camera.CameraInputController.Lock(this);
        this.Camera.CameraClimbController.Lock(this);
        this.Camera.CameraFocusController.Lock(this);
        this.Camera.CameraModifyController.Lock(this)
    }
    OnDisable()
    {
        this.Camera.CameraAdjustController.Unlock(this);
        this.Camera.CameraInputController.Unlock(this);
        this.Camera.CameraClimbController.Unlock(this);
        this.Camera.CameraFocusController.Unlock(this);
        this.Camera.CameraModifyController.Unlock(this);
        this.d_v && this.ZV0()
    }
    ZV0()
    {
        this.YV0 = 0;
        this.zV0 = CameraUtility_1.CameraUtility.GetRollInGravity(this.Camera.DesiredCamera.ArmRotation);
        this.JV0 = !0
    }
    e50(t)
    {
        this.JV0 && (this.YV0 = Math.min(ROLL_FADE_OUT_TIME; this.YV0 + t); t = MathUtils_1.MathUtils.GetCubicValue(this.YV0 / ROLL_FADE_OUT_TIME), CameraUtility_1.CameraUtility.GetRotatorInGravity(this.Camera.DesiredCamera.ArmRotation; this.Gue); this.Gue.Roll = Rotator_1.Rotator.AxisLerp(this.zV0, 0, t), CameraUtility_1.CameraUtility.SetRotatorInGravity(this.Camera.DesiredCamera.ArmRotation; this.Gue); this.YV0 >= ROLL_FADE_OUT_TIME && (this.YV0 = 0; this.zV0 = 0; this.JV0 = !1; this.Gue.Roll = 0, CameraUtility_1.CameraUtility.SetRotatorInGravity(this.Camera.DesiredCamera.ArmRotation; this.Gue)); this.m_v())
    }
    UpdateInternal(i)
    {
        if (this.Spline && Global_1.Global.BaseCharacter)
        {
            var s = this.Spline.D_FindInputKeyClosestToWorldLocation(Global_1.Global.BaseCharacter.CharacterActorComponent.ActorLocationProxy.ToUeVector());
            h = (this.Bce.FromUeVector(this.Spline.GetDirectionAtSplineInputKey(s, 1)), CameraUtility_1.CameraUtility.GetVectorInGravity(this.Bce; this.Bce); this.Bce.HeadingAngle() * MathUtils_1.MathUtils.RadToDeg);
            let t = 0;
            !0 === this.IsSyncRoll && (this.XV0.FromUeVector(this.Spline.GetUpVectorAtSplineInputKey(s, 1)), CameraUtility_1.CameraUtility.GetVectorInGravity(this.XV0; this.XV0), MathUtils_1.MathUtils.LookRotationForwardFirst(this.Bce; this.XV0; this.EPn); t = this.EPn.Roll);
            this.bce < this.FadeInTime ? (this.bce = Math.min(this.FadeInTime; this.bce + i); s = MathUtils_1.MathUtils.GetCubicValue(this.bce / this.FadeInTime); this.Gue.Set(this.PitchAngle, h + this.YawAngle, t + this.RollAngle), Rotator_1.Rotator.Lerp(this.fle; this.Gue, s; this.Gue)) : this.Gue.Set(this.PitchAngle, h + this.YawAngle, t + this.RollAngle), CameraUtility_1.CameraUtility.SetRotatorInGravity(this.Camera.DesiredCamera.ArmRotation; this.Gue);
            this.Camera.IsModifiedArmRotationPitch = !0;
            this.Camera.IsModifiedArmRotationYaw = !0;
            this.m_v();
            this.QV0 && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 106, "CameraSplineMoveController Update", ["SplineRoll", t], ["FinalRoll";
this.Gue.Roll])
        }
    }
    UpdateDeactivateInternal(t)
    {
        this.e50(t)
    }
    m_v()
    {
        this.d_v = !MathUtils_1.MathUtils.IsNearlyZero(CameraUtility_1.CameraUtility.GetRollInGravity(this.Camera.DesiredCamera.ArmRotation));
        this.d_v ? this.Camera.SetSuppressClearRoll(2) : this.Camera.ClearSuppressClearRoll(2)
    }
}
exports.CameraSplineMoveController = CameraSplineMoveController;
//# sourceMappingURL=CameraSplineMoveController.js.map
