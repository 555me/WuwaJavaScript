"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CameraController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
ActorSystem_1 = require("../../Core/Actor/ActorSystem");
Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
ControllerBase_1 = require("../../Core/Framework/ControllerBase");
TimerSystem_1 = require("../../Core/Timer/TimerSystem");
Vector2D_1 = require("../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../Core/Utils/MathUtils");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
GameSettingsDeviceRender_1 = require("../GameSettings/GameSettingsDeviceRender");
Global_1 = require("../Global");
GlobalData_1 = require("../GlobalData");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
CameraModel_1 = require("./CameraModel");
CameraUtility_1 = require("./CameraUtility");
SECOND_TO_MILLISECOND = 1e3;
CONSTRAIN_ASPECT_RATIO = 1.76;
constrainAspectRatioGameplayTag = 1831918996;
separateCameraDisabledVars = ["r.NGX.DLSS.Enable", "r.Streamline.DLSSG.Enable", "r.FidelityFX.FSR3.Enabled", "r.FidelityFX.FI.Enabled", "r.Xess.Enabled", "r.XeFG.Enabled", "r.VolumetricCloud.MinMaxDepth"];
class CameraController extends ControllerBase_1.ControllerBase
{
    static get MainModel()
    {
        return ModelManager_1.ModelManager.CameraModel.MainModel
    }
    static OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, CameraController.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BeforeLoadMap, CameraController.SMe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AfterLoadMap, CameraController.yMe), super.OnInit()
    }
    static OnPossess(e; a = CameraModel_1.MAIN_CAMERA)
    {
        var r = ModelManager_1.ModelManager.CameraModel;
        r && (r = r.GetSeparateCameraModel(a)) && (r.FightCamera?.LogicComponent.SetPawn(e), r.SequenceCamera?.PlayerComponent.SetPawn(e))
    }
    static CSy()
    {
        if (!(0 < CameraController.pSy.size))
        {
            for (const a of separateCameraDisabledVars)
            {
                var e = UE.KismetSystemLibrary.GetConsoleVariableIntValue(a);
                CameraController.pSy.set(a, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[分屏相机]缓存帧生成CVar", [a, e]), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, a + " 0")
            }
            GameSettingsDeviceRender_1.GameSettingsDeviceRender.TemporaryDisableDLSSG("Separate_Camera")
        }
    }
    static vSy()
    {
        if (!(CameraController.pSy.size <= 0))
        {
            for (var [e, a] of CameraController.pSy) UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, e + " " + a);
            CameraController.pSy.clear(), GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelTemporaryDisableDLSSG("Separate_Camera"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[分屏相机]还原帧生成CVar")
        }
    }
    static InitSeparateCamera(e; a = Vector2D_1.Vector2D.Create(); r = Vector2D_1.Vector2D.Create(); t = !1; o = !1)
    {
        var l = ModelManager_1.ModelManager.CameraModel.CreateSeparateCameraModel(e);
        if (l) return e !== CameraModel_1.MAIN_CAMERA && CameraController.CSy(), o && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[分屏相机]初始化分屏");
        l.SetViewInfo(a, r, t), l
    }
    static GetSeparateCameraModel(e)
    {
        return ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(e)
    }
    static FadeSeparateCamera(e, a; r = Vector2D_1.Vector2D.Create(); t = Vector2D_1.Vector2D.Create(); o = !1; l = void 0; n = () =>
    {}; i = !1)
    {
        e = ModelManager_1.ModelManager.CameraModel.CreateSeparateCameraModel(e);
        e && (i && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[分屏相机]开始调整分屏"); e.SetTargetViewInfo(a, r, t, o, l, () =>
        {
            i && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[分屏相机]副屏调整结束"), n?.()
        }))
    }
    static DestroySeparateCameraModel(e; a = 0; r = Vector2D_1.Vector2D.Create(); t = Vector2D_1.Vector2D.Create(); o = !1; l = void 0; n = () =>
    {})
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[分屏相机]开始离开分屏", ["cameraName", e]);
        this.FadeSeparateCamera(e, a, r, t, o, l, () =>
        {
            ModelManager_1.ModelManager.CameraModel.DestroySeparateCameraModel(e), ModelManager_1.ModelManager.CameraModel.HasSeparateCamera() || CameraController.vSy(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[分屏相机]结束离开分屏", ["cameraName", e]), n?.()
        })
    }
    static DetachSeparateCameraModel(e)
    {
        return ModelManager_1.ModelManager.CameraModel.DetachSeparateCameraModel(e)
    }
    static DestroyDetachedSeparateCameraModel(e)
    {
        e.Clear();
        e = ModelManager_1.ModelManager.CameraModel;
        e && !e.HasSeparateCamera() && CameraController.vSy()
    }
    static DestroySeparateCameraModelImmediately(e)
    {
        e === CameraModel_1.MAIN_CAMERA || (ModelManager_1.ModelManager.CameraModel.DestroySeparateCameraModel(e), ModelManager_1.ModelManager.CameraModel.HasSeparateCamera()) || CameraController.vSy()
    }
    static SetViewTarget(e, a; r = 0; t = 0; o = 0, l, n; i = CameraModel_1.MAIN_CAMERA, C, m)
    {
        if (e?.IsValid())
        {
            var s = this.GetPlayerController();
            if (s)
            {
                s.bShouldPerformFullTickWhenPaused = !0;
                s = this.GetPlayerCameraManager(i);
                if (s?.IsValid())
                {
                    const _ = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(i);
                    _ && (_.CurrentCameraActor = e; _.CurrentCameraComponent = e.GetComponentByClass(UE.CameraComponent.StaticClass()), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "绑定相机 SetViewTarget", ["name";
e.GetName()], ["blendTime", r], ["reason", a]); CameraController.ViewTargetTransitionParams.BlendTime = CameraUtility_1.CameraUtility.CharacterMovementBaseIsMoving() ? 0 : r; CameraController.ViewTargetTransitionParams.BlendFunction = t; CameraController.ViewTargetTransitionParams.BlendExp = o; CameraController.ViewTargetTransitionParams.bLockOutgoing = l ?? !1; CameraController.ViewTargetTransitionParams.bKuroEnableBlend = n ?? !1; CameraController.ViewTargetTransitionParams.BlendCurve = m, s.ResetViewTarget(e, CameraController.ViewTargetTransitionParams); _.CurrentCameraComponent.bEnableScissorOffCenter = _.IsEnableScissorOffsetCenter(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CameraViewTargetChanged, CameraUtility_1.CameraUtility.CharacterMovementBaseIsMoving() ? 0 : r, i), 0 < r ? (_.IsInCameraModeBlending = !0, TimerSystem_1.TimerSystem.Delay(() =>
                    {
                        _.IsInCameraModeBlending = !1, C && C()
                    }, r * SECOND_TO_MILLISECOND)) : (_.IsInCameraModeBlending = !1, C && C()))
                }
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 6, "Camera not valid")
    }
    static ResetViewTarget(e = 0; a = 0; r = 0; t = CameraModel_1.MAIN_CAMERA, o)
    {
        var l = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(t);
        l && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 58, "绑定相机 ResetViewTarget", ["name", l.CurrentCameraActor.GetName()], ["cameraName", t]); CameraController.ViewTargetTransitionParams.BlendTime = e; CameraController.ViewTargetTransitionParams.BlendFunction = a; CameraController.ViewTargetTransitionParams.BlendExp = r; CameraController.ViewTargetTransitionParams.bLockOutgoing = !0; CameraController.ViewTargetTransitionParams.bKuroEnableBlend = !0; CameraController.ViewTargetTransitionParams.BlendCurve = o, l.PlayerCameraManager.ResetViewTarget(l.CurrentCameraActor, CameraController.ViewTargetTransitionParams); l.CurrentCameraComponent.bEnableScissorOffCenter = l.IsEnableScissorOffsetCenter())
    }
    static OnTick(e)
    {
        this.rw0(e);
        this.UUo();
        this.ow0()
    }
    static EnterCameraMode(e; a = 0; r = 0; t = 0; o = () =>
    {}; l = !1; n = CameraModel_1.MAIN_CAMERA; i = void 0)
    {
        if (this.nYv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[CameraMode]EnterCameraMode", ["mode", e], ["blendTime", a], ["blendFunction", r], ["blendExp", t], ["bMustCallback", l], ["cameraName", n]); this.sYv) return this.aYv(!0, e, a, r, t, o, l, n, i);
        let C = !(this.sYv = !0);
        try
        {
            C = this.hYv(e, a, r, t, o, l, n, i)
        }
        finally
        {
            this.sYv = !1
        }
        return this.lYv(), C
    }
    static hYv(e, a, r, t, o, l, n, i)
    {
        var C;
        return 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "[CameraMode]战斗镜头不应主动切换，应由其他镜头退出时被动切换", ["cameraName", n]), !1) : !!(C = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(n)) && (C.EnableMode(e), C.IsInHigherMode(e) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 58, "[CameraMode]意图进入较低优先级的镜头", ["CurrentMode", C.CameraMode], ["NewMode", e], ["Index", n]), l && o && o(), !1) : this.uhe(e, a, r, t, o, n, i))
    }
    static ExitCameraMode(e; a = 0; r = 0; t = 0; o = () =>
    {}; l = CameraModel_1.MAIN_CAMERA; n = void 0)
    {
        if (this.nYv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[CameraMode]ExitCameraMode", ["mode", e], ["blendTime", a], ["blendFunction", r], ["blendExp", t], ["cameraName", l]); this.sYv) return this.aYv(!1, e, a, r, t, o, !0, l, n);
        let i = !(this.sYv = !0);
        try
        {
            i = this._Yv(e, a, r, t, o, l, n)
        }
        finally
        {
            this.sYv = !1
        }
        return this.lYv(), i
    }
    static _Yv(e, a, r, t, o, l, n)
    {
        var i = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(l);
        return !!i && (0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 14, "战斗镜头不应主动切换，应由其他镜头退出时被动切换"), !1) : (i.DisableMode(e); this.uhe(i.GetNextMode(), a, r, t, o, l, n)))
    }
    static aYv(e, a, r, t, o, l, n, i, C)
    {
        return this.uYv.length >= this.cYv ? (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "[CameraMode]镜头模式切换嵌套请求过多，疑似循环调用，丢弃本次请求", ["IsEnter", e], ["Mode", a], ["CameraName", i]), !1) : (this.nYv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[CameraMode]PushPendingCameraModeRequest 镜头模式切换产生嵌套，加入队列待当前切换完成后执行", ["IsEnter", e], ["mode", a], ["blendTime", r], ["blendFunction", t], ["blendExp", o], ["bMustCallback", n], ["cameraName", i]); this.uYv.push(
        {
            IsEnter: e,
            Mode: a,
            BlendTime: r,
            BlendFunction: t,
            BlendExp: o,
            Callback: l,
            MustCallback: n,
            CameraName: i,
            BlendCurve: C
        }), !0)
    }
    static lYv()
    {
        if (!this.dYv)
        {
            this.dYv = !0;
            try
            {
                this.nYv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[CameraMode]PushPendingCameraModeRequest 开始处理等待");
                let e = 0;
                for (; 0 < this.uYv.length;)
                {
                    if (++e > this.cYv) return Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "[CameraMode]DrainPendingCameraModeRequests 镜头模式切换产生循环调用，丢弃剩余请求", ["Remaining";
this.uYv.length]), void(this.uYv.length = 0);
                    var a = this.uYv.shift();
                    this.nYv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[CameraMode]PushPendingCameraModeRequest 处理", ["index", e - 1], ["isEnter", a.IsEnter], ["Mode", a.Mode], ["isEnter", a.IsEnter], ["BlendTime", a.BlendTime], ["BlendFunction", a.BlendFunction], ["BlendExp", a.BlendExp], ["MustCallback", a.MustCallback], ["CameraName", a.CameraName]), a.IsEnter ? this.EnterCameraMode(a.Mode, a.BlendTime, a.BlendFunction, a.BlendExp, a.Callback, a.MustCallback, a.CameraName, a.BlendCurve) : this.ExitCameraMode(a.Mode, a.BlendTime, a.BlendFunction, a.BlendExp, a.Callback, a.CameraName, a.BlendCurve)
                }
            }
            finally
            {
                this.nYv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[CameraMode]PushPendingCameraModeRequest 结束处理等待");
                this.dYv = !1
            }
        }
    }
    static GetCameraRotation(e; a = CameraModel_1.MAIN_CAMERA)
    {
        e.Reset();
        var r;
        a = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(a);
        return a && (r = a.FightCamera?.LogicComponent; 0 === a.CameraMode && !a.IsInCameraModeBlending && r ? e.FromUeRotator(r.CameraRotation) : e.FromUeRotator(a.PlayerCameraManager.GetCameraRotation())), e
    }
    static uhe(e; a = 0; r = 0; t = 0; o = () =>
    {}; l = CameraModel_1.MAIN_CAMERA; n = void 0)
    {
        var i = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(l);
        if (!i) return !1;
        if (i.CameraMode === e) return !1;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[CameraMode]CameraManager.SwitchCameraMode:切换镜头模式", ["mode", e]);
        i.SetCameraMode(e);
        let C = void 0;
        switch (1 !== e && 3 !== e || Global_1.Global.CharacterCameraManager.StopAllCameraShakes(), e)
        {
            case 0:
                C = i.FightCamera.DisplayComponent.CameraActor;
                break;
            case 1:
                C = i.SequenceCamera.DisplayComponent.CineCamera;
                break;
            case 2:
                C = i.WidgetCamera.DisplayComponent.CineCamera;
                break;
            case 3:
                C = i.SceneCamera.DisplayComponent.CineCamera;
                break;
            case 4:
                C = i.OrbitalCamera.DisplayComponent.CineCamera;
                break;
            case 5:
                C = i.FreeCamera.DisplayComponent.CameraActor;
                break;
            default:
                return Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "CameraManager.SwitchCameraMode: 错误的镜头模式 ", ["mode", e]), !1
        }
        a *= ModelManager_1.ModelManager.CharacterModel.SelfCenteredTimeDilation;
        return this.SetViewTarget(C, "SwitchMode", a, r, t, !0, !0, l, o, n), !0
    }
    static RefreshSequenceCamera(e = CameraModel_1.MAIN_CAMERA)
    {
        var a = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(e);
        a && 1 === a.CameraMode && this.SetViewTarget(a.SequenceCamera.DisplayComponent.CineCamera, "RefreshMode", 0, 0, 0, !1, !1, e)
    }
    static EnterDialogueMode(e; a = !1; r = void 0; t = void 0; o = CameraModel_1.MAIN_CAMERA)
    {
        o = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(o);
        o && o.FightCamera.LogicComponent.EnterSequenceDialogue(e, a, r, t)
    }
    static ExitDialogMode(e = CameraModel_1.MAIN_CAMERA)
    {
        e = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(e);
        e && e.FightCamera.LogicComponent.ExitSequenceDialogue()
    }
    static EnterCameraExplore(e, a, r, t, o, l, n; i = CameraModel_1.MAIN_CAMERA)
    {
        i = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(i);
        i && i.FightCamera.LogicComponent.EnterCameraExplore(e, a, r, t, o, l, n)
    }
    static ExitCameraExplore(e; a = CameraModel_1.MAIN_CAMERA)
    {
        a = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(a);
        a && a.FightCamera.LogicComponent.ExitCameraExplore(e)
    }
    static SpawnCameraActor()
    {
        var e = this.SpawnActor(UE.CameraActor.StaticClass());
        return e.CameraComponent.bConstrainAspectRatio = !1, e
    }
    static SetInputEnable(e, a; r = CameraModel_1.MAIN_CAMERA)
    {
        r = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(r);
        r && r.FightCamera.LogicComponent.CameraInputController.SetInputEnable(e, a)
    }
    static SpawnCineCamera()
    {
        return this.SpawnActor(UE.BP_CineCamera_C.StaticClass())
    }
    static SpawnActor(e)
    {
        return ActorSystem_1.ActorSystem.Get(e, MathUtils_1.MathUtils.DefaultTransformDouble)
    }
    static GetCharacter()
    {
        return Global_1.Global.BaseCharacter
    }
    static GetPlayerController()
    {
        return Global_1.Global.CharacterController
    }
    static GetCameraConfigs(e = void 0)
    {
        var a = (0, puerts_1.$ref)(UE.NewArray(UE.SCamera_Setting));
        return UE.BPL_CameraUtility_C.DtGetCameraConfigs(a, e, GlobalData_1.GlobalData.World), (0, puerts_1.$unref)(a)
    }
    static GetCameraConfigList(e = void 0)
    {
        var a = (0, puerts_1.$ref)(UE.NewArray(UE.SCameraConfig));
        return UE.BPL_CameraUtility_C.DtGetCameraConfigList(a, e, GlobalData_1.GlobalData.World), (0, puerts_1.$unref)(a)
    }
    static GetMainPlayerCameraManager()
    {
        return Global_1.Global.CharacterCameraManager
    }
    static GetPlayerCameraManager(e = CameraModel_1.MAIN_CAMERA)
    {
        return ModelManager_1.ModelManager.CameraModel?.GetSeparateCameraModel(e)?.PlayerCameraManager
    }
    static SetTimeDilation(e; a = CameraModel_1.MAIN_CAMERA)
    {
        a = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(a);
        a && (a.FightCamera.SetTimeDilation(e), a.SequenceCamera.SetTimeDilation(e), a.WidgetCamera.SetTimeDilation(e), a.OrbitalCamera.SetTimeDilation(e), a.FreeCamera?.SetTimeDilation(e); Global_1.Global.CharacterCameraManager.CameraModifyCustomTimeDilation = e)
    }
    static PlayWorldCameraShake(e, a, r, t, o, l; n = CameraModel_1.MAIN_CAMERA)
    {
        var i = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(n);
        !i || this.IsSettlementCamera(n) || this.IsSequenceCameraInCinematic(n) || (0 < i.ShakeModify && UE.GameplayStatics.D_PlayWorldCameraShakeWithModifier(GlobalData_1.GlobalData.World, e, a, r, t, o, l, i.ShakeModify, ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation); this.PlayForceFeedbackFromCameraShake(e))
    }
    static PlayCameraShake(e; a = void 0; r = void 0; t = void 0; o = !1; l = !1; n = CameraModel_1.MAIN_CAMERA)
    {
        var i = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(n);
        return !i || !Global_1.Global.CharacterCameraManager?.IsValid() || this.IsSettlementCamera(n) || this.IsSequenceCameraInCinematic(n) ? -1 : (n = Global_1.Global.CharacterCameraManager.StartCameraShake(e, a, r, t, ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation), o && this.PlayForceFeedbackFromCameraShake(e), l && n && i.CameraShakeMap.set(++i.CameraShakeInstanceId, n), i.CameraShakeInstanceId)
    }
    static StopCameraShake(e; a = !1; r = CameraModel_1.MAIN_CAMERA)
    {
        var t;
        o = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(r);
        o && o?.CameraShakeMap.has(e) && Global_1.Global.CharacterCameraManager?.IsValid() && (t = o.CameraShakeMap.get(e), o.CameraShakeMap.delete(e), t?.IsValid()) && (Global_1.Global.CharacterCameraManager.StopCameraShake(t, !0), a) && this.StopForceFeedbackFromCameraShake(t.GetClass(), r)
    }
    static PlayForceFeedbackFromCameraShake(e; a = CameraModel_1.MAIN_CAMERA)
    {
        Info_1.Info.IsInGamepad() && e?.IsChildOf(UE.BP_CameraShakeAndForceFeedback_C.StaticClass()) && (e = UE.KuroStaticLibrary.GetDefaultObject(e).ForceFeedbackEffect) && Global_1.Global.CharacterController && ControllerHolder_1.ControllerHolder.GamepadController.PlayKuroForceFeedback(e, void 0, !1, !1, !1, "CameraController")
    }
    static StopForceFeedbackFromCameraShake(e; a = CameraModel_1.MAIN_CAMERA)
    {
        Info_1.Info.IsInGamepad() && e?.IsChildOf(UE.BP_CameraShakeAndForceFeedback_C.StaticClass()) && (e = UE.KuroStaticLibrary.GetDefaultObject(e).ForceFeedbackEffect) && Global_1.Global.CharacterController && ControllerHolder_1.ControllerHolder.GamepadController.StopKuroForceFeedback(e, void 0)
    }
    static LoadCharacterCameraConfig(a)
    {
        ModelManager_1.ModelManager.CameraModel.ModelIterator(e =>
        {
            e.FightCamera.LogicComponent.CameraConfigController.LoadCharacterConfig(a)
        })
    }
    static UnloadCharacterCameraConfig(a; e = CameraModel_1.MAIN_CAMERA)
    {
        ModelManager_1.ModelManager.CameraModel.ModelIterator(e =>
        {
            e.FightCamera.LogicComponent.CameraConfigController.UnloadCharacterConfig(a)
        })
    }
    static ReturnLockOnCameraMode(e = 0; a = 0; r = 0; t = () =>
    {}; o = CameraModel_1.MAIN_CAMERA)
    {
        if (this.nYv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[CameraMode]ReturnLockOnCameraMode", ["blendTime", e], ["blendFunction", a], ["blendExp", r], ["cameraName", o]); this.sYv) return this.aYv(!0, 0, e, a, r, t, !0, o, void 0);
        let l = !(this.sYv = !0);
        try
        {
            l = this.ReturnLockOnCameraModeInternal(e, a, r, t, o)
        }
        finally
        {
            this.sYv = !1
        }
        return this.lYv(), l
    }
    static ReturnLockOnCameraModeInternal(e = 0; a = 0; r = 0; t = () =>
    {}; o = CameraModel_1.MAIN_CAMERA)
    {
        var l = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(o);
        if (!l) return !1;
        if (0 === l.CameraMode) return !1;
        let n = l.CameraMode;
        for (; 0 !== n;) l.DisableMode(n);
        n = l.GetNextMode();
        return this.uhe(n, e, a, r, t, o)
    }
    static IsSequenceCameraInCinematic(e = CameraModel_1.MAIN_CAMERA)
    {
        e = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(e)?.SequenceCamera?.GetComponent(10);
        return !!e?.Valid && e.GetIsInCinematic()
    }
    static rw0(a)
    {
        ModelManager_1.ModelManager.CameraModel.HasSeparateCamera() && ModelManager_1.ModelManager.CameraModel.ModelIterator(e =>
        {
            e.UpdateCameraLayout(a)
        })
    }
    static UUo()
    {
        ModelManager_1.ModelManager.CameraModel.ModelIterator(e =>
        {
            e.CurrentCameraActor?.IsValid() && (e.CameraLocation.FromUeVector(e.CurrentCameraActor.D_K2_GetActorLocation()), e.CameraRotator.DeepCopy(e.CurrentCameraActor.K2_GetActorRotation()); e.CameraTransform = e.CurrentCameraActor.D_GetTransform())
        })
    }
    static ow0()
    {
        ModelManager_1.ModelManager.CameraModel.ModelIterator(e =>
        {
            e?.UpdateCameraDitherRadius()
        })
    }
    static IsSettlementCamera(e = CameraModel_1.MAIN_CAMERA)
    {
        e = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(e);
        return !!e?.FightCamera?.LogicComponent?.SettlementCamera && (e.FightCamera.LogicComponent.SettlementCamera.IsPlayingSettlementCamera() ?? !1)
    }
    static StopAllCameraShakes()
    {
        Global_1.Global.CharacterCameraManager.StopAllCameraShakes()
    }
    static SetHideHeadEnable(e, a; r = CameraModel_1.MAIN_CAMERA)
    {
        r = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(r);
        r && r.SetHideHeadEnabled(e, a)
    }
    static uml(e; a = CameraModel_1.MAIN_CAMERA)
    {
        var r, t;
        a = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(a);
        a && (a = a.FightCamera?.LogicComponent?.CameraActor)?.IsValid() && Global_1.Global.CharacterController && (a.CameraComponent.bConstrainAspectRatio === e || (r = (0, puerts_1.$ref)(0); t = (0, puerts_1.$ref)(0), Global_1.Global.CharacterController.GetViewportSize(r, t), (0, puerts_1.$unref)(r) / (0, puerts_1.$unref)(t) >= CONSTRAIN_ASPECT_RATIO) || (a.CameraComponent.bConstrainAspectRatio = e))
    }
    static GetDefaultViewTargetTransitionParams()
    {
        return CameraController.ViewTargetTransitionParams.BlendTime = 0;
        CameraController.ViewTargetTransitionParams.BlendFunction = 0;
        CameraController.ViewTargetTransitionParams.BlendExp = 0;
        CameraController.ViewTargetTransitionParams.bLockOutgoing = !1;
        CameraController.ViewTargetTransitionParams.bKuroEnableBlend = !1;
        CameraController.ViewTargetTransitionParams.BlendCurve = void 0, CameraController.ViewTargetTransitionParams
    }
    static RestoreSeparateCamera(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[分屏相机]RestoreSeparateCamera", ["reason", e]), CameraController.InitSeparateCamera(CameraModel_1.MAIN_CAMERA, Vector2D_1.Vector2D.Create(0, 0), Vector2D_1.Vector2D.Create(1, 1), !1, !0), ModelManager_1.ModelManager.CameraModel.ModelIterator(e =>
        {
            ModelManager_1.ModelManager.CameraModel.DestroySeparateCameraModel(e.CameraName)
        }), CameraController.vSy()
    }
    static OnLeaveLevel()
    {
        return CameraController.RestoreSeparateCamera("OnLeaveLevel"), !0
    }
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BeforeLoadMap, CameraController.SMe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AfterLoadMap, CameraController.yMe), super.OnClear()
    }
}(exports.CameraController = CameraController).ViewTargetTransitionParams = new UE.ViewTargetTransitionParams;
CameraController.nYv = !0;
CameraController.pSy = new Map;
CameraController.sYv = !1;
CameraController.uYv = [];
CameraController.cYv = 5;
CameraController.dYv = !1;
CameraController.xie = (e, a) =>
{
    a?.Valid && (a = a.Entity.GetComponent(227))?.Valid && a.RemoveTagAddOrRemoveListener(constrainAspectRatioGameplayTag, CameraController.cml), e?.Valid && (a = e.Entity.GetComponent(227))?.Valid && (a.AddTagAddOrRemoveListener(constrainAspectRatioGameplayTag, CameraController.cml), CameraController.uml(a.HasTag(constrainAspectRatioGameplayTag)))
};
CameraController.cml = (e, a) =>
{
    CameraController.uml(a)
};
CameraController.SMe = () =>
{
    var e = CameraController.GetPlayerCameraManager()?.AnimCameraActor;
    e?.IsValid() && ModelManager_1.ModelManager.SeamlessTravelModel.AddSeamlessTravelActor(e), CameraController.RestoreSeparateCamera("BeforeLoadMap")
};
CameraController.yMe = () =>
{
    var e = CameraController.GetPlayerCameraManager()?.AnimCameraActor;
    e?.IsValid() && ModelManager_1.ModelManager.SeamlessTravelModel.RemoveSeamlessTravelActor(e), CameraController.RestoreSeparateCamera("AfterLoadMap")
};
//# sourceMappingURL=CameraController.js.map
