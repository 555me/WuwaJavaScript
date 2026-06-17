"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CameraController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../Core/Actor/ActorSystem"),
    Info_1 = require("../../Core/Common/Info"),
    Log_1 = require("../../Core/Common/Log"),
    ControllerBase_1 = require("../../Core/Framework/ControllerBase"),
    TimerSystem_1 = require("../../Core/Timer/TimerSystem"),
    Vector2D_1 = require("../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    Global_1 = require("../Global"),
    GlobalData_1 = require("../GlobalData"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    CameraModel_1 = require("./CameraModel"),
    CameraUtility_1 = require("./CameraUtility"),
    SECOND_TO_MILLISECOND = 1e3,
    CONSTRAIN_ASPECT_RATIO = 1.76,
    constrainAspectRatioGameplayTag = 1831918996;
class CameraController extends ControllerBase_1.ControllerBase {
        static get MainModel() {
            return ModelManager_1.ModelManager.CameraModel.MainModel
        }
        static OnInit() {
            return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, CameraController.xie),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BeforeLoadMap, CameraController.SMe),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AfterLoadMap, CameraController.yMe), super
                .OnInit()
        }
        static OnPossess(e, a = CameraModel_1.MAIN_CAMERA) {
            a = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(a);
            a && (a.FightCamera.LogicComponent.SetPawn(e), a.SequenceCamera.PlayerComponent.SetPawn(e))
        }
        static InitSeparateCamera(e, a = Vector2D_1.Vector2D.Create(), r = Vector2D_1.Vector2D.Create(), t = !1) {
            e = ModelManager_1.ModelManager.CameraModel.CreateSeparateCameraModel(e);
            if (e) return t && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[分屏相机]初始化分屏"), e.SetViewInfo(
                a, r), e
        }
        static GetSeparateCameraModel(e) {
            return ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(e)
        }
        static FadeSeparateCamera(e, a, r = Vector2D_1.Vector2D.Create(), t = Vector2D_1.Vector2D.Create(), o = void 0,
            l = () => {}, n = !1) {
            e = ModelManager_1.ModelManager.CameraModel.CreateSeparateCameraModel(e);
            e && (n && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[分屏相机]开始调整分屏"), e.SetTargetViewInfo(a,
                r, t, o, () => {
                    n && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[分屏相机]副屏调整结束"), l?.()
                }))
        }
        static DestroySeparateCameraModel(e, a = 0, r = Vector2D_1.Vector2D.Create(), t = Vector2D_1.Vector2D.Create(),
            o = void 0, l = () => {}) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[分屏相机]开始离开分屏"), this.FadeSeparateCamera(e, a, r,
                t, o, () => {
                    ModelManager_1.ModelManager.CameraModel.DestroySeparateCameraModel(e), l?.()
                })
        }
        static SetViewTarget(e, a, r = 0, t = 0, o = 0, l, n, C = CameraModel_1.MAIN_CAMERA) {
            var i;
            e?.IsValid() ? (i = this.GetPlayerController()) && (i.bShouldPerformFullTickWhenPaused = !0, (i = this
                        .GetPlayerCameraManager(C))
                    ?.IsValid()) && (C = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(C)) && (C
                    .CurrentCameraActor = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57,
                        "绑定相机 SetViewTarget", ["name", e.GetName()], ["blendTime", r], ["reason", a]),
                    CameraController.ViewTargetTransitionParams.BlendTime = CameraUtility_1.CameraUtility
                    .CharacterMovementBaseIsMoving() ? 0 : r, CameraController.ViewTargetTransitionParams
                    .BlendFunction = t, CameraController.ViewTargetTransitionParams.BlendExp = o, CameraController
                    .ViewTargetTransitionParams.bLockOutgoing = l ?? !1, CameraController.ViewTargetTransitionParams
                    .bKuroEnableBlend = n ?? !1, i.ResetViewTarget(e, CameraController.ViewTargetTransitionParams),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CameraViewTargetChanged, CameraUtility_1
                        .CameraUtility.CharacterMovementBaseIsMoving() ? 0 : r)) : Log_1.Log.CheckWarn() && Log_1
                .Log.Warn("Camera", 6, "Camera not valid")
        }
        static ResetViewTarget(e = 0, a = 0, r = 0, t = CameraModel_1.MAIN_CAMERA) {
            var o = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(t);
            o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 57, "绑定相机 ResetViewTarget", ["name", o
                    .CurrentCameraActor.GetName()
                ], ["cameraName", t]), CameraController.ViewTargetTransitionParams.BlendTime = e,
                CameraController.ViewTargetTransitionParams.BlendFunction = a, CameraController
                .ViewTargetTransitionParams.BlendExp = r, CameraController.ViewTargetTransitionParams
                .bLockOutgoing = !0, CameraController.ViewTargetTransitionParams.bKuroEnableBlend = !0, o
                .PlayerCameraManager.ResetViewTarget(o.CurrentCameraActor, CameraController
                    .ViewTargetTransitionParams))
        }
        static OnTick(e) {
            this.TL0(e), this.UUo(), this.RL0()
        }
        static EnterCameraMode(e, a = 0, r = 0, t = 0, o = () => {}, l = !1, n = CameraModel_1.MAIN_CAMERA) {
            var C;
            return 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 14, "战斗镜头不应主动切换，应由其他镜头退出时被动切换", [
                "cameraName", n
            ]), !1) : !!(C = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(n)) && (C
                .EnableMode(e), C.IsInHigherMode(e) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 6,
                        "意图进入较低优先级的镜头", ["CurrentMode", C.CameraMode], ["NewMode", e], ["Index", n]), l && o &&
                    o(), !1) : this.uhe(e, a, r, t, o, n))
        }
        static ExitCameraMode(e, a = 0, r = 0, t = 0, o = () => {}, l = CameraModel_1.MAIN_CAMERA) {
            var n = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(l);
            return !!n && (0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 14,
                "战斗镜头不应主动切换，应由其他镜头退出时被动切换"), !1) : (n.DisableMode(e), this.uhe(n.GetNextMode(), a, r, t, o,
                l)))
        }
        static GetCameraRotation(e, a = CameraModel_1.MAIN_CAMERA) {
            e.Reset();
            var r, a = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(a);
            return a && (r = a.FightCamera?.LogicComponent, 0 === a.CameraMode && !a.IsInCameraModeBlending && r ? e
                    .FromUeRotator(r.CameraRotation) : e.FromUeRotator(a.PlayerCameraManager.GetCameraRotation())),
                e
        }
        static uhe(e, a = 0, r = 0, t = 0, o = () => {}, l = CameraModel_1.MAIN_CAMERA) {
            const n = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(l);
            if (!n) return !1;
            if (n.CameraMode === e) return !1;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 78, "CameraManager.SwitchCameraMode:切换镜头模式", ["mode",
                e
            ]), n.SetCameraMode(e);
            let C = void 0;
            switch (1 !== e && 3 !== e || Global_1.Global.CharacterCameraManager.StopAllCameraShakes(), e) {
                case 0:
                    C = n.FightCamera.DisplayComponent.CameraActor;
                    break;
                case 1:
                    C = n.SequenceCamera.DisplayComponent.CineCamera;
                    break;
                case 2:
                    C = n.WidgetCamera.DisplayComponent.CineCamera;
                    break;
                case 3:
                    C = n.SceneCamera.DisplayComponent.CineCamera;
                    break;
                case 4:
                    C = n.OrbitalCamera.DisplayComponent.CineCamera;
                    break;
                case 5:
                    C = n.FreeCamera.DisplayComponent.CameraActor;
                    break;
                default:
                    return Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57,
                        "CameraManager.SwitchCameraMode: 错误的镜头模式 ", ["mode", e]), !1
            }
            a *= ModelManager_1.ModelManager.CharacterModel.SelfCenteredTimeDilation;
            return this.SetViewTarget(C, "SwitchMode", a, r, t, !0, !0, l), 0 < a ? (n.IsInCameraModeBlending = !0,
                TimerSystem_1.TimerSystem.Delay(() => {
                    n.IsInCameraModeBlending = !1, o && o()
                }, a * SECOND_TO_MILLISECOND)) : (n.IsInCameraModeBlending = !1, o && o()), !0
        }
        static RefreshSequenceCamera(e = CameraModel_1.MAIN_CAMERA) {
            var a = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(e);
            a && 1 === a.CameraMode && this.SetViewTarget(a.SequenceCamera.DisplayComponent.CineCamera,
                "RefreshMode", 0, 0, 0, !1, !1, e)
        }
        static EnterDialogueMode(e, a = !1, r = void 0, t = void 0, o = CameraModel_1.MAIN_CAMERA) {
            o = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(o);
            o && o.FightCamera.LogicComponent.EnterSequenceDialogue(e, a, r, t)
        }
        static ExitDialogMode(e = CameraModel_1.MAIN_CAMERA) {
            e = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(e);
            e && e.FightCamera.LogicComponent.ExitSequenceDialogue()
        }
        static EnterCameraExplore(e, a, r, t, o, l, n, C = CameraModel_1.MAIN_CAMERA) {
            C = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(C);
            C && C.FightCamera.LogicComponent.EnterCameraExplore(e, a, r, t, o, l, n)
        }
        static ExitCameraExplore(e, a = CameraModel_1.MAIN_CAMERA) {
            a = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(a);
            a && a.FightCamera.LogicComponent.ExitCameraExplore(e)
        }
        static SpawnCameraActor() {
            var e = this.SpawnActor(UE.CameraActor.StaticClass());
            return e.CameraComponent.bConstrainAspectRatio = !1, e
        }
        static SetInputEnable(e, a, r = CameraModel_1.MAIN_CAMERA) {
            r = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(r);
            r && r.FightCamera.LogicComponent.CameraInputController.SetInputEnable(e, a)
        }
        static SpawnCineCamera() {
            return this.SpawnActor(UE.BP_CineCamera_C.StaticClass())
        }
        static SpawnActor(e) {
            return ActorSystem_1.ActorSystem.Get(e, MathUtils_1.MathUtils.DefaultTransformDouble)
        }
        static GetCharacter() {
            return Global_1.Global.BaseCharacter
        }
        static GetPlayerController() {
            return Global_1.Global.CharacterController
        }
        static GetCameraConfigs(e = void 0) {
            var a = (0, puerts_1.$ref)(UE.NewArray(UE.SCamera_Setting));
            return UE.BPL_CameraUtility_C.DtGetCameraConfigs(a, e, GlobalData_1.GlobalData.World), (0, puerts_1
                .$unref)(a)
        }
        static GetCameraConfigList(e = void 0) {
            var a = (0, puerts_1.$ref)(UE.NewArray(UE.SCameraConfig));
            return UE.BPL_CameraUtility_C.DtGetCameraConfigList(a, e, GlobalData_1.GlobalData.World), (0, puerts_1
                .$unref)(a)
        }
        static GetMainPlayerCameraManager() {
            return Global_1.Global.CharacterCameraManager
        }
        static GetPlayerCameraManager(e = CameraModel_1.MAIN_CAMERA) {
            return ModelManager_1.ModelManager.CameraModel?.GetSeparateCameraModel(e)
                ?.PlayerCameraManager
        }
        static SetTimeDilation(e, a = CameraModel_1.MAIN_CAMERA) {
            a = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(a);
            a && (a.FightCamera.SetTimeDilation(e), a.SequenceCamera.SetTimeDilation(e), a.WidgetCamera
                .SetTimeDilation(e), a.OrbitalCamera.SetTimeDilation(e), a.FreeCamera?.SetTimeDilation(e),
                Global_1.Global.CharacterCameraManager.CameraModifyCustomTimeDilation = e)
        }
        static PlayWorldCameraShake(e, a, r, t, o, l, n = CameraModel_1.MAIN_CAMERA) {
            var C = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(n);
            !C || this.IsSettlementCamera(n) || this.IsSequenceCameraInCinematic(n) || (0 < C.ShakeModify && UE
                .GameplayStatics.D_PlayWorldCameraShakeWithModifier(GlobalData_1.GlobalData.World, e, a, r, t,
                    o, l, C.ShakeModify, ModelManager_1.ModelManager.CharacterModel
                    .InverseSelfCenteredTimeDilation), this.PlayForceFeedbackFromCameraShake(e))
        }
        static PlayCameraShake(e, a = void 0, r = void 0, t = void 0, o = !1, l = !1, n = CameraModel_1.MAIN_CAMERA) {
            var C = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(n);
            return !C || !Global_1.Global.CharacterCameraManager?.IsValid() || this.IsSettlementCamera(n) || this
                .IsSequenceCameraInCinematic(n) ? -1 : (n = Global_1.Global.CharacterCameraManager.StartCameraShake(
                        e, a, r, t, ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation),
                    o && this.PlayForceFeedbackFromCameraShake(e), l && n && C.CameraShakeMap.set(++C
                        .CameraShakeInstanceId, n), C.CameraShakeInstanceId)
        }
        static StopCameraShake(e, a = !1, r = CameraModel_1.MAIN_CAMERA) {
            var t, o = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(r);
            o && o?.CameraShakeMap.has(e) && Global_1.Global.CharacterCameraManager?.IsValid() && (t = o
                .CameraShakeMap.get(e), o.CameraShakeMap.delete(e), t?.IsValid()) && (Global_1.Global
                .CharacterCameraManager.StopCameraShake(t, !0), a) && this.StopForceFeedbackFromCameraShake(t
                .GetClass(), r)
        }
        static PlayForceFeedbackFromCameraShake(e, a = CameraModel_1.MAIN_CAMERA) {
            Info_1.Info.IsInGamepad() && e?.IsChildOf(UE.BP_CameraShakeAndForceFeedback_C.StaticClass()) && (e = UE
                    .KuroStaticLibrary.GetDefaultObject(e)
                    .ForceFeedbackEffect) && Global_1.Global.CharacterController && ControllerHolder_1
                .ControllerHolder.GamepadController.PlayKuroForceFeedback(e, void 0, !1, !1, !1, "CameraController")
        }
        static StopForceFeedbackFromCameraShake(e, a = CameraModel_1.MAIN_CAMERA) {
            Info_1.Info.IsInGamepad() && e?.IsChildOf(UE.BP_CameraShakeAndForceFeedback_C.StaticClass()) && (e = UE
                    .KuroStaticLibrary.GetDefaultObject(e)
                    .ForceFeedbackEffect) && Global_1.Global.CharacterController && ControllerHolder_1
                .ControllerHolder.GamepadController.StopKuroForceFeedback(e, void 0)
        }
        static LoadCharacterCameraConfig(a) {
            ModelManager_1.ModelManager.CameraModel.ModelIterator(e => {
                e.FightCamera.LogicComponent.CameraConfigController.LoadCharacterConfig(a)
            })
        }
        static UnloadCharacterCameraConfig(a, e = CameraModel_1.MAIN_CAMERA) {
            ModelManager_1.ModelManager.CameraModel.ModelIterator(e => {
                e.FightCamera.LogicComponent.CameraConfigController.UnloadCharacterConfig(a)
            })
        }
        static ReturnLockOnCameraMode(a = 0, r = 0, t = 0, o = () => {}, l = CameraModel_1.MAIN_CAMERA) {
            var n = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(l);
            if (n && 0 !== n.CameraMode) {
                let e = n.CameraMode;
                for (; 0 !== e;) n.DisableMode(e), e = n.GetNextMode();
                this.uhe(e, a, r, t, o, l)
            }
        }
        static IsSequenceCameraInCinematic(e = CameraModel_1.MAIN_CAMERA) {
            e = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(e)
                ?.SequenceCamera?.GetComponent(10);
            return !!e?.Valid && e.GetIsInCinematic()
        }
        static TL0(a) {
            ModelManager_1.ModelManager.CameraModel.HasSeparateCamera() && ModelManager_1.ModelManager.CameraModel
                .ModelIterator(e => {
                    e.UpdateCameraLayout(a)
                })
        }
        static UUo() {
            ModelManager_1.ModelManager.CameraModel.ModelIterator(e => {
                e.CurrentCameraActor?.IsValid() && (e.CameraLocation.FromUeVector(e.CurrentCameraActor
                        .D_K2_GetActorLocation()), e.CameraRotator.DeepCopy(e.CurrentCameraActor
                        .K2_GetActorRotation()), e.CameraTransform = e.CurrentCameraActor
                    .D_GetTransform())
            })
        }
        static RL0() {
            ModelManager_1.ModelManager.CameraModel.ModelIterator(e => {
                e?.UpdateCameraDitherRadius()
            })
        }
        static IsSettlementCamera(e = CameraModel_1.MAIN_CAMERA) {
            e = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(e);
            return !!e?.FightCamera?.LogicComponent?.SettlementCamera && (e.FightCamera.LogicComponent
                .SettlementCamera.IsPlayingSettlementCamera() ?? !1)
        }
        static StopAllCameraShakes() {
            Global_1.Global.CharacterCameraManager.StopAllCameraShakes()
        }
        static SetHideHeadEnable(e, a, r = CameraModel_1.MAIN_CAMERA) {
            r = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(r);
            r && r.SetHideHeadEnabled(e, a)
        }
        static uml(e, a = CameraModel_1.MAIN_CAMERA) {
            var r, t, a = ModelManager_1.ModelManager.CameraModel.GetSeparateCameraModel(a);
            a && (a = a.FightCamera?.LogicComponent?.CameraActor)
                ?.IsValid() && Global_1.Global.CharacterController && (a.CameraComponent.bConstrainAspectRatio ===
                    e || (r = (0, puerts_1.$ref)(0), t = (0, puerts_1.$ref)(0), Global_1.Global.CharacterController
                        .GetViewportSize(r, t), (0, puerts_1.$unref)(r) / (0, puerts_1.$unref)(t) >=
                        CONSTRAIN_ASPECT_RATIO) || (a.CameraComponent.bConstrainAspectRatio = e))
        }
        static GetDefaultViewTargetTransitionParams() {
            return CameraController.ViewTargetTransitionParams.BlendTime = 0, CameraController
                .ViewTargetTransitionParams.BlendFunction = 0, CameraController.ViewTargetTransitionParams
                .BlendExp = 0, CameraController.ViewTargetTransitionParams.bLockOutgoing = !1, CameraController
                .ViewTargetTransitionParams.bKuroEnableBlend = !1, CameraController.ViewTargetTransitionParams
        }
        static OnClear() {
            return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BeforeLoadMap, CameraController.SMe),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AfterLoadMap, CameraController.yMe), super
                .OnClear()
        }
    }(exports.CameraController = CameraController)
    .ViewTargetTransitionParams = new UE.ViewTargetTransitionParams, CameraController.xie = (e, a) => {
        a?.Valid && (a = a.Entity.GetComponent(221))
            ?.Valid && a.RemoveTagAddOrRemoveListener(constrainAspectRatioGameplayTag, CameraController.cml), e
            ?.Valid && (a = e.Entity.GetComponent(221))
            ?.Valid && (a.AddTagAddOrRemoveListener(constrainAspectRatioGameplayTag, CameraController.cml),
                CameraController.uml(a.HasTag(constrainAspectRatioGameplayTag)))
    }, CameraController.cml = (e, a) => {
        CameraController.uml(a)
    }, CameraController.SMe = () => {
        var e = CameraController.GetPlayerCameraManager()
            ?.AnimCameraActor;
        e?.IsValid() && ModelManager_1.ModelManager.SeamlessTravelModel.AddSeamlessTravelActor(e)
    }, CameraController.yMe = () => {
        var e = CameraController.GetPlayerCameraManager()
            ?.AnimCameraActor;
        e?.IsValid() && ModelManager_1.ModelManager.SeamlessTravelModel.RemoveSeamlessTravelActor(e)
    };
//# sourceMappingURL=CameraController.js.map
