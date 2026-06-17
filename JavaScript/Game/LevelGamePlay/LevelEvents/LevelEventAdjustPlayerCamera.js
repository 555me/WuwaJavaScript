"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelEventAdjustPlayerCamera = void 0;
const Log_1 = require("../../../Core/Common/Log");
TickSystem_1 = require("../../../Core/Tick/TickSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
CurveUtils_1 = require("../../../Core/Utils/Curve/CurveUtils");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
SceneCameraDisplayComponent_1 = require("../../Camera/SceneCameraDisplayComponent");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GameSettingsUtils_1 = require("../../GameSettings/GameSettingsUtils");
Global_1 = require("../../Global");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
FlowController_1 = require("../../Module/Plot/Flow/FlowController");
RenderUtil_1 = require("../../Render/Utils/RenderUtil");
ConfigCurveUtils_1 = require("../../Utils/ConfigCurveUtils");
GravityUtils_1 = require("../../Utils/GravityUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
IMMEDIATELY_FADE_CAMERA_TIME = .1;
noAimGameplayTag = -1036349300;
class LevelEventAdjustPlayerCamera extends LevelGeneralBase_1.LevelEventBase
{

    constructor()
    {

        super(...arguments);
        this.yLe = void 0;
        this.$Jd = new SceneCameraDisplayComponent_1.CameraAberrationView;
        this.Wep = new SceneCameraDisplayComponent_1.SceneFixInputData;
        this.cz = Vector_1.Vector.Create();
        this.OPt = void 0;
        this.H6m = void 0;
        this.$6m = void 0;
        this.Zsg = void 0;
        this.N4l = () =>
        {

            this.FinishExecute(!0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AdjustCameraSync; this.N4l) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AdjustCameraSync; this.N4l)
        };
        this.W6m = () =>
        {

            if (ControllerHolder_1.ControllerHolder.CameraController.SceneCamera?.PlayerComponent?.IsDefaultSubCameraValid())
                if (this.OPt)
                {

                    var e = this.OPt.Option.TargetType.CutCameraConfig;
                    if (e?.CameraParams)
                    {

                        const r = e?.CutFlow;
                        var t = Vector_1.Vector.Create();
                        o = Rotator_1.Rotator.Create();
                        t.FromConfigVector(e.CameraParams.Pos);
                        o.Pitch = e?.CameraParams.Rot.Y ?? 0;
                        o.Yaw = e?.CameraParams.Rot.Z ?? 0;
                        o.Roll = e?.CameraParams.Rot.X ?? 0, GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(0), ControllerHolder_1.ControllerHolder.CameraController.SceneCamera.PlayerComponent.EnterFixSceneSubCamera(t, o, e?.CameraParams.Fov ?? 75, 0, 0, 1, () =>
                        {

                            GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(1), r ? FlowController_1.FlowController.StartFlowForCallback(r.FlowListName, r.FlowId, r.StateId; this.Q6m) : this.Q6m()
                        })
                    }
                    else this.Q6m()
                }
            else this.Q6m();
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 74, "[环视]FixedLookAtCallback 场景子相机不可用, 结束环视"), ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!1, void 0);
            this.FinishExecute(!1)
        };
        this.Q6m = () =>
        {

            var e = (this.OPt?.Option)?.TargetType;
            if (GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(0), e)
            {

                var t = (e.CutCameraConfig?.CutTimeParams?.CutStayTime ?? .02) < .02 ? .02 : e.CutCameraConfig?.CutTimeParams?.CutStayTime ?? .02;
                const o = (e.MovingTimeParams?.BeforeFadeOutStayTime ?? .02) < .02 ? .02 : e.MovingTimeParams?.BeforeFadeOutStayTime ?? .02;
                this.H6m = TimerSystem_1.TimerSystem.Delay(() =>
                {

                    ControllerHolder_1.ControllerHolder.CameraController.SceneCamera.PlayerComponent.ExitFixSceneSubCamera(() =>
                    {

                        GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(1);
                        this.$6m = TimerSystem_1.TimerSystem.Delay(() =>
                        {

                            ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!1, void 0), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraGuideFinishStaying();
                            this.Xtf();
                            this.FinishExecute(!0)
                        }, 1e3 * o)
                    }, !1)
                }, 1e3 * t)
            }
            else ControllerHolder_1.ControllerHolder.CameraController.SceneCamera.PlayerComponent.ExitFixSceneSubCamera(() =>
            {

                GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(1);
                this.$6m = TimerSystem_1.TimerSystem.Delay(() =>
                {

                    ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!1, void 0), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraGuideFinishStaying();
                    this.Xtf();
                    this.FinishExecute(!0)
                }, 20)
            }, !1)
        }
    }
    ExecuteNew(e, t)
    {

        const l = e;
        if (l)
        {

            if (this.OPt = l, Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 38, "进入相机调整"), ControllerHolder_1.ControllerHolder.CameraNearClipController.ClearLevelEventAdjustPlayerCameraNearClip(); this.K6m())
                if (!this.ILe(l)) return void this.FinishExecute(!1);
            let i = !1;
            switch (l.Option.Type)
            {

                case IAction_1.EAdjustPlayerCamera.Horizontal:
                    this.TLe(l, noAimGameplayTag), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ApplyCameraSpline(l.Option.SplineEntityId, l.Option.YawAngle, l.Option.PitchAngle, l.Option.FadeInTime), void 0 !== l.Option.DepthOfField ? ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ApplyDepthOfField(l.Option.DepthOfField.Fstop, l.Option.DepthOfField.Distance, l.Option.DepthOfField.BlurAmount, l.Option.DepthOfField.BlurRadius) : ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ExitDepthOfField(), ControllerHolder_1.ControllerHolder.CameraController.SequenceCamera.PlayerComponent.SetPlayCameraSequenceEnabled(!1), ControllerHolder_1.ControllerHolder.CameraNearClipController.EnableLevelEventAdjustPlayerCameraNearClip(l.Option.NearClipDistanceToTarget), RenderUtil_1.RenderUtil.CloseVelocityScreenSizeCull();
                    break;
                case IAction_1.EAdjustPlayerCamera.Dialog:
                    this.TLe(l, noAimGameplayTag);
                    let e = l.Option.PitchAngle;
                    t = (void 0 !== e && (e = -e), l.Option.YawAngle);
                    void 0 !== t && (t += 180);
                    var a = this.yLe.DefaultConfig.get(1);
                    ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.AdjustDialogueCamera(l.Option.CenterPos, e, t, a);
                    break;
                case IAction_1.EAdjustPlayerCamera.Fixed:
                    this.TLe(l, noAimGameplayTag);
                    var a = Vector_1.Vector.Create();
                    s = Rotator_1.Rotator.Create();
                    a.Set(l.Option.CenterPos.X ?? 0, l.Option.CenterPos.Y ?? 0, l.Option.CenterPos.Z ?? 0);
                    s.Set(l.Option.CenterRot.Y ?? 0, l.Option.CenterRot.Z ?? 0, l.Option.CenterRot.X ?? 0);
                    let o = void 0;
                    r = (l.Option.OrthogonalConfig && (this.cz.Set(l.Option.OrthogonalConfig.BasePoint.X ?? 0, l.Option.OrthogonalConfig.BasePoint.Y ?? 0, l.Option.OrthogonalConfig.BasePoint.Z ?? 0); n = l.Option.OrthogonalConfig.FadeInTime ?? 0; _ = l.Option.OrthogonalConfig.FadeOutTime ?? 0; this.$Jd.Set(this.cz, n, _, l.Option.FadeOutTime); o = this.$Jd), void 0);
                    l.Option.RotateConfig && (this.Wep.Set(l.Option.RotateConfig.PitchLimitMin, l.Option.RotateConfig.PitchLimitMax, l.Option.RotateConfig.YawLimitMin, l.Option.RotateConfig.YawLimitMax, l.Option.RotateConfig.PitchRotateSpeed, l.Option.RotateConfig.YawRotateSpeed); r = this.Wep), ControllerHolder_1.ControllerHolder.CameraController.SceneCamera.PlayerComponent.EnterFixSceneSubCamera(a, s, l.Option.Fov, l.Option.FadeInTime, l.Option.FadeOutTime, 1, void 0, l.Option.BlendIn?.Type, l.Option.BlendIn?.BlendExp, l.Option.BlendOut?.Type, l.Option.BlendOut?.BlendExp, !!l.Option.OrthogonalConfig, o, !!l.Option.RotateConfig, r);
                    break;
                case IAction_1.EAdjustPlayerCamera.Basic:
                    l.Option.IsSynchronous && (i = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AdjustCameraSync; this.N4l));
                    this.TLe(l), ControllerHolder_1.ControllerHolder.CameraNearClipController.EnableLevelEventAdjustPlayerCameraNearClip(l.Option.NearClipDistanceToTarget), l.Option.SightUi && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetCameraAimVisible, !0, 0, l.Option.SightUi);
                    break;
                case IAction_1.EAdjustPlayerCamera.AxisLock:
                    var n = l.Option.AxisRotate.Y ?? 0;
                    _ = l.Option.AxisRotate.Z ?? 0;
                    if (this.yLe.DefaultConfig.set(45, n); this.yLe.DefaultConfig.set(46, n); this.yLe.DefaultConfig.set(60, _); this.yLe.DefaultConfig.set(61, _), ControllerHolder_1.ControllerHolder.CameraNearClipController.EnableLevelEventAdjustPlayerCameraNearClip(l.Option.NearClipDistanceToTarget), l.Option.ScreenConfig)
                        if (Math.abs(ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Pitch - n) <= l.Option.ScreenConfig.TriggerAngle && Math.abs(ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Yaw - _) <= l.Option.ScreenConfig.TriggerAngle) this.TLe(l, noAimGameplayTag);
                        else
                        {

                            a = l.Option.ScreenConfig.FadeInTime;
                            const v = l.Option.ScreenConfig.FadeOutTime;
                            ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(0, 3, "LevelEventAdjustPlayerCamera_AxisLock", () =>
                            {

                                this.yLe.FadeInTime = IMMEDIATELY_FADE_CAMERA_TIME;
                                this.TLe(l, noAimGameplayTag), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0, "LevelEventAdjustPlayerCamera_AxisLock", void 0, v)
                            }, a)
                        }
                    else this.TLe(l, noAimGameplayTag);
                    break;
                case IAction_1.EAdjustPlayerCamera.FirstPerson:
                    this.TLe(l, noAimGameplayTag), ControllerHolder_1.ControllerHolder.CameraController.SetHideHeadEnable(!0, 0), l.Option.HidePlayer && ModelManager_1.ModelManager.CameraModel.SetHidePlayer(!0);
                    break;
                case IAction_1.EAdjustPlayerCamera.FixedLookAt:
                    return void(!this.X6m() && (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 74, "当前不能调整相机!"); this.FinishExecute(!1)))
            }
            i || this.N4l()
        }
        else this.FinishExecute(!1)
    }
    ILe(e)
    {

        var t;
        o = ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraConfigController;
        return o ? (t = e.Option.Type, (o = o.GetCameraConfigByTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t))) ? ((this.yLe = o).Priority = e.Option.Priority; o.FadeInTime = e.Option.FadeInTime; o.FadeOutTime = e.Option.FadeOutTime, e.Option.FadeInCurve ? o.FadeInCurve = ConfigCurveUtils_1.ConfigCurveUtils.CreateCurveByBaseCurve(e.Option.FadeInCurve) : o.FadeInCurve = CurveUtils_1.CurveUtils.CreateCurve(0), e.Option.FadeOutCurve ? o.FadeOutCurve = ConfigCurveUtils_1.ConfigCurveUtils.CreateCurveByBaseCurve(e.Option.FadeOutCurve) : o.FadeOutCurve = CurveUtils_1.CurveUtils.CreateCurve(0), e.Option.ArmLength && 0 !== e.Option.ArmLength ? o.DefaultConfig.set(1, e.Option.ArmLength) : o.DefaultConfig.delete(1), e.Option.MinumArmLength && 0 !== e.Option.MinumArmLength ? o.DefaultConfig.set(2, e.Option.MinumArmLength) : o.DefaultConfig.delete(2), e.Option.MaxiumArmLength && 0 !== e.Option.MaxiumArmLength ? o.DefaultConfig.set(3, e.Option.MaxiumArmLength) : o.DefaultConfig.delete(3), e.Option.ArmOffset && e.Option.ArmOffset.X && 0 !== e.Option.ArmOffset.X ? o.DefaultConfig.set(62, e.Option.ArmOffset.X) : o.DefaultConfig.delete(62), e.Option.ArmOffset && e.Option.ArmOffset.Y && 0 !== e.Option.ArmOffset.Y ? o.DefaultConfig.set(63, e.Option.ArmOffset.Y) : o.DefaultConfig.delete(63), e.Option.ArmOffset && e.Option.ArmOffset.Z && 0 !== e.Option.ArmOffset.Z ? o.DefaultConfig.set(64, e.Option.ArmOffset.Z) : o.DefaultConfig.delete(64), e.Option.Offset.X && 0 !== e.Option.Offset.X ? o.DefaultConfig.set(6, e.Option.Offset.X) : o.DefaultConfig.delete(6), e.Option.Offset.Y && 0 !== e.Option.Offset.Y ? o.DefaultConfig.set(7, e.Option.Offset.Y) : o.DefaultConfig.delete(7), e.Option.Offset.Z && 0 !== e.Option.Offset.Z ? o.DefaultConfig.set(8, e.Option.Offset.Z) : o.DefaultConfig.delete(8), e.Option.Fov && 0 !== e.Option.Fov ? o.DefaultConfig.set(5, e.Option.Fov) : o.DefaultConfig.delete(5), void 0 === e.Option.IsDisableResetFocus ? o.DefaultConfig.delete(56) : o.DefaultConfig.set(56, e.Option.IsDisableResetFocus ? 1 : 0), e.Option.Type !== IAction_1.EAdjustPlayerCamera.Basic && e.Option.Type !== IAction_1.EAdjustPlayerCamera.Horizontal && e.Option.Type !== IAction_1.EAdjustPlayerCamera.AxisLock || (void 0 !== e.Option.SpringArmFix?.LeftRightFix ? o.DefaultConfig.set(115, e.Option.SpringArmFix.LeftRightFix ? 1 : 0) : o.DefaultConfig.delete(115), void 0 !== e.Option.SpringArmFix?.UpDownFix ? o.DefaultConfig.set(116, e.Option.SpringArmFix.UpDownFix ? 1 : 0) : o.DefaultConfig.delete(116), void 0 !== e.Option.SpringArmFix?.ForwardBackFix ? o.DefaultConfig.set(117, e.Option.SpringArmFix.ForwardBackFix ? 1 : 0) : o.DefaultConfig.delete(117), void 0 !== e.Option.SpringArmSoftZoneConfig?.ForwardBackConfig?.MinOffsetDistance ? o.DefaultConfig.set(28, e.Option.SpringArmSoftZoneConfig.ForwardBackConfig.MinOffsetDistance) : o.DefaultConfig.delete(28), void 0 !== e.Option.SpringArmSoftZoneConfig?.ForwardBackConfig?.MaxOffsetDistance ? o.DefaultConfig.set(29, e.Option.SpringArmSoftZoneConfig.ForwardBackConfig.MaxOffsetDistance) : o.DefaultConfig.delete(29), void 0 !== e.Option.SpringArmSoftZoneConfig?.ForwardBackConfig?.MinInterpolationSpeed ? o.DefaultConfig.set(26, e.Option.SpringArmSoftZoneConfig.ForwardBackConfig.MinInterpolationSpeed) : o.DefaultConfig.delete(26), void 0 !== e.Option.SpringArmSoftZoneConfig?.ForwardBackConfig?.MaxInterpolationSpeed ? o.DefaultConfig.set(27, e.Option.SpringArmSoftZoneConfig.ForwardBackConfig.MaxInterpolationSpeed) : o.DefaultConfig.delete(27), void 0 !== e.Option.SpringArmSoftZoneConfig?.LeftRightConfig?.MinOffsetDistance ? o.DefaultConfig.set(49, e.Option.SpringArmSoftZoneConfig.LeftRightConfig.MinOffsetDistance) : o.DefaultConfig.delete(49), void 0 !== e.Option.SpringArmSoftZoneConfig?.LeftRightConfig?.MaxOffsetDistance ? o.DefaultConfig.set(50, e.Option.SpringArmSoftZoneConfig.LeftRightConfig.MaxOffsetDistance) : o.DefaultConfig.delete(50), void 0 !== e.Option.SpringArmSoftZoneConfig?.LeftRightConfig?.MinInterpolationSpeed ? o.DefaultConfig.set(47, e.Option.SpringArmSoftZoneConfig.LeftRightConfig.MinInterpolationSpeed) : o.DefaultConfig.delete(47), void 0 !== e.Option.SpringArmSoftZoneConfig?.LeftRightConfig?.MaxInterpolationSpeed ? o.DefaultConfig.set(48, e.Option.SpringArmSoftZoneConfig.LeftRightConfig.MaxInterpolationSpeed) : o.DefaultConfig.delete(48), void 0 !== e.Option.SpringArmSoftZoneConfig?.UpDownConfig?.MinOffsetDistance ? o.DefaultConfig.set(22, e.Option.SpringArmSoftZoneConfig.UpDownConfig.MinOffsetDistance) : o.DefaultConfig.delete(22), void 0 !== e.Option.SpringArmSoftZoneConfig?.UpDownConfig?.MaxOffsetDistance ? o.DefaultConfig.set(23, e.Option.SpringArmSoftZoneConfig.UpDownConfig.MaxOffsetDistance) : o.DefaultConfig.delete(23), void 0 !== e.Option.SpringArmSoftZoneConfig?.UpDownConfig?.MinInterpolationSpeed ? o.DefaultConfig.set(20, e.Option.SpringArmSoftZoneConfig.UpDownConfig.MinInterpolationSpeed) : o.DefaultConfig.delete(20), void 0 !== e.Option.SpringArmSoftZoneConfig?.UpDownConfig?.MaxInterpolationSpeed ? o.DefaultConfig.set(21, e.Option.SpringArmSoftZoneConfig.UpDownConfig.MaxInterpolationSpeed) : o.DefaultConfig.delete(21)); e.Option.Type === IAction_1.EAdjustPlayerCamera.Basic || e.Option.Type === IAction_1.EAdjustPlayerCamera.FirstPerson ? (void 0 !== e.Option.YawLimitMax ? o.DefaultConfig.set(34, e.Option.YawLimitMax) : o.DefaultConfig.delete(34), void 0 !== e.Option.YawLimitMin ? o.DefaultConfig.set(33, e.Option.YawLimitMin) : o.DefaultConfig.delete(33), void 0 !== e.Option.PitchLimitMax ? o.DefaultConfig.set(46, e.Option.PitchLimitMax) : o.DefaultConfig.delete(46), void 0 !== e.Option.PitchLimitMin ? o.DefaultConfig.set(45, e.Option.PitchLimitMin) : o.DefaultConfig.delete(45)) : e.Option.Type === IAction_1.EAdjustPlayerCamera.Horizontal && (void 0 !== e.Option.OffsetInMovementDirection?.MinInterpolationSpeed ? o.DefaultConfig.set(70, 4) : o.DefaultConfig.delete(70), void 0 !== e.Option.OffsetInMovementDirection?.MinInterpolationSpeed ? o.DefaultConfig.set(47, e.Option.OffsetInMovementDirection.MinInterpolationSpeed) : o.DefaultConfig.delete(47), void 0 !== e.Option.OffsetInMovementDirection?.MaxInterpolationSpeed ? o.DefaultConfig.set(48, e.Option.OffsetInMovementDirection.MaxInterpolationSpeed) : o.DefaultConfig.delete(48), void 0 !== e.Option.OffsetInMovementDirection?.OffsetDistance1 ? o.DefaultConfig.set(49, e.Option.OffsetInMovementDirection.OffsetDistance1) : o.DefaultConfig.delete(49), void 0 !== e.Option.OffsetInMovementDirection?.OffsetDistance2 ? o.DefaultConfig.set(50, e.Option.OffsetInMovementDirection.OffsetDistance2) : o.DefaultConfig.delete(50), void 0 !== e.Option.OffsetInMovementDirection?.StartupWaitTime ? o.DefaultConfig.set(111, e.Option.OffsetInMovementDirection.StartupWaitTime * MathUtils_1.MathUtils.MillisecondToSecond) : o.DefaultConfig.delete(111), void 0 !== e.Option.OffsetInMovementDirection?.CenteringWaitTime ? o.DefaultConfig.set(112, e.Option.OffsetInMovementDirection.CenteringWaitTime * MathUtils_1.MathUtils.MillisecondToSecond) : o.DefaultConfig.delete(112)), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 38, "没有找到对应Tag的镜头配置", ["tag", t]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 38, "CameraConfigController不存在"), !1)
    }
    TLe(e; t = void 0)
    {

        this.Ytf(e);
        this.Q6C(e);
        this.X6C(e), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent?.CameraConfigController.EnableHookConfig(e.Option.Type, t), Global_1.Global.BaseCharacter && ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1.Global.BaseCharacter.EntityId)?.Entity?.GetComponent(69)?.InterruptAutoMoving("进入相机调整AdjustPlayerCamera", !0)
    }
    OnUpdateGuarantee()
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction; this.Type; this.BaseContext,
        {

            Name: "RestorePlayerCameraAdjustment"
        }, !0)
    }
    eag(e, t, o, r, i, l, a; s = !1; n = !1; _ = 0; v = !1, d; C = !1)
    {

        ControllerHolder_1.ControllerHolder.PanoramicController.CheckCanEnterCameraGuide() ? (ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ApplyCameraGuide(e, t, o, r, i, l, a, s, n, _, v, d, C); this.Zsg && (TickSystem_1.TickSystem.Remove(this.Zsg.Id); this.Zsg = void 0); this.Zsg = TickSystem_1.TickSystem.Add(e =>
        {

            var t = ControllerHolder_1.ControllerHolder.CameraController.FightCamera?.LogicComponent;
            t && t.CameraCollision?.GetIsMiddleCollision() && (t.ExitCameraGuideAtOnce(), d?.(); this.Zsg && (TickSystem_1.TickSystem.Remove(this.Zsg.Id); this.Zsg = void 0), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Panoramic", 74, "[环视]检测到相机碰撞, 退出CameraGuide")
        }, "LevelEventAdjustPlayerCamera_TryEnterCameraGuide")) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 74, "[环视]TryEnterCameraGuide 当前无法进入CameraGuide, 直接跳过"), d?.())
    }
    X6m()
    {

        var e = this.OPt?.Option;
        t = e.TargetType;
        o = t.EntityId;
        r = t.MovingFlow;
        t = t.MovingTimeParams;
        o = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(o);
        if (!o) return !1;
        var i = (0, IComponent_1.getComponent)(o.ComponentsData, "RangeComponent");
        if (!i) return !1;
        var l, a;
        s = Vector_1.Vector.Create();
        let n = 0;
        return "Cylinder" === i?.Shape?.Type && (i = i?.Shape, !(!(o = o.Transform?.Pos) || (l = i.Height; n = i.Radius, s.FromConfigVector(o), s.Z += l / 2, s.IsNearlyZero()) || (i = Vector_1.Vector.Create(), !(o = ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.PlayerLocation)) || ((l = Vector_1.Vector.Create()).X = o.X; l.Y = o.Y; l.Z = s.Z; a = Vector_1.Vector.Create(), s.Subtraction(l, a), a.Normalize(), a.MultiplyEqual(-n), s.Addition(a, i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 45, "[环视]FixedLookAt", ["normalVector", a], ["cameraFinalVector", i], ["cameraLocation", o]), ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!0, e.PlayerMoveTag), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ExitSequenceDialogue(); this.Ytf(this.OPt), r ? (FlowController_1.FlowController.StartFlowForCallback(r.FlowListName, r.FlowId, r.StateId; this.W6m); this.eag(s, t?.FadeInTime ?? 1, 1, t?.FadeOutTime ?? 1, !0, i, 75, !1, !0, 1, !1, () =>
        {

            Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 45, "[环视]ApplyCameraGuide 等待StartFlowForCallback")
        }, !0)) : this.eag(s, t?.FadeInTime ?? 1, (t?.AfterFadeInStayTime ?? .02) < .02 ? .02 : t?.AfterFadeInStayTime ?? .02, t?.FadeOutTime ?? 1, !0, i, 75, !1, !0, 1, !1; this.W6m, !0), 0)))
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
    K6m()
    {

        return !this.OPt?.Option?.Type || this.OPt.Option.Type !== IAction_1.EAdjustPlayerCamera.FixedLookAt
    }
    Ytf(e)
    {

        var t = ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent;
        t && ((e = e?.Option.GravityDirection) ? ((e = Vector_1.Vector.Create(GravityUtils_1.GravityUtils.GetGravityDirectionByConfigAndActor(e, void 0))).Normalize(); t.SetCameraGravityMode(1, e)) : t.SetCameraGravityMode(2))
    }
    Q6C(e)
    {

        var t = ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent;
        t && (e?.Option.IsDisableCollision ? t.LockCameraCollision(1) : t.UnlockCameraCollision(1))
    }
    X6C(e)
    {

        var t = ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent;
        t && (e?.Option.IsDisableDither ? t.LockCameraNpcDither(1) : t.UnlockCameraNpcDither(1))
    }
    Xtf()
    {

        ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent?.SetCameraGravityMode(2)
    }
}
exports.LevelEventAdjustPlayerCamera = LevelEventAdjustPlayerCamera;
//# sourceMappingURL=LevelEventAdjustPlayerCamera.js.map
