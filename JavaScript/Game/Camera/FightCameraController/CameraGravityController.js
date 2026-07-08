"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CameraGravityController = exports.CameraGravityConfig = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Macro_1 = require("../../../Core/Preprocessor/Macro");
MathCommon_1 = require("../../../Core/Utils/Math/MathCommon");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../GlobalData");
GravityUtils_1 = require("../../Utils/GravityUtils");
CameraControllerBase_1 = require("./CameraControllerBase");
CameraGravity_1 = require("./CameraGravityController/CameraGravity");
CameraGravityLerpExecutor_1 = require("./CameraGravityController/CameraGravityLerpExecutor");
ECameraGravityLerpExecutorMap = {
    [0]: CameraGravityLerpExecutor_1.CameraGravityLerpByImmediatelySetExecutor,
    1: CameraGravityLerpExecutor_1.CameraGravityLerpByTimeExecutor,
    2: CameraGravityLerpExecutor_1.CameraGravityLerpByAngleExecutor
};
ECameraGravityMap = {
    [0]: CameraGravity_1.DefaultCameraGravity,
    1: CameraGravity_1.FixedCameraGravity,
    2: CameraGravity_1.TargetCameraGravity
};
CAMERA_GRAVITY_DEBUG_LINE_LENGTH = 300;
CAMERA_GRAVITY_DEBUG_LINE_SIZE = 6;
CAMERA_GRAVITY_DEBUG_GRAVITY_FORWARD_ARROW_SIZE = 300;
class CameraGravityConfig
{
    constructor()
    {
        this.GravityMode = 0;
        this.TargetGravity = Vector_1.Vector.Create();
        this.LerpMode = 0;
        this.LerpTime = 0;
        this.LerpTimeCurve = void 0;
        this.LerpAngleVelocity = 0;
        this.LerpAngleWhenFinish = !1
    }
    SetConfig(r)
    {
        r && (this.GravityMode = r.GravityMode; this.TargetGravity.DeepCopy(r.TargetGravity); this.LerpMode = r.LerpMode; this.LerpTime = r.LerpTime; this.LerpTimeCurve = r.LerpTimeCurve; this.LerpAngleVelocity = r.LerpAngleVelocity; this.LerpAngleWhenFinish = r.LerpAngleWhenFinish)
    }
    DeepCopy(r)
    {
        r && (this.GravityMode = r.GravityMode; this.TargetGravity.DeepCopy(r.TargetGravity); this.LerpMode = r.LerpMode; this.LerpTime = r.LerpTime; this.LerpTimeCurve = r.LerpTimeCurve; this.LerpAngleVelocity = r.LerpAngleVelocity; this.LerpAngleWhenFinish = r.LerpAngleWhenFinish)
    }
    Reset()
    {
        this.GravityMode = 2;
        this.TargetGravity.DeepCopy(Vector_1.Vector.DownVector);
        this.LerpMode = 0;
        this.LerpTime = 0;
        this.LerpTimeCurve = void 0;
        this.LerpAngleVelocity = 0;
        this.LerpAngleWhenFinish = !1
    }
    ToString()
    {
        return `GravityMode: ${this.GravityMode}, TargetGravity: ${this.TargetGravity.ToString()}, LerpMode: ${this.LerpMode}, LerpTime: ${this.LerpTime}, LerpAngleVelocity: ` + this.LerpAngleVelocity
    }
}
exports.CameraGravityConfig = CameraGravityConfig;
class CameraGravityController extends CameraControllerBase_1.CameraControllerBase
{
    constructor()
    {
        super(...arguments);
        this.EnableGravityLerp = 0;
        this.GravityLerpAngleVelocity = 0;
        this.Ewv = new CameraGravityLerpExecutor_1.CameraGravityLerpConfig;
        this.Iwv = void 0;
        this.Twv = void 0;
        this.Rwv = new CameraGravity_1.CameraGravityDirectionConfig;
        this.Chv = void 0;
        this.lBv = Vector_1.Vector.Create();
        this._Bv = Vector_1.Vector.Create()
    }
    Name()
    {
        return "GravityController"
    }
    OnInit()
    {
        this.SetConfigMap(1, "EnableGravityLerp");
        this.SetConfigMap(2, "GravityLerpAngleVelocity")
    }
    PostProcessConfig(r, t)
    {
        super.PostProcessConfig(r, t);
        this.Lwv()
    }
    UpdateCustomEnableCondition()
    {
        return !!this.Twv?.EnableUpdate()
    }
    UpdateInternal(r)
    {
        this.Twv?.Update(r);
        this.Twv?.IsFinished && this.Iwv && (this.Iwv = void 0)
    }
    DrawCameraGravityDebugArrow(r, t)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && CameraGravityLerpExecutor_1.BaseCameraGravityLerpExecutor.Debug && (this.lBv.DeepCopy(r); this.lBv.Normalize()) && (this.lBv.MultiplyEqual(CAMERA_GRAVITY_DEBUG_LINE_LENGTH); this._Bv.DeepCopy(this.Camera.PlayerLocation); this._Bv.AdditionEqual(this.lBv), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.Camera.PlayerLocation.ToUeVector(); this._Bv.ToUeVector(), CAMERA_GRAVITY_DEBUG_GRAVITY_FORWARD_ARROW_SIZE, t, 0, CAMERA_GRAVITY_DEBUG_LINE_SIZE))
    }
    DrawCameraGravityDebugLine(r, t)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && CameraGravityLerpExecutor_1.BaseCameraGravityLerpExecutor.Debug && (this.lBv.DeepCopy(r); this.lBv.Normalize()) && (this.lBv.MultiplyEqual(CAMERA_GRAVITY_DEBUG_LINE_LENGTH); this._Bv.DeepCopy(this.Camera.PlayerLocation); this._Bv.AdditionEqual(this.lBv), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World; this.Camera.PlayerLocation.ToUeVector(); this._Bv.ToUeVector(), t, 0, CAMERA_GRAVITY_DEBUG_LINE_SIZE))
    }
    Lwv()
    {
        this.Ewv.LerpTime = 0;
        this.Ewv.LerpTimeCurve = void 0;
        this.Ewv.LerpAngleWhenFinish = !1;
        var r = Math.max(this.GravityLerpAngleVelocity, 0);
        MathUtils_1.MathUtils.IsNearlyZero(this.EnableGravityLerp) ? (this.Ewv.LerpMode = 0; this.Ewv.LerpAngleVelocity = 0) : (this.Ewv.LerpMode = 2; this.Ewv.LerpAngleVelocity = r)
    }
    wwv(r)
    {
        this.Iwv || (this.Iwv = new CameraGravityLerpExecutor_1.CameraGravityLerpConfig);
        this.Iwv.LerpMode = r.LerpMode;
        this.Iwv.LerpTime = r.LerpTime;
        this.Iwv.LerpTimeCurve = r.LerpTimeCurve;
        this.Iwv.LerpAngleVelocity = r.LerpAngleVelocity;
        this.Iwv.LerpAngleWhenFinish = r.LerpAngleWhenFinish
    }
    bwv(r)
    {
        this.Rwv.GravityMode = r.GravityMode;
        this.Rwv.TargetGravity.DeepCopy(r.TargetGravity);
        this.Pwv();
        this.Awv()
    }
    Pwv()
    {
        var r = ECameraGravityMap[this.GetCurrentCameraGravityMode()];
        r ? (this.Chv = new r; this.Chv.Init(this; this.Rwv)) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[CameraGravity]未找到对应的GravityMode", ["config.GravityMode";
this.GetCurrentCameraGravityMode()])
    }
    Awv()
    {
        var r = this.Iwv || this.Ewv;
        t = ECameraGravityLerpExecutorMap[r.LerpMode];
        t ? (this.Twv = new t; this.Twv.Init(this, r)) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[CameraGravity]未找到对应的LerpMode", ["activeLerpConfig.LerpMode", r.LerpMode])
    }
    GetCurrentCameraGravityMode()
    {
        return this.Rwv.GravityMode
    }
    GetGravityStartLerpVector()
    {
        return this.Chv?.GravityStartLerpVector() ?? Vector_1.Vector.DownVectorProxy
    }
    GetGravityEndLerpVector()
    {
        return this.Chv?.GravityEndLerpVector() ?? Vector_1.Vector.DownVectorProxy
    }
    GetGravityDirectForActor()
    {
        return GravityUtils_1.GravityUtils.GetGravityDirectForActor(this.Camera.Character?.CharacterActorComponent)
    }
    GetCurrentCameraGravityDirect()
    {
        return this.Camera.GravityDirect
    }
    SetCurrentCameraGravityMode(r)
    {
        this.Camera.GravityMode = r, Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraGravity]InternalSetCameraGravityMode", ["this.CameraGravityMode", r])
    }
    SetCameraGravityMode(r; t = Vector_1.Vector.DownVectorProxy)
    {
        t.IsNormalized() ? (CameraGravityController.TempCameraGravityConfig.Reset(); 0 === r ? (CameraGravityController.TempCameraGravityConfig.GravityMode = 0; CameraGravityController.TempCameraGravityConfig.LerpMode = 1; CameraGravityController.TempCameraGravityConfig.LerpTime = 0) : 1 === r ? (CameraGravityController.TempCameraGravityConfig.GravityMode = 1; CameraGravityController.TempCameraGravityConfig.LerpMode = 1, CameraGravityController.TempCameraGravityConfig.TargetGravity.DeepCopy(t); CameraGravityController.TempCameraGravityConfig.LerpTime = 0) : 2 === r ? (CameraGravityController.TempCameraGravityConfig.GravityMode = 2; CameraGravityController.TempCameraGravityConfig.LerpMode = 1; CameraGravityController.TempCameraGravityConfig.LerpTime = 0) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 57, "[CameraGravity]设置相机重力模式失败，因为传入了未知的重力模式, 回退到默认的CameraTargetGravityDirect模式", ["cameraGravityMode", r]); this.SetCameraGravityModeByConfig(CameraGravityController.TempCameraGravityConfig), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraGravity]SetCameraGravityMode")) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[CameraGravity]设置相机重力方向失败，因为不是归一化的向量", ["gravityDirect", t])
    }
    SetCameraGravityModeByUeConfig(r)
    {
        CameraGravityController.TempCameraGravityConfig.SetConfig(r);
        this.wwv(CameraGravityController.TempCameraGravityConfig);
        this.bwv(CameraGravityController.TempCameraGravityConfig)
    }
    SetCameraGravityModeByConfig(r)
    {
        this.wwv(r);
        this.bwv(r)
    }
    UpdateCharacterGravity()
    {
        2 !== this.Camera.GravityMode || this.Twv && this.Twv.EnableUpdate() || (this.Awv(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraGravity]CharGravityDirectChanged"))
    }
    IsInNormalGravityMode()
    {
        return 0 === this.Camera.GravityMode || MathUtils_1.MathUtils.IsNearlyEqual(this.Camera.GravityDirect.Z, -1, MathCommon_1.MathCommon.SmallNumber)
    }
}(exports.CameraGravityController = CameraGravityController).TempCameraGravityConfig = new CameraGravityConfig;
//# sourceMappingURL=CameraGravityController.js.map
