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
        a = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(a);
        a && (a.FightCamera.LogicComponent.SetPawn(e), a.SequenceCamera.PlayerComponent.SetPawn(e))
    }
    static LUv()
    {
        if (!(0 < CameraController.wUv.size))
        {
            for (const a of separateCameraDisabledVars)
            {
                var e = UE.KismetSystemLibrary.GetConsoleVariableIntValue(a);
                CameraController.wUv.set(a, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[分屏相机]缓存帧生成CVar", [a, e]), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, a + " 0")
            }
            GameSettingsDeviceRender_1.GameSettingsDeviceRender.TemporaryDisableDLSSG("Separate_Camera")
        }
    }
    static bUv()
    {
        if (!(CameraController.wUv.size <= 0))
        {
            for (var [e, a] of CameraController.wUv) UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, e + " " + a);
            CameraController.wUv.clear(), GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelTemporaryDisableDLSSG("Separate_Camera"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[分屏相机]还原帧生成CVar")
        }
    }
    static InitSeparateCamera(e; a = Vector2D_1.Vector2D.Create(); r = Vector2D_1.Vector2D.Create(); t = !1; o = !1)
    {
        var l = ModelManager_1.ModelManager.CameraModel.CreateSeparateCameraModel(e);
        if (l) return e !== CameraModel_1.MAIN_CAMERA && CameraController.LUv(), o && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[分屏相机]初始化分屏");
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
        e && (i && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[分屏相机]开始调整分屏"); e.SetTargetViewInfo(a, r, t, o, l, () =>
        {
            i && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[分屏相机]副屏调整结束"), n?.()
        }))
    }
    static DestroySeparateCameraModel(e; a = 0; r = Vector2D_1.Vector2D.Create(); t = Vector2D_1.Vector2D.Create(); o = !1; l = void 0; n = () =>
    {})
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[分屏相机]开始离开分屏", ["cameraName", e]);
        this.FadeSeparateCamera(e, a, r, t, o, l, () =>
        {
            ModelManager_1.ModelManager.CameraModel.DestroySeparateCameraModel(e), ModelManager_1.ModelManager.CameraModel.HasSeparateCamera() || CameraController.bUv(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[分屏相机]结束离开分屏", ["cameraName", e]), n?.()
        })
    }
    static SetViewTarget(e, a; r = 0; t = 0; o = 0, l, n; i = CameraModel_1.MAIN_CAMERA, C)
    {
        if (e?.IsValid())
        {
            var m = this.GetPlayerController();
            if (m)
            {
                m.bShouldPerformFullTickWhenPaused = !0;
                m = this.GetPlayerCameraManager(i);
                if (m?.IsValid())
                {
                    const s = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(i);
                    s && (s.CurrentCameraActor = e; s.CurrentCameraComponent = e.GetComponentByClass(UE.CameraComponent.StaticClass()), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "绑定相机 SetViewTarget", ["name";
e.GetName()], ["blendTime", r], ["reason", a]); CameraController.ViewTargetTransitionParams.BlendTime = CameraUtility_1.CameraUtility.CharacterMovementBaseIsMoving() ? 0 : r; CameraController.ViewTargetTransitionParams.BlendFunction = t; CameraController.ViewTargetTransitionParams.BlendExp = o; CameraController.ViewTargetTransitionParams.bLockOutgoing = l ?? !1; CameraController.ViewTargetTransitionParams.bKuroEnableBlend = n ?? !1, m.ResetViewTarget(e, CameraController.ViewTargetTransitionParams); s.CurrentCameraComponent.bEnableScissorOffCenter = s.IsEnableScissorOffsetCenter(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CameraViewTargetChanged, CameraUtility_1.CameraUtility.CharacterMovementBaseIsMoving() ? 0 : r, i), 0 < r ? (s.IsInCameraModeBlending = !0, TimerSystem_1.TimerSystem.Delay(() =>
                    {
                        s.IsInCameraModeBlending = !1, C && C()
                    }, r * SECOND_TO_MILLISECOND)) : (s.IsInCameraModeBlending = !1, C && C()))
                }
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 6, "Camera not valid")
    }
    static ResetViewTarget(e = 0; a = 0; r = 0; t = CameraModel_1.MAIN_CAMERA)
    {
        var o = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(t);
        o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 57, "绑定相机 ResetViewTarget", ["name", o.CurrentCameraActor.GetName()], ["cameraName", t]); CameraController.ViewTargetTransitionParams.BlendTime = e; CameraController.ViewTargetTransitionParams.BlendFunction = a; CameraController.ViewTargetTransitionParams.BlendExp = r; CameraController.ViewTargetTransitionParams.bLockOutgoing = !0; CameraController.ViewTargetTransitionParams.bKuroEnableBlend = !0, o.PlayerCameraManager.ResetViewTarget(o.CurrentCameraActor, CameraController.ViewTargetTransitionParams); o.CurrentCameraComponent.bEnableScissorOffCenter = o.IsEnableScissorOffsetCenter())
    }
    static OnTick(e)
    {
        this.TL0(e);
        this.UUo();
        this.RL0()
    }
    static EnterCameraMode(e; a = 0; r = 0; t = 0; o = () =>
    {}; l = !1; n = CameraModel_1.MAIN_CAMERA)
    {
        if (this.wbv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraMode]EnterCameraMode", ["mode", e], ["blendTime", a], ["blendFunction", r], ["blendExp", t], ["bMustCallback", l], ["cameraName", n]); this.bbv) return this.Pbv(!0, e, a, r, t, o, l, n);
        let i = !(this.bbv = !0);
        try
        {
            i = this.Abv(e, a, r, t, o, l, n)
        }
        finally
        {
            this.bbv = !1
        }
        return this.Ubv(), i
    }
    static Abv(e, a, r, t, o, l, n)
    {
        var i;
        return 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[CameraMode]战斗镜头不应主动切换，应由其他镜头退出时被动切换", ["cameraName", n]), !1) : !!(i = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(n)) && (i.EnableMode(e), i.IsInHigherMode(e) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 57, "[CameraMode]意图进入较低优先级的镜头", ["CurrentMode", i.CameraMode], ["NewMode", e], ["Index", n]), l && o && o(), !1) : this.uhe(e, a, r, t, o, n))
    }
    static ExitCameraMode(e; a = 0; r = 0; t = 0; o = () =>
    {}; l = CameraModel_1.MAIN_CAMERA)
    {
        if (this.wbv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraMode]ExitCameraMode", ["mode", e], ["blendTime", a], ["blendFunction", r], ["blendExp", t], ["cameraName", l]); this.bbv) return this.Pbv(!1, e, a, r, t, o, !0, l);
        let n = !(this.bbv = !0);
        try
        {
            n = this.Dbv(e, a, r, t, o, l)
        }
        finally
        {
            this.bbv = !1
        }
        return this.Ubv(), n
    }
    static Dbv(e, a, r, t, o, l)
    {
        var n = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(l);
        return !!n && (0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 14, "战斗镜头不应主动切换，应由其他镜头退出时被动切换"), !1) : (n.DisableMode(e); this.uhe(n.GetNextMode(), a, r, t, o, l)))
    }
    static Pbv(e, a, r, t, o, l, n, i)
    {
        return this.xbv.length >= this.Bbv ? (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[CameraMode]镜头模式切换嵌套请求过多，疑似循环调用，丢弃本次请求", ["IsEnter", e], ["Mode", a], ["CameraName", i]), !1) : (this.wbv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraMode]PushPendingCameraModeRequest 镜头模式切换产生嵌套，加入队列待当前切换完成后执行", ["IsEnter", e], ["mode", a], ["blendTime", r], ["blendFunction", t], ["blendExp", o], ["bMustCallback", n], ["cameraName", i]); this.xbv.push(
        {
            IsEnter: e,
            Mode: a,
            BlendTime: r,
            BlendFunction: t,
            BlendExp: o,
            Callback: l,
            MustCallback: n,
            CameraName: i
        }), !0)
    }
    static Ubv()
    {
        if (!this.kbv)
        {
            this.kbv = !0;
            try
            {
                this.wbv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraMode]PushPendingCameraModeRequest 开始处理等待");
                let e = 0;
                for (; 0 < this.xbv.length;)
                {
                    if (++e > this.Bbv) return Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "[CameraMode]DrainPendingCameraModeRequests 镜头模式切换产生循环调用，丢弃剩余请求", ["Remaining";
this.xbv.length]), void(this.xbv.length = 0);
                    var a = this.xbv.shift();
                    this.wbv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraMode]PushPendingCameraModeRequest 处理", ["index", e - 1], ["isEnter", a.IsEnter], ["Mode", a.Mode], ["isEnter", a.IsEnter], ["BlendTime", a.BlendTime], ["BlendFunction", a.BlendFunction], ["BlendExp", a.BlendExp], ["MustCallback", a.MustCallback], ["CameraName", a.CameraName]), a.IsEnter ? this.EnterCameraMode(a.Mode, a.BlendTime, a.BlendFunction, a.BlendExp, a.Callback, a.MustCallback, a.CameraName) : this.ExitCameraMode(a.Mode, a.BlendTime, a.BlendFunction, a.BlendExp, a.Callback, a.CameraName)
                }
            }
            finally
            {
                this.wbv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraMode]PushPendingCameraModeRequest 结束处理等待");
                this.kbv = !1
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
    {}; l = CameraModel_1.MAIN_CAMERA)
    {
        var n = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(l);
        if (!n) return !1;
        if (n.CameraMode === e) return !1;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraMode]CameraManager.SwitchCameraMode:切换镜头模式", ["mode", e]);
        n.SetCameraMode(e);
        let i = void 0;
        switch (1 !== e && 3 !== e || Global_1.Global.CharacterCameraManager.StopAllCameraShakes(), e)
        {
            case 0:
                i = n.FightCamera.DisplayComponent.CameraActor;
                break;
            case 1:
                i = n.SequenceCamera.DisplayComponent.CineCamera;
                break;
            case 2:
                i = n.WidgetCamera.DisplayComponent.CineCamera;
                break;
            case 3:
                i = n.SceneCamera.DisplayComponent.CineCamera;
                break;
            case 4:
                i = n.OrbitalCamera.DisplayComponent.CineCamera;
                break;
            case 5:
                i = n.FreeCamera.DisplayComponent.CameraActor;
                break;
            default:
                return Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57, "CameraManager.SwitchCameraMode: 错误的镜头模式 ", ["mode", e]), !1
        }
        a *= ModelManager_1.ModelManager.CharacterModel.SelfCenteredTimeDilation;
        return this.SetViewTarget(i, "SwitchMode", a, r, t, !0, !0, l, o), !0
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
        if (this.wbv && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraMode]ReturnLockOnCameraMode", ["blendTime", e], ["blendFunction", a], ["blendExp", r], ["cameraName", o]); this.bbv) return this.Pbv(!0, 0, e, a, r, t, !0, o);
        let l = !(this.bbv = !0);
        try
        {
            l = this.ReturnLockOnCameraModeInternal(e, a, r, t, o)
        }
        finally
        {
            this.bbv = !1
        }
        return this.Ubv(), l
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
    static TL0(a)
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
    static RL0()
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
        CameraController.ViewTargetTransitionParams.bKuroEnableBlend = !1, CameraController.ViewTargetTransitionParams
    }
    static RestoreSeparateCamera(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[分屏相机]RestoreSeparateCamera", ["reason", e]), CameraController.InitSeparateCamera(CameraModel_1.MAIN_CAMERA, Vector2D_1.Vector2D.Create(0, 0), Vector2D_1.Vector2D.Create(1, 1), !1, !0), ModelManager_1.ModelManager.CameraModel.ModelIterator(e =>
        {
            ModelManager_1.ModelManager.CameraModel.DestroySeparateCameraModel(e.CameraName)
        }), CameraController.bUv()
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
CameraController.wbv = !0;
CameraController.wUv = new Map;
CameraController.bbv = !1;
CameraController.xbv = [];
CameraController.Bbv = 5;
CameraController.kbv = !1;
CameraController.xie = (e, a) =>
{
    a?.Valid && (a = a.Entity.GetComponent(222))?.Valid && a.RemoveTagAddOrRemoveListener(constrainAspectRatioGameplayTag, CameraController.cml), e?.Valid && (a = e.Entity.GetComponent(222))?.Valid && (a.AddTagAddOrRemoveListener(constrainAspectRatioGameplayTag, CameraController.cml), CameraController.uml(a.HasTag(constrainAspectRatioGameplayTag)))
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
