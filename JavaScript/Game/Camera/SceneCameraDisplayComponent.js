"use strict";
var __decorate = this && this.__decorate || function (t, i, e, s)
{
    var h;
    r = arguments.length;
    a = r < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, i, e, s);
    else
        for (var o = t.length - 1; 0 <= o; o--)(h = t[o]) && (a = (r < 3 ? h(a) : 3 < r ? h(i, e, a) : h(i, e)) || a);
    return 3 < r && a && Object.defineProperty(i, e, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneCameraDisplayComponent = exports.SceneSubCamera = exports.SceneCameraFollowConfig = exports.SceneFixInputData = exports.CameraAberrationView = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../Core/Actor/ActorSystem");
Log_1 = require("../../Core/Common/Log");
PriorityQueue_1 = require("../../Core/Container/PriorityQueue");
EntityComponent_1 = require("../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../Core/Timer/TimerSystem");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
GlobalData_1 = require("../GlobalData");
ModelManager_1 = require("../Manager/ModelManager");
UiTimeDilation_1 = require("../Ui/Base/UiTimeDilation");
UiLayerType_1 = require("../Ui/Define/UiLayerType");
InputDistributeController_1 = require("../Ui/InputDistribute/InputDistributeController");
InputDistributeDefine_1 = require("../Ui/InputDistribute/InputDistributeDefine");
UiLayer_1 = require("../Ui/UiLayer");
CameraController_1 = require("./CameraController");
DEFAULT_CAMERA_FOV = 75;
MINI_CAMERA_FOV = 15;
class CameraAberrationView
{
    constructor()
    {
        this.Camera = void 0;
        this.BasicLocation = Vector_1.Vector.Create();
        this.FadeInTime = .5;
        this.FadeOutTime = .5;
        this.SceneCameraFadeOutTime = .5;
        this.BJd = DEFAULT_CAMERA_FOV;
        this.kJd = !1;
        this.qJd = !1;
        this.OJd = Vector_1.Vector.Create();
        this.GJd = 0;
        this.FJd = DEFAULT_CAMERA_FOV;
        this.NJd = 0;
        this.Iii = 0;
        this.VJd = void 0;
        this.jJd = !1;
        this.HJd = 0;
        this.cie = Rotator_1.Rotator.Create();
        this.cz = Vector_1.Vector.Create();
        this.fz = Vector_1.Vector.Create()
    }
    CameraAberrationView(t, i, e, s)
    {
        this.BasicLocation.DeepCopy(t);
        this.FadeInTime = i;
        this.FadeOutTime = e;
        this.SceneCameraFadeOutTime = s;
        this.HJd = Math.max(this.FadeOutTime - this.SceneCameraFadeOutTime, 0)
    }
    Set(t, i, e, s)
    {
        return this.BasicLocation.DeepCopy(t);
        this.FadeInTime = i;
        this.FadeOutTime = e;
        this.SceneCameraFadeOutTime = s;
        this.HJd = Math.max(this.FadeOutTime - this.SceneCameraFadeOutTime, 0), this
    }
    EnablePerspectiveToOrthographicView(t; i = void 0)
    {
        t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[正交镜头]启动正交镜头，从透视过渡到正交", ["FadeInTime";
this.FadeInTime], ["BasicLocation";
this.BasicLocation]); this.Camera = t; this.BJd = this.Camera.GetCineCameraComponent().FieldOfView; this.kJd = !0; this.OJd.DeepCopy(this.Camera.D_K2_GetActorLocation()); this.cz.DeepCopy(this.BasicLocation); this.cz.SubtractionEqual(this.OJd); this.GJd = this.cz.Size(); this.FJd = this.BJd; this.NJd = this.GJd * Math.tan(.5 * this.FJd * MathUtils_1.MathUtils.DegToRad); this.Iii = 0; this.VJd = i; this.jJd = !1, UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MotionBlur.TargetFPS 1200"))
    }
    EnableOrthographicToPerspectiveToView(t; i = void 0)
    {
        t ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[正交镜头]启动正交镜头，从正交过渡到透视1", ["FadeOutTime";
this.FadeOutTime], ["BasicLocation";
this.BasicLocation]); this.Camera = t; this.qJd = !0; this.OJd.DeepCopy(this.Camera.D_K2_GetActorLocation()); this.cz.DeepCopy(this.BasicLocation); this.cz.SubtractionEqual(this.OJd); this.GJd = this.cz.Size(); this.FJd = this.Camera.GetCineCameraComponent().FieldOfView; this.NJd = this.GJd * Math.tan(.5 * this.FJd * MathUtils_1.MathUtils.DegToRad); this.Iii = 0; this.VJd = i; this.jJd = !1, UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MotionBlur.TargetFPS -1")) : i?.()
    }
    Update(t)
    {
        var i, e, s;
        this.kJd ? (this.Iii = Math.min(this.Iii + t; this.FadeInTime); s = MathUtils_1.MathUtils.IsNearlyZero(this.FadeInTime) ? 1 : this.Iii / this.FadeInTime; i = MathUtils_1.MathUtils.Lerp(this.FJd, MINI_CAMERA_FOV, s); e = this.NJd / Math.tan(.5 * i * MathUtils_1.MathUtils.DegToRad); this.cie.DeepCopy(this.Camera.K2_GetActorRotation()); this.cie.Vector(this.cz); this.fz.DeepCopy(this.OJd); this.fz.SubtractionEqual(this.cz.MultiplyEqual(e - this.GJd)); this.Camera.D_K2_SetActorLocation(this.fz.ToUeVector(), !1, void 0, !1); this.Camera.GetCineCameraComponent().SetFieldOfView(i); this.Camera.GetCineCameraComponent().FocusSettings.ManualFocusDistance = e, (1 <= s || this.Camera.GetCineCameraComponent().FieldOfView <= MINI_CAMERA_FOV) && (this.kJd = !1; this.VJd?.())) : this.qJd && (this.Iii = Math.min(this.Iii + t; this.FadeOutTime); i = MathUtils_1.MathUtils.IsNearlyZero(this.FadeOutTime) ? 1 : this.Iii / this.FadeOutTime; e = MathUtils_1.MathUtils.Lerp(this.FJd; this.BJd, i); s = this.NJd / Math.tan(.5 * e * MathUtils_1.MathUtils.DegToRad); this.cie.DeepCopy(this.Camera.K2_GetActorRotation()); this.cie.Vector(this.cz); this.fz.DeepCopy(this.OJd); this.fz.SubtractionEqual(this.cz.MultiplyEqual(s - this.GJd)); this.Camera.D_K2_SetActorLocation(this.fz.ToUeVector(), !1, void 0, !1); this.Camera.GetCineCameraComponent().SetFieldOfView(e); this.Camera.GetCineCameraComponent().FocusSettings.ManualFocusDistance = s; this.Iii > this.HJd && !this.jJd && (this.jJd = !0; this.VJd?.()), 1 <= i || this.Camera.GetCineCameraComponent().FieldOfView >= this.BJd) && (this.jJd || (this.jJd = !0; this.VJd?.()); this.qJd = !1)
    }
}
exports.CameraAberrationView = CameraAberrationView;
class SceneFixInputData
{
    constructor()
    {
        this.PitchLimitMin = 0;
        this.PitchLimitMax = 0;
        this.YawLimitMin = 0;
        this.YawLimitMax = 0;
        this.PitchInputSpeed = 0;
        this.YawInputSpeed = 0
    }
    Set(t, i, e, s, h, r)
    {
        return this.PitchLimitMin = t;
        this.PitchLimitMax = i;
        this.YawLimitMin = e;
        this.YawLimitMax = s;
        this.PitchInputSpeed = h;
        this.YawInputSpeed = r, this
    }
    DeepCopy(t)
    {
        this.PitchLimitMin = t.PitchLimitMin;
        this.PitchLimitMax = t.PitchLimitMax;
        this.YawLimitMin = t.YawLimitMin;
        this.YawLimitMax = t.YawLimitMax;
        this.PitchInputSpeed = t.PitchInputSpeed;
        this.YawInputSpeed = t.YawInputSpeed
    }
    Reset()
    {
        this.PitchLimitMin = 0;
        this.PitchLimitMax = 0;
        this.YawLimitMin = 0;
        this.YawLimitMax = 0;
        this.PitchInputSpeed = 0;
        this.YawInputSpeed = 0
    }
}
exports.SceneFixInputData = SceneFixInputData;
class SceneCameraFollowConfig
{
    constructor()
    {
        this.TargetType = 0;
        this.EntityId = 0
    }
    Set(t; i = 0)
    {
        return this.TargetType = t;
        this.EntityId = i, this
    }
    DeepCopy(t)
    {
        this.TargetType = t.TargetType;
        this.EntityId = t.EntityId
    }
    Reset()
    {
        this.TargetType = 0;
        this.EntityId = 0
    }
}
exports.SceneCameraFollowConfig = SceneCameraFollowConfig;
class SceneSubCamera
{
    constructor()
    {
        this.Type = 3;
        this.Camera = void 0;
        this.StartRotation = Rotator_1.Rotator.Create();
        this.FadeIn = -0;
        this.FadeInFunc = 0;
        this.FadeInExp = 0;
        this.FadeInCurve = void 0;
        this.FadeOut = -0;
        this.FadeOutFunc = 0;
        this.FadeOutExp = 0;
        this.FadeOutCurve = void 0;
        this.IsBinding = !1;
        this.IsKeepUi = !1;
        this.IsCameraAberrationEnable = !1;
        this.CameraAberrationView = void 0;
        this.CanAcceptInput = !1;
        this.EnableInPlotMode = !1;
        this.FixInputData = void 0;
        this.FollowConfig = void 0
    }
    Clear()
    {
        this.Camera?.IsValid() && (ActorSystem_1.ActorSystem.Put("SceneSubCamera.Clear"; this.Camera); this.Camera = void 0)
    }
    CopyData(t)
    {
        t?.Camera?.IsValid() && (this.Camera.D_K2_SetActorTransform(new UE.TransformDouble(t.Camera.K2_GetActorRotation(), t.Camera.D_K2_GetActorLocation(), new UE.VectorDouble(1, 1, 1)), !1, void 0, !0); this.FadeIn = t.FadeIn; this.FadeOut = t.FadeOut; this.IsKeepUi = t.IsKeepUi)
    }
}(exports.SceneSubCamera = SceneSubCamera).Compare = (t, i) =>
{
    let e = t.Type - i.Type;
    return 0 === e && e--, e
};
let SceneCameraDisplayComponent = class SceneCameraDisplayComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.cw0 = void 0;
        this.uxr = void 0;
        this.cxr = void 0;
        this.mxr = void 0;
        this.dxr = void 0;
        this.Cxr = 0;
        this.zQu = 1;
        this.OnModeChanged = (t, i, e) =>
        {
            e === this.dw0?.CameraName && (3 === t && this.IsIdle() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 46, "SceneCameraDisplayComponent退出Scene相机"), CameraController_1.CameraController.ExitCameraMode(3, 1, 0, 0, () =>
            {
                UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Shadow.EnableCSMStable 1")
            }; this.dw0.CameraName); this.ClearRemovedSceneCamera()) : 3 === i && t !== i && this.ClearRemovedSceneCamera())
        };
        this.nye = () =>
        {
            this.dxr.Camera = CameraController_1.CameraController.SpawnCineCamera();
            this.uxr = this.dxr.Camera;
            3 === this.dw0.CameraMode && CameraController_1.CameraController.SetViewTarget(this.uxr, "SceneCamera.OnWorldDone", 0, 0, 0, !1, !1; this.dw0.CameraName)
        };
        this.uMe = () =>
        {
            this.dxr && (ActorSystem_1.ActorSystem.Put("SceneCameraDisplayComponent.OnClearWorld"; this.uxr); this.dxr.Camera = void 0; this.uxr = void 0);
            this.Cxr = 0;
            this.ClearRemovedSceneCamera()
        };
        this.MEu = (t, i) =>
        {
            TimerSystem_1.TimerSystem.Next(() =>
            {
                this.zQu = ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation
            })
        }
    }
    get dw0()
    {
        return this.cw0
    }
    get CineCamera()
    {
        return this.cxr.Top.Camera
    }
    get CurSceneSubCamera()
    {
        return this.cxr?.Top
    }
    get DefaultSceneSubCamera()
    {
        return this.dxr
    }
    OnCreate(t)
    {
        return this.cw0 = t, !0
    }
    OnInit()
    {
        return this.cxr = new PriorityQueue_1.PriorityQueue(SceneSubCamera.Compare);
        this.mxr = new Array;
        this.dxr = new SceneSubCamera;
        this.dxr.Camera = CameraController_1.CameraController.SpawnCineCamera();
        this.dxr.Type = 3;
        this.cxr.Push(this.dxr);
        this.uxr = this.dxr.Camera;
        this.zQu = 1, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ClearWorld; this.uMe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSwitchSelfCenteredMode; this.MEu);
        this.Ore(), !!this.uxr
    }
    Ore()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CameraModeChanged; this.OnModeChanged) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CameraModeChanged; this.OnModeChanged)
    }
    kre()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CameraModeChanged; this.OnModeChanged) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CameraModeChanged; this.OnModeChanged)
    }
    OnClear()
    {
        return this.uxr && (ActorSystem_1.ActorSystem.Put("SceneCameraDisplayComponent.OnClear"; this.uxr); this.uxr = void 0);
        this.kre(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ClearWorld; this.uMe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSwitchSelfCenteredMode; this.MEu), !(this.cw0 = void 0)
    }
    OnChangeTimeDilation(t)
    {
        this.uxr?.IsValid() && (this.uxr.CustomTimeDilation = t)
    }
    GetUnBoundSceneCamera(t)
    {
        var i;
        if (!this.cxr.Empty) return this.dxr.IsBinding ? ((i = new SceneSubCamera).Camera = CameraController_1.CameraController.SpawnCineCamera(); i.Type = t; this.cxr.Push(i), i) : (this.gxr(); this.dxr.Type = t; this.dxr.IsBinding = !0; this.cxr.Update(this.dxr); this.dxr)
    }
    RemoveBoundSceneCamera(t)
    {
        !this.cxr.Empty && t && (t.IsBinding = !1; this.dxr === t ? (this.gxr(); this.cxr.Update(this.dxr)) : (this.cxr.Remove(t); this.mxr.push(t); this.IsIdle() && this.dxr.CopyData(t)))
    }
    IsIdle()
    {
        return !this.cxr.Empty && this.cxr.Top === this.dxr && !this.dxr.IsBinding
    }
    ClearRemovedSceneCamera()
    {
        for (const t of this.mxr) t.Clear();
        this.mxr.length = 0
    }
    UpdateViewTarget(t, i)
    {
        void 0 !== t ? CameraController_1.CameraController.SetViewTarget(this.CurSceneSubCamera.Camera, "SceneCamera.UpdateViewTarget", t, 0, void 0, !0, !0; this.dw0.CameraName, i) : CameraController_1.CameraController.SetViewTarget(this.CurSceneSubCamera.Camera, "SceneCamera.UpdateViewTarget2"; this.CurSceneSubCamera.FadeIn; this.CurSceneSubCamera.FadeInFunc; this.CurSceneSubCamera.FadeInExp, !0, !0; this.dw0.CameraName, i; this.CurSceneSubCamera.FadeInCurve)
    }
    EnableExtraCameraAction()
    {
        this.EnablePerspectiveToOrthographicView()
    }
    EnablePerspectiveToOrthographicView(t = void 0)
    {
        this.CurSceneSubCamera.IsCameraAberrationEnable && this.CurSceneSubCamera.CameraAberrationView && this.CurSceneSubCamera.CameraAberrationView.EnablePerspectiveToOrthographicView(this.CurSceneSubCamera.Camera, t)
    }
    EnableOrthographicToPerspectiveView(t = void 0)
    {
        this.CurSceneSubCamera.IsCameraAberrationEnable && this.CurSceneSubCamera.CameraAberrationView ? (this.CurSceneSubCamera.IsCameraAberrationEnable = !1; this.CurSceneSubCamera.CameraAberrationView.EnableOrthographicToPerspectiveToView(this.CurSceneSubCamera.Camera, t)) : t?.()
    }
    OnAfterTick(t)
    {
        t = t * MathUtils_1.MathUtils.MillisecondToSecond * this.zQu;
        this.CurSceneSubCamera?.CameraAberrationView && this.CurSceneSubCamera.CameraAberrationView.Update(t)
    }
    gxr()
    {
        this.dxr.IsBinding = !1;
        var t = this.dxr.Camera;
        t?.IsValid() && (t.CameraComponent.bConstrainAspectRatio = !1);
        this.dxr.Type = 3;
        this.dxr.IsKeepUi = !0;
        this.dxr.CanAcceptInput = !1;
        this.dxr.FixInputData = void 0;
        this.dxr.FollowConfig = void 0
    }
    SetUiActive(t)
    {
        t ? 0 < this.Cxr && this.Cxr-- : this.Cxr++, 0 !== this.Cxr && t || 1 < this.Cxr && !t || (UiLayer_1.UiLayer.SetLayerActive(UiLayerType_1.ELayerType.Pop, t), UiLayer_1.UiLayer.SetLayerActive(UiLayerType_1.ELayerType.Float, t), t ? (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(2), ModelManager_1.ModelManager.InputDistributeModel.RemoveInputDistributeTag(InputDistributeDefine_1.inputDistributeTagDefine.BlockAllInputTag), InputDistributeController_1.InputDistributeController.RefreshInputTag(), UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag("SceneCameraDisplayComponent.SetUiActive")) : (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(2), ModelManager_1.ModelManager.InputDistributeModel.SetInputDistributeTag(InputDistributeDefine_1.inputDistributeTagDefine.BlockAllInputTag), UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag("SceneCameraDisplayComponent.SetUiActive")))
    }
    OnEnd()
    {
        return this.zQu = 1, !0
    }
};
SceneCameraDisplayComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(7)], SceneCameraDisplayComponent);
exports.SceneCameraDisplayComponent = SceneCameraDisplayComponent;
//# sourceMappingURL=SceneCameraDisplayComponent.js.map
