"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventAdjustPlayerCamera = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TickSystem_1 = require("../../../Core/Tick/TickSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
CurveUtils_1 = require("../../../Core/Utils/Curve/CurveUtils");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
CameraModel_1 = require("../../Camera/CameraModel");
CameraUtility_1 = require("../../Camera/CameraUtility");
SceneCameraDisplayComponent_1 = require("../../Camera/SceneCameraDisplayComponent");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager");
GameSettingsUtils_1 = require("../../GameSettings/GameSettingsUtils");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
FlowController_1 = require("../../Module/Plot/Flow/FlowController");
RefCompControllerBase_1 = require("../../NewWorld/SceneItem/RefCompController/RefCompControllerBase");
RenderUtil_1 = require("../../Render/Utils/RenderUtil");
ConfigCurveUtils_1 = require("../../Utils/ConfigCurveUtils");
GravityUtils_1 = require("../../Utils/GravityUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
LOCK_TARGET_CAMERA_PRIORITY = 100;
IMMEDIATELY_FADE_CAMERA_TIME = .1;
noAimGameplayTag = -1036349300;
class LevelEventAdjustPlayerCamera extends LevelGeneralBase_1.LevelEventBase
{
    constructor()
    {
        super(...arguments);
        this.yLe = void 0;
        this.$Jd = new SceneCameraDisplayComponent_1.CameraAberrationView;
        this.Vep = new SceneCameraDisplayComponent_1.SceneFixInputData;
        this.x_v = new SceneCameraDisplayComponent_1.SceneCameraFollowConfig;
        this.cz = Vector_1.Vector.Create();
        this.OPt = void 0;
        this.dw0 = void 0;
        this.H6m = void 0;
        this.$6m = void 0;
        this.Zsg = void 0;
        this.N4l = e =>
        {
            e === this.dw0?.CameraName && (this.FinishExecute(!0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AdjustCameraSync; this.N4l)) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AdjustCameraSync; this.N4l)
        };
        this.W6m = () =>
        {
            if (this.dw0.SceneCamera?.PlayerComponent?.IsDefaultSubCameraValid())
                if (this.OPt)
                {
                    var e = this.OPt.Option.TargetType.CutCameraConfig;
                    if (e?.CameraParams)
                    {
                        const o = e?.CutFlow;
                        var t = Vector_1.Vector.Create();
                        i = Rotator_1.Rotator.Create();
                        t.FromConfigVector(e.CameraParams.Pos);
                        i.Pitch = e?.CameraParams.Rot.Y ?? 0;
                        i.Yaw = e?.CameraParams.Rot.Z ?? 0;
                        i.Roll = e?.CameraParams.Rot.X ?? 0, GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(0);
                        this.dw0.SceneCamera.PlayerComponent.EnterFixSceneSubCamera(t, i, e?.CameraParams.Fov ?? 75, 0, 0, 1, () =>
                        {
                            GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.MOTIONBLUR), o ? FlowController_1.FlowController.StartFlowForCallback(o.FlowListName, o.FlowId, o.StateId; this.Q6m) : this.Q6m()
                        })
                    }
                    else this.Q6m()
                }
            else this.Q6m();
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 75, "[环视]FixedLookAtCallback 场景子相机不可用, 结束环视"), ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!1, void 0);
            this.FinishExecute(!1)
        };
        this.Q6m = () =>
        {
            var e = (this.OPt?.Option)?.TargetType;
            if (GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(0), e)
            {
                var t = (e.CutCameraConfig?.CutTimeParams?.CutStayTime ?? .02) < .02 ? .02 : e.CutCameraConfig?.CutTimeParams?.CutStayTime ?? .02;
                const i = (e.MovingTimeParams?.BeforeFadeOutStayTime ?? .02) < .02 ? .02 : e.MovingTimeParams?.BeforeFadeOutStayTime ?? .02;
                this.H6m = TimerSystem_1.TimerSystem.Delay(() =>
                {
                    this.dw0.SceneCamera.PlayerComponent.ExitFixSceneSubCamera(() =>
                    {
                        GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.MOTIONBLUR);
                        this.$6m = TimerSystem_1.TimerSystem.Delay(() =>
                        {
                            ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!1, void 0);
                            this.dw0.FightCamera.LogicComponent.CameraGuideFinishStaying();
                            this.Xtf();
                            this.FinishExecute(!0)
                        }, 1e3 * i)
                    }, !1)
                }, 1e3 * t)
            }
            else this.dw0.SceneCamera.PlayerComponent.ExitFixSceneSubCamera(() =>
            {
                GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.MOTIONBLUR);
                this.$6m = TimerSystem_1.TimerSystem.Delay(() =>
                {
                    ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!1, void 0);
                    this.dw0.FightCamera.LogicComponent.CameraGuideFinishStaying();
                    this.Xtf();
                    this.FinishExecute(!0)
                }, 20)
            }, !1)
        }
    }
    ExecuteNew(e, t)
    {
        var i;
        e ? (this.OPt = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 58, "进入相机调整"); i = e.Option.SubScreenBindKey ?? CameraModel_1.MAIN_CAMERA; i = StringUtils_1.StringUtils.IsNothing(i) ? CameraModel_1.MAIN_CAMERA : i; this.dw0 = ModelManager_1.ModelManager.CameraModel?.GetSeparateCameraModel(i); this.dw0 ? this._IS(e) ? this.gyv(e) : this.fyv(e, void 0, void 0, void 0, void 0) : (this.FinishExecute(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 58, "进入相机调整失败,因为model不存在", ["targetCamera", i]))) : this.FinishExecute(!1)
    }
    _IS(e)
    {
        let t = this.uIS(e.Option.FadeInCurve?.CurveAsset) || this.uIS(e.Option.FadeOutCurve?.CurveAsset);
        return t = e.Option.Type !== IAction_1.EAdjustPlayerCamera.Fixed && e.Option.Type !== IAction_1.EAdjustPlayerCamera.FixedSurveillance ? t : t || this.uIS(e.Option.BlendIn?.CurveAsset) || this.uIS(e.Option.BlendOut?.CurveAsset)
    }
    async gyv(e)
    {
        var t = e.Option.FadeInCurve?.CurveAsset;
        i = e.Option.FadeOutCurve?.CurveAsset;
        let o = void 0;
        r = void 0;
        e.Option.Type !== IAction_1.EAdjustPlayerCamera.Fixed && e.Option.Type !== IAction_1.EAdjustPlayerCamera.FixedSurveillance || (o = e.Option.BlendIn?.CurveAsset; r = e.Option.BlendOut?.CurveAsset);
        var [t, i, s, a] = await Promise.all([this.SAo(t);
this.SAo(i);
this.SAo(o);
this.SAo(r)]);
        this.OPt && this.OPt === e ? this.fyv(e, t, i, s, a) : (this.FinishExecute(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 106, "进入相机调整失败,因为等待过程中事件产生了变化"))
    }
    fyv(o, e, t, i, r)
    {
        if ((ControllerHolder_1.ControllerHolder.CameraNearClipController.ClearLevelEventAdjustPlayerCameraNearClip(); this.K6m()) && !this.ILe(o, e, t)) return void this.FinishExecute(!1);
        let s = !1;
        switch (o.Option.Type)
        {
            case IAction_1.EAdjustPlayerCamera.Horizontal:
                this.TLe(o, noAimGameplayTag);
                this.dw0.FightCamera.LogicComponent.ApplyCameraSpline(o.Option.SplineEntityId, o.Option.YawAngle, o.Option.PitchAngle, o.Option.FadeInTime, o.Option.IsCameraFollowSplineRoll, o.Option.RollAngle), void 0 !== o.Option.DepthOfField ? this.dw0.FightCamera.LogicComponent.ApplyDepthOfField(o.Option.DepthOfField.Fstop, o.Option.DepthOfField.Distance, o.Option.DepthOfField.BlurAmount, o.Option.DepthOfField.BlurRadius) : this.dw0.FightCamera.LogicComponent.ExitDepthOfField();
                this.dw0.SequenceCamera.PlayerComponent.SetPlayCameraSequenceEnabled(!1), ControllerHolder_1.ControllerHolder.CameraNearClipController.EnableLevelEventAdjustPlayerCameraNearClip(o.Option.NearClipDistanceToTarget), RenderUtil_1.RenderUtil.CloseVelocityScreenSizeCull();
                break;
            case IAction_1.EAdjustPlayerCamera.Dialog:
                this.TLe(o, noAimGameplayTag);
                let e = o.Option.PitchAngle;
                t = (void 0 !== e && (e = -e), o.Option.YawAngle);
                void 0 !== t && (t += 180);
                var a = this.yLe.DefaultConfig.get(1);
                this.dw0.FightCamera.LogicComponent.AdjustDialogueCamera(o.Option.CenterPos, e, t, a);
                break;
            case IAction_1.EAdjustPlayerCamera.Fixed:
                !0 === o.Option.HidePlayer && this.dw0.SetHidePlayer(!0, !0);
                this.B_v(o, i, r);
                break;
            case IAction_1.EAdjustPlayerCamera.FixedSurveillance:
                this.B_v(o, i, r);
                break;
            case IAction_1.EAdjustPlayerCamera.Basic:
                o.Option.IsSynchronous && (s = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AdjustCameraSync; this.N4l));
                this.TLe(o), ControllerHolder_1.ControllerHolder.CameraNearClipController.EnableLevelEventAdjustPlayerCameraNearClip(o.Option.NearClipDistanceToTarget), o.Option.SightUi && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetCameraAimVisible, !0, 0, o.Option.SightUi), !0 === o.Option.HidePlayer && this.dw0.SetHidePlayer(!0, !0), o.Option.LockConfig && this.bsS(o.Option.LockConfig);
                break;
            case IAction_1.EAdjustPlayerCamera.AxisLock:
                var a = o.Option.AxisRotate.Y ?? 0;
                n = o.Option.AxisRotate.Z ?? 0;
                if (this.yLe.DefaultConfig.set(45, a); this.yLe.DefaultConfig.set(46, a); this.yLe.DefaultConfig.set(60, n); this.yLe.DefaultConfig.set(61, n), o.Option.IsLockRoll ? (_ = MathUtils_1.MathUtils.WrapAngle(o.Option.AxisRotate.X ?? 0); this.yLe.DefaultConfig.set(118, _); this.yLe.DefaultConfig.set(119, _)) : (this.yLe.DefaultConfig.delete(118); this.yLe.DefaultConfig.delete(119)), ControllerHolder_1.ControllerHolder.CameraNearClipController.EnableLevelEventAdjustPlayerCameraNearClip(o.Option.NearClipDistanceToTarget), o.Option.ScreenConfig)
                    if (Math.abs(this.dw0.CameraRotator.Pitch - a) <= o.Option.ScreenConfig.TriggerAngle && Math.abs(this.dw0.CameraRotator.Yaw - n) <= o.Option.ScreenConfig.TriggerAngle) this.TLe(o, noAimGameplayTag), !0 === o.Option.HidePlayer && this.dw0.SetHidePlayer(!0, !0);
                    else
                    {
                        var _ = o.Option.ScreenConfig.FadeInTime;
                        const h = o.Option.ScreenConfig.FadeOutTime;
                        !0 === o.Option.HidePlayer && this.dw0.SetHidePlayer(!0, !0), ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(0, 3, "LevelEventAdjustPlayerCamera_AxisLock", () =>
                        {
                            this.yLe.FadeInTime = IMMEDIATELY_FADE_CAMERA_TIME;
                            this.TLe(o, noAimGameplayTag), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0, "LevelEventAdjustPlayerCamera_AxisLock", void 0, h)
                        }, _)
                    }
                else this.TLe(o, noAimGameplayTag), !0 === o.Option.HidePlayer && this.dw0.SetHidePlayer(!0, !0);
                break;
            case IAction_1.EAdjustPlayerCamera.FirstPerson:
                this.TLe(o, noAimGameplayTag), ControllerHolder_1.ControllerHolder.CameraController.SetHideHeadEnable(!0, 0; this.dw0.CameraName), o.Option.HidePlayer && this.dw0.SetHidePlayer(!0);
                break;
            case IAction_1.EAdjustPlayerCamera.FixedLookAt:
                !this.X6m() && (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 75, "当前不能调整相机!"), ControllerHolder_1.ControllerHolder.PanoramicUiDeferController.StopDeferAndReplay(); this.FinishExecute(!1));
                s = !0;
                break;
            case IAction_1.EAdjustPlayerCamera.ZoneFollow:
                s = !0;
                const l = o.Option;
                ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_ZoneFollowCameraController_C", () =>
                {
                    var e, t, i;
                    this.OPt !== o ? (this.FinishExecute(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 106, "进入相机调整失败,因为等待过程中事件产生了变化")) : (e = this.WS0(l.SceneActorRefEntityId)) ? (t = (0, puerts_1.$ref)(void 0), e.PackageCameraConfig(t); e = (0, puerts_1.$unref)(t); t = l.IsFollowPlayer ?? !0, (i = this.dw0.FightCamera.LogicComponent).EnterZoneFollowCamera(e), i.EnableZoneFollowExternalPosition(!t); this.N4l(this.dw0.CameraName)) : this.FinishExecute(!1)
                })
        }
        s || this.N4l(this.dw0.CameraName)
    }
    bsS(e)
    {
        var t = this.dw0.FightCamera.LogicComponent;
        e = e.LockTarget.Pos;
        e = Vector_1.Vector.Create(e.X ?? 0, e.Y ?? 0, e.Z ?? 0);
        t.EnterLockTargetCameraByLocation(e, LOCK_TARGET_CAMERA_PRIORITY)
    }
    B_v(a; n = void 0; _ = void 0)
    {
        if (a.Option.Type === IAction_1.EAdjustPlayerCamera.Fixed || a.Option.Type === IAction_1.EAdjustPlayerCamera.FixedSurveillance)
        {
            this.TLe(a, noAimGameplayTag);
            var l, h;
            v = Vector_1.Vector.Create();
            m = Rotator_1.Rotator.Create();
            let e = !1;
            t = void 0;
            i = !1;
            o = void 0;
            r = void 0;
            s = !1;
            if (v.Set(a.Option.CenterPos.X ?? 0, a.Option.CenterPos.Y ?? 0, a.Option.CenterPos.Z ?? 0), a.Option.OrthogonalConfig && (this.cz.Set(a.Option.OrthogonalConfig.BasePoint.X ?? 0, a.Option.OrthogonalConfig.BasePoint.Y ?? 0, a.Option.OrthogonalConfig.BasePoint.Z ?? 0); l = a.Option.OrthogonalConfig.FadeInTime ?? 0; h = a.Option.OrthogonalConfig.FadeOutTime ?? 0; this.$Jd.Set(this.cz, l, h, a.Option.FadeOutTime); t = this.$Jd; e = !0), a.Option.FollowTarget) switch (a.Option.FollowTarget.Type)
            {
                case "Player":
                    this.x_v.Set(0);
                    r = this.x_v;
                    break;
                case "Target":
                    this.x_v.Set(1, a.Option.FollowTarget.EntityId);
                    r = this.x_v;
                    break;
                default:
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 106, "AdjustPlayerCamera不接受此对象类型", ["Type", a.Option.FollowTarget.Type])
            }
            a.Option.Type === IAction_1.EAdjustPlayerCamera.Fixed && (m.Set(a.Option.CenterRot.Y ? CameraUtility_1.CameraUtility.GetValidPitchAngle(a.Option.CenterRot.Y, a.Option.CenterRot.Y < 0) : 0, a.Option.CenterRot.Z ?? 0, a.Option.CenterRot.X ?? 0), a.Option.RotateConfig && (this.Vep.Set(a.Option.RotateConfig.PitchLimitMin, a.Option.RotateConfig.PitchLimitMax, a.Option.RotateConfig.YawLimitMin, a.Option.RotateConfig.YawLimitMax, a.Option.RotateConfig.PitchRotateSpeed, a.Option.RotateConfig.YawRotateSpeed); o = this.Vep; i = !0); s = a.Option.IsPlotEnable ?? !1);
            this.dw0.SceneCamera.PlayerComponent.EnterFixSceneSubCamera(v, m, a.Option.Fov, a.Option.FadeInTime, a.Option.FadeOutTime, 1, void 0, a.Option.BlendIn?.Type, a.Option.BlendIn?.BlendExp, a.Option.BlendOut?.Type, a.Option.BlendOut?.BlendExp, e, t, i, o, "", r, n, _, s)
        }
    }
    uIS(e)
    {
        return !!e && !StringUtils_1.StringUtils.IsNothing(e)
    }
    async SAo(t)
    {
        if (this.uIS(t))
        {
            const i = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.CurveFloat; e =>
            {
                e ? i.SetResult(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 106, "[相机调整]曲线资源加载失败", ["Path", t]); i.SetResult(void 0))
            }), i.Promise
        }
    }
    ILe(e, t, i)
    {
        var o;
        r = this.dw0.FightCamera.LogicComponent.CameraConfigController;
        return r ? (o = e.Option.Type, (r = r.GetCameraConfigByTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(o))) ? ((this.yLe = r).Priority = e.Option.Priority; r.FadeInTime = e.Option.FadeInTime; r.FadeOutTime = e.Option.FadeOutTime, e.Option.FadeInCurve ? r.FadeInCurve = ConfigCurveUtils_1.ConfigCurveUtils.CreateCurveByBaseCurve(e.Option.FadeInCurve, t) : r.FadeInCurve = CurveUtils_1.CurveUtils.CreateCurve(0), e.Option.FadeOutCurve ? r.FadeOutCurve = ConfigCurveUtils_1.ConfigCurveUtils.CreateCurveByBaseCurve(e.Option.FadeOutCurve, i) : r.FadeOutCurve = CurveUtils_1.CurveUtils.CreateCurve(0), e.Option.ArmLength && 0 !== e.Option.ArmLength ? r.DefaultConfig.set(1, e.Option.ArmLength) : r.DefaultConfig.delete(1), e.Option.MinumArmLength && 0 !== e.Option.MinumArmLength ? r.DefaultConfig.set(2, e.Option.MinumArmLength) : r.DefaultConfig.delete(2), e.Option.MaxiumArmLength && 0 !== e.Option.MaxiumArmLength ? r.DefaultConfig.set(3, e.Option.MaxiumArmLength) : r.DefaultConfig.delete(3), e.Option.ArmOffset && e.Option.ArmOffset.X && 0 !== e.Option.ArmOffset.X ? r.DefaultConfig.set(62, e.Option.ArmOffset.X) : r.DefaultConfig.delete(62), e.Option.ArmOffset && e.Option.ArmOffset.Y && 0 !== e.Option.ArmOffset.Y ? r.DefaultConfig.set(63, e.Option.ArmOffset.Y) : r.DefaultConfig.delete(63), e.Option.ArmOffset && e.Option.ArmOffset.Z && 0 !== e.Option.ArmOffset.Z ? r.DefaultConfig.set(64, e.Option.ArmOffset.Z) : r.DefaultConfig.delete(64), e.Option.Offset.X && 0 !== e.Option.Offset.X ? r.DefaultConfig.set(6, e.Option.Offset.X) : r.DefaultConfig.delete(6), e.Option.Offset.Y && 0 !== e.Option.Offset.Y ? r.DefaultConfig.set(7, e.Option.Offset.Y) : r.DefaultConfig.delete(7), e.Option.Offset.Z && 0 !== e.Option.Offset.Z ? r.DefaultConfig.set(8, e.Option.Offset.Z) : r.DefaultConfig.delete(8), e.Option.Fov && 0 !== e.Option.Fov ? r.DefaultConfig.set(5, e.Option.Fov) : r.DefaultConfig.delete(5), void 0 === e.Option.IsDisableResetFocus ? r.DefaultConfig.delete(56) : r.DefaultConfig.set(56, e.Option.IsDisableResetFocus ? 1 : 0), e.Option.Type !== IAction_1.EAdjustPlayerCamera.Basic && e.Option.Type !== IAction_1.EAdjustPlayerCamera.Horizontal && e.Option.Type !== IAction_1.EAdjustPlayerCamera.AxisLock || (void 0 !== e.Option.SpringArmFix?.LeftRightFix ? r.DefaultConfig.set(115, e.Option.SpringArmFix.LeftRightFix ? 1 : 0) : r.DefaultConfig.delete(115), void 0 !== e.Option.SpringArmFix?.UpDownFix ? r.DefaultConfig.set(116, e.Option.SpringArmFix.UpDownFix ? 1 : 0) : r.DefaultConfig.delete(116), void 0 !== e.Option.SpringArmFix?.ForwardBackFix ? r.DefaultConfig.set(117, e.Option.SpringArmFix.ForwardBackFix ? 1 : 0) : r.DefaultConfig.delete(117), void 0 !== e.Option.SpringArmSoftZoneConfig?.ForwardBackConfig?.MinOffsetDistance ? r.DefaultConfig.set(28, e.Option.SpringArmSoftZoneConfig.ForwardBackConfig.MinOffsetDistance) : r.DefaultConfig.delete(28), void 0 !== e.Option.SpringArmSoftZoneConfig?.ForwardBackConfig?.MaxOffsetDistance ? r.DefaultConfig.set(29, e.Option.SpringArmSoftZoneConfig.ForwardBackConfig.MaxOffsetDistance) : r.DefaultConfig.delete(29), void 0 !== e.Option.SpringArmSoftZoneConfig?.ForwardBackConfig?.MinInterpolationSpeed ? r.DefaultConfig.set(26, e.Option.SpringArmSoftZoneConfig.ForwardBackConfig.MinInterpolationSpeed) : r.DefaultConfig.delete(26), void 0 !== e.Option.SpringArmSoftZoneConfig?.ForwardBackConfig?.MaxInterpolationSpeed ? r.DefaultConfig.set(27, e.Option.SpringArmSoftZoneConfig.ForwardBackConfig.MaxInterpolationSpeed) : r.DefaultConfig.delete(27), void 0 !== e.Option.SpringArmSoftZoneConfig?.LeftRightConfig?.MinOffsetDistance ? r.DefaultConfig.set(49, e.Option.SpringArmSoftZoneConfig.LeftRightConfig.MinOffsetDistance) : e.Option.Type === IAction_1.EAdjustPlayerCamera.Horizontal && void 0 !== e.Option.OffsetInMovementDirection?.OffsetDistance1 ? r.DefaultConfig.set(49, e.Option.OffsetInMovementDirection.OffsetDistance1) : r.DefaultConfig.delete(49), void 0 !== e.Option.SpringArmSoftZoneConfig?.LeftRightConfig?.MaxOffsetDistance ? r.DefaultConfig.set(50, e.Option.SpringArmSoftZoneConfig.LeftRightConfig.MaxOffsetDistance) : e.Option.Type === IAction_1.EAdjustPlayerCamera.Horizontal && void 0 !== e.Option.OffsetInMovementDirection?.OffsetDistance2 ? r.DefaultConfig.set(50, e.Option.OffsetInMovementDirection.OffsetDistance2) : r.DefaultConfig.delete(50), void 0 !== e.Option.SpringArmSoftZoneConfig?.LeftRightConfig?.MinInterpolationSpeed ? r.DefaultConfig.set(47, e.Option.SpringArmSoftZoneConfig.LeftRightConfig.MinInterpolationSpeed) : e.Option.Type === IAction_1.EAdjustPlayerCamera.Horizontal && void 0 !== e.Option.OffsetInMovementDirection?.MinInterpolationSpeed ? r.DefaultConfig.set(47, e.Option.OffsetInMovementDirection.MinInterpolationSpeed) : r.DefaultConfig.delete(47), void 0 !== e.Option.SpringArmSoftZoneConfig?.LeftRightConfig?.MaxInterpolationSpeed ? r.DefaultConfig.set(48, e.Option.SpringArmSoftZoneConfig.LeftRightConfig.MaxInterpolationSpeed) : e.Option.Type === IAction_1.EAdjustPlayerCamera.Horizontal && void 0 !== e.Option.OffsetInMovementDirection?.MaxInterpolationSpeed ? r.DefaultConfig.set(48, e.Option.OffsetInMovementDirection.MaxInterpolationSpeed) : r.DefaultConfig.delete(48), void 0 !== e.Option.SpringArmSoftZoneConfig?.UpDownConfig?.MinOffsetDistance ? r.DefaultConfig.set(22, e.Option.SpringArmSoftZoneConfig.UpDownConfig.MinOffsetDistance) : r.DefaultConfig.delete(22), void 0 !== e.Option.SpringArmSoftZoneConfig?.UpDownConfig?.MaxOffsetDistance ? r.DefaultConfig.set(23, e.Option.SpringArmSoftZoneConfig.UpDownConfig.MaxOffsetDistance) : r.DefaultConfig.delete(23), void 0 !== e.Option.SpringArmSoftZoneConfig?.UpDownConfig?.MinInterpolationSpeed ? r.DefaultConfig.set(20, e.Option.SpringArmSoftZoneConfig.UpDownConfig.MinInterpolationSpeed) : r.DefaultConfig.delete(20), void 0 !== e.Option.SpringArmSoftZoneConfig?.UpDownConfig?.MaxInterpolationSpeed ? r.DefaultConfig.set(21, e.Option.SpringArmSoftZoneConfig.UpDownConfig.MaxInterpolationSpeed) : r.DefaultConfig.delete(21)); e.Option.Type === IAction_1.EAdjustPlayerCamera.Basic && ((t = e.Option.LockConfig?.CameraParams) ? (r.FocusConfig.set(18, t.RelativeYawHardMin), r.FocusConfig.set(19, t.RelativeYawHardMax), r.FocusConfig.set(20, t.RelativePitchHardMin), r.FocusConfig.set(21, t.RelativePitchHardMax), r.FocusConfig.set(41, t.YawSignAdaptionLockDirection), r.FocusConfig.set(1, t.RelativeRotationLagYawSpeedMin), r.FocusConfig.set(2, t.RelativeRotationLagYawSpeedMax), r.FocusConfig.set(3, t.RelativeRotationLagYawAngleRange), r.FocusConfig.set(34, t.RelativeRotationLagPitchSpeedMin), r.FocusConfig.set(35, t.RelativeRotationLagPitchSpeedMax), r.FocusConfig.set(36, t.RelativeRotationLagPitchAngleRange), r.FocusConfig.set(28, t.RelativeRotationLagRatioMin), r.FocusConfig.set(29, t.RelativeRotationLagRatioMax), r.FocusConfig.set(31, t.RelativeRotationLagDistanceRangeMin), r.FocusConfig.set(30, t.RelativeRotationLagDistanceRangeMax), r.FocusConfig.set(4, 1)) : (r.FocusConfig.delete(18), r.FocusConfig.delete(19), r.FocusConfig.delete(20), r.FocusConfig.delete(21), r.FocusConfig.delete(41), r.FocusConfig.delete(1), r.FocusConfig.delete(2), r.FocusConfig.delete(3), r.FocusConfig.delete(34), r.FocusConfig.delete(35), r.FocusConfig.delete(36), r.FocusConfig.delete(28), r.FocusConfig.delete(29), r.FocusConfig.delete(31), r.FocusConfig.delete(30), r.FocusConfig.delete(4))); e.Option.Type === IAction_1.EAdjustPlayerCamera.Basic || e.Option.Type === IAction_1.EAdjustPlayerCamera.FirstPerson ? (void 0 !== e.Option.YawLimitMax ? r.DefaultConfig.set(34, e.Option.YawLimitMax) : r.DefaultConfig.delete(34), void 0 !== e.Option.YawLimitMin ? r.DefaultConfig.set(33, e.Option.YawLimitMin) : r.DefaultConfig.delete(33), void 0 !== e.Option.PitchLimitMax ? r.DefaultConfig.set(46, e.Option.PitchLimitMax) : r.DefaultConfig.delete(46), void 0 !== e.Option.PitchLimitMin ? r.DefaultConfig.set(45, e.Option.PitchLimitMin) : r.DefaultConfig.delete(45)) : e.Option.Type === IAction_1.EAdjustPlayerCamera.Horizontal && (void 0 !== e.Option.OffsetInMovementDirection?.MinInterpolationSpeed ? r.DefaultConfig.set(70, 4) : r.DefaultConfig.delete(70), void 0 !== e.Option.OffsetInMovementDirection?.StartupWaitTime ? r.DefaultConfig.set(111, e.Option.OffsetInMovementDirection.StartupWaitTime * MathUtils_1.MathUtils.MillisecondToSecond) : r.DefaultConfig.delete(111), void 0 !== e.Option.OffsetInMovementDirection?.CenteringWaitTime ? r.DefaultConfig.set(112, e.Option.OffsetInMovementDirection.CenteringWaitTime * MathUtils_1.MathUtils.MillisecondToSecond) : r.DefaultConfig.delete(112)), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 39, "没有找到对应Tag的镜头配置", ["tag", o]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 39, "CameraConfigController不存在"), !1)
    }
    TLe(e; t = void 0)
    {
        this.Ytf(e);
        this.Q6C(e);
        this.X6C(e);
        this.dw0.CameraName === CameraModel_1.MAIN_CAMERA && this.dw0.FightCamera.LogicComponent?.CameraConfigController.EnableHookConfig(e.Option.Type, t), Global_1.Global.BaseCharacter && ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1.Global.BaseCharacter.EntityId)?.Entity?.GetComponent(70)?.InterruptAutoMoving("进入相机调整AdjustPlayerCamera", !0)
    }
    OnUpdateGuarantee()
    {
        var e = {
            Name: "RestorePlayerCameraAdjustment",
            Params:
            {
                SubScreenKey: this.OPt?.Option.SubScreenBindKey ?? ""
            }
        };
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction; this.Type; this.BaseContext, e, !0)
    }
    eag(e, t, i, o, r, s, a; n = !1; _ = !1; l = 0; h = !1, v; m = !1)
    {
        ControllerHolder_1.ControllerHolder.PanoramicController.CheckCanEnterCameraGuide() ? (this.dw0.FightCamera.LogicComponent.ApplyCameraGuide(e, t, i, o, r, s, a, n, _, l, h, v, m); this.Zsg && (TickSystem_1.TickSystem.Remove(this.Zsg.Id); this.Zsg = void 0); this.Zsg = TickSystem_1.TickSystem.Add(e =>
        {
            var t = this.dw0.FightCamera?.LogicComponent;
            t && t.CameraCollision?.GetIsMiddleCollision() && (t.ExitCameraGuideAtOnce(), v?.(); this.Zsg && (TickSystem_1.TickSystem.Remove(this.Zsg.Id); this.Zsg = void 0), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Panoramic", 75, "[环视]检测到相机碰撞, 退出CameraGuide")
        }, "LevelEventAdjustPlayerCamera_TryEnterCameraGuide")) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 75, "[环视]TryEnterCameraGuide 当前无法进入CameraGuide, 直接跳过"), v?.())
    }
    X6m()
    {
        var e = this.OPt?.Option;
        t = e.TargetType;
        i = t.EntityId;
        o = t.MovingFlow;
        t = t.MovingTimeParams;
        i = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(i);
        if (!i) return !1;
        var r = (0, IComponent_1.getComponent)(i.ComponentsData, "RangeComponent");
        if (!r) return !1;
        var s, a;
        n = Vector_1.Vector.Create();
        let _ = 0;
        return "Cylinder" === r?.Shape?.Type && (r = r?.Shape, !(!(i = i.Transform?.Pos) || (s = r.Height; _ = r.Radius, n.FromConfigVector(i), n.Z += s / 2, n.IsNearlyZero()) || (r = Vector_1.Vector.Create(), !(i = this.dw0.FightCamera.LogicComponent.PlayerLocation)) || ((s = Vector_1.Vector.Create()).X = i.X; s.Y = i.Y; s.Z = n.Z; a = Vector_1.Vector.Create(), n.Subtraction(s, a), a.Normalize(), a.MultiplyEqual(-_), n.Addition(a, r), Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 46, "[环视]FixedLookAt", ["normalVector", a], ["cameraFinalVector", r], ["cameraLocation", i]), ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!0, e.PlayerMoveTag); this.dw0.FightCamera.LogicComponent.ExitSequenceDialogue(); this.Ytf(this.OPt), o ? (FlowController_1.FlowController.StartFlowForCallback(o.FlowListName, o.FlowId, o.StateId; this.W6m); this.eag(n, t?.FadeInTime ?? 1, 1, t?.FadeOutTime ?? 1, !0, r, 75, !1, !0, 1, !1, () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 46, "[环视]ApplyCameraGuide 等待StartFlowForCallback")
        }, !0)) : this.eag(n, t?.FadeInTime ?? 1, (t?.AfterFadeInStayTime ?? .02) < .02 ? .02 : t?.AfterFadeInStayTime ?? .02, t?.FadeOutTime ?? 1, !0, r, 75, !1, !0, 1, !1; this.W6m, !0), 0)))
    }
    OnReset()
    {
        this.OPt = void 0;
        this.H6m && this.H6m.Valid() && this.H6m.Remove();
        this.H6m = void 0;
        this.$6m && this.$6m.Valid() && this.$6m.Remove();
        this.$6m = void 0;
        this.Zsg && (TickSystem_1.TickSystem.Remove(this.Zsg.Id); this.Zsg = void 0)
    }
    WS0(e)
    {
        var t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e);
        if (t)
        {
            t = (0, IComponent_1.getComponent)(t.ComponentsData, "SceneActorRefComponent");
            if (t)
            {
                t = t.ZoneFollowCameraControllerRef;
                if (t && 0 !== t.length)
                {
                    for (const o of t)
                    {
                        var i = this.PSp(e, o.PathName);
                        if (i)
                        {
                            if (i instanceof UE.BP_ZoneFollowCameraController_C) return i;
                            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 106, "区域焦点镜头引用不是BP_ZoneFollowCameraController_C", ["SceneActorRefEntityId", e], ["RefPath", o.PathName], ["ActorClass";
i.GetClass()?.GetName()])
                        }
                    }
                    Log_1.Log.CheckError() && Log_1.Log.Error("Event", 106, "未找到可用的区域焦点镜头BP引用", ["SceneActorRefEntityId", e])
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 106, "区域焦点模式状态实体未配置ZoneFollowCameraControllerRef", ["SceneActorRefEntityId", e])
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 106, "区域焦点模式状态实体未配置SceneActorRefComponent", ["SceneActorRefEntityId", e])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 106, "区域焦点模式状态实体不存在", ["SceneActorRefEntityId", e])
    }
    PSp(e, t)
    {
        var i = t.split(".");
        if (i.length < RefCompControllerBase_1.PATH_LENGTH) Log_1.Log.CheckError() && Log_1.Log.Error("Event", 106, "区域焦点镜头BP路径错误", ["RefPath", t]);
        else
        {
            var i = i[1] + "." + i[2];
            o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)?.Entity?.GetComponent(181);
            if (!o || o.IsValidPlatFormPath(i))
            {
                o = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroActorSubsystem.StaticClass()).GetActor(new UE.FName(i));
                if (o?.IsValid()) return o;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 106, "区域焦点镜头BP未找到对应运行时Actor", ["SceneActorRefEntityId", e], ["RefPath", t])
            }
        }
    }
    K6m()
    {
        return !this.OPt?.Option?.Type || this.OPt.Option.Type !== IAction_1.EAdjustPlayerCamera.FixedLookAt && this.OPt.Option.Type !== IAction_1.EAdjustPlayerCamera.ZoneFollow
    }
    Ytf(e)
    {
        var t = this.dw0.FightCamera.LogicComponent;
        t && ((e = e?.Option.GravityDirection) ? ((e = Vector_1.Vector.Create(GravityUtils_1.GravityUtils.GetGravityDirectionByConfigAndActor(e, void 0))).Normalize(); t.SetCameraGravityMode(1, e)) : t.SetCameraGravityMode(2))
    }
    Q6C(e)
    {
        var t = this.dw0.FightCamera.LogicComponent;
        t && (e?.Option.IsDisableCollision ? t.LockCameraCollision(1) : t.UnlockCameraCollision(1))
    }
    X6C(e)
    {
        var t = this.dw0.FightCamera.LogicComponent;
        t && (e?.Option.IsDisableDither ? t.LockCameraNpcDither(1) : t.UnlockCameraNpcDither(1))
    }
    Xtf()
    {
        this.dw0.FightCamera.LogicComponent?.SetCameraGravityMode(2)
    }
}
exports.LevelEventAdjustPlayerCamera = LevelEventAdjustPlayerCamera;
//# sourceMappingURL=LevelEventAdjustPlayerCamera.js.map
