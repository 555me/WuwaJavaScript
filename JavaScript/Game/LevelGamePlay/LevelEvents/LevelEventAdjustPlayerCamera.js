"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventAdjustPlayerCamera = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TickSystem_1 = require("../../../Core/Tick/TickSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    CurveUtils_1 = require("../../../Core/Utils/Curve/CurveUtils"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    CameraModel_1 = require("../../Camera/CameraModel"),
    SceneCameraDisplayComponent_1 = require("../../Camera/SceneCameraDisplayComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GameSettingsUtils_1 = require("../../GameSettings/GameSettingsUtils"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FlowController_1 = require("../../Module/Plot/Flow/FlowController"),
    RefCompControllerBase_1 = require("../../NewWorld/SceneItem/RefCompController/RefCompControllerBase"),
    RenderUtil_1 = require("../../Render/Utils/RenderUtil"),
    ConfigCurveUtils_1 = require("../../Utils/ConfigCurveUtils"),
    GravityUtils_1 = require("../../Utils/GravityUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    IMMEDIATELY_FADE_CAMERA_TIME = .1,
    noAimGameplayTag = -1036349300;
class LevelEventAdjustPlayerCamera extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.yLe = void 0, this.$Jd = new SceneCameraDisplayComponent_1
            .CameraAberrationView, this.Vep = new SceneCameraDisplayComponent_1.SceneFixInputData, this.cz =
            Vector_1.Vector.Create(), this.OPt = void 0, this.BL0 = void 0, this.H6m = void 0, this.$6m =
            void 0, this.Zsg = void 0, this.N4l = () => {
                this.FinishExecute(!0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AdjustCameraSync,
                    this.N4l) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AdjustCameraSync,
                    this.N4l)
            }, this.W6m = () => {
                if (this.BL0.SceneCamera?.PlayerComponent?.IsDefaultSubCameraValid())
                    if (this.OPt) {
                        var e = this.OPt.Option.TargetType.CutCameraConfig;
                        if (e?.CameraParams) {
                            const o = e?.CutFlow;
                            var t = Vector_1.Vector.Create(),
                                i = Rotator_1.Rotator.Create();
                            t.FromConfigVector(e.CameraParams.Pos), i.Pitch = e?.CameraParams.Rot.Y ?? 0, i
                                .Yaw = e?.CameraParams.Rot.Z ?? 0, i.Roll = e?.CameraParams.Rot.X ?? 0,
                                GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(0), this.BL0.SceneCamera
                                .PlayerComponent.EnterFixSceneSubCamera(t, i, e?.CameraParams.Fov ?? 75, 0, 0,
                                    1, () => {
                                        GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(1), o ?
                                            FlowController_1.FlowController.StartFlowForCallback(o.FlowListName,
                                                o.FlowId, o.StateId, this.Q6m) : this.Q6m()
                                    })
                        } else this.Q6m()
                    } else this.Q6m();
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 74,
                        "[环视]FixedLookAtCallback 场景子相机不可用, 结束环视"), ControllerHolder_1.ControllerHolder
                    .PanoramicController.EnterPanoramic(!1, void 0), this.FinishExecute(!1)
            }, this.Q6m = () => {
                var e = (this.OPt?.Option)
                    ?.TargetType;
                if (GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(0), e) {
                    var t = (e.CutCameraConfig?.CutTimeParams?.CutStayTime ?? .02) < .02 ? .02 : e
                        .CutCameraConfig?.CutTimeParams?.CutStayTime ?? .02;
                    const i = (e.MovingTimeParams?.BeforeFadeOutStayTime ?? .02) < .02 ? .02 : e
                        .MovingTimeParams?.BeforeFadeOutStayTime ?? .02;
                    this.H6m = TimerSystem_1.TimerSystem.Delay(() => {
                        this.BL0.SceneCamera.PlayerComponent.ExitFixSceneSubCamera(() => {
                            GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(1), this.$6m =
                                TimerSystem_1.TimerSystem.Delay(() => {
                                    ControllerHolder_1.ControllerHolder.PanoramicController
                                        .EnterPanoramic(!1, void 0), this.BL0.FightCamera
                                        .LogicComponent.CameraGuideFinishStaying(), this
                                        .Xtf(), this.FinishExecute(!0)
                                }, 1e3 * i)
                        }, !1)
                    }, 1e3 * t)
                } else this.BL0.SceneCamera.PlayerComponent.ExitFixSceneSubCamera(() => {
                    GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(1), this.$6m = TimerSystem_1
                        .TimerSystem.Delay(() => {
                            ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!
                                    1, void 0), this.BL0.FightCamera.LogicComponent
                                .CameraGuideFinishStaying(), this.Xtf(), this.FinishExecute(!0)
                        }, 20)
                }, !1)
            }
    }
    ExecuteNew(e, t) {
        const s = e;
        if (s) {
            this.OPt = s, Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "进入相机调整");
            e = s.Option.SubScreenBindKey ?? CameraModel_1.MAIN_CAMERA, e = StringUtils_1.StringUtils.IsNothing(
                e) ? CameraModel_1.MAIN_CAMERA : e;
            if (this.BL0 = ModelManager_1.ModelManager.CameraModel?.GetSeparateCameraModel(e), this.BL0) {
                if (ControllerHolder_1.ControllerHolder.CameraNearClipController
                    .ClearLevelEventAdjustPlayerCameraNearClip(), this.K6m())
                    if (!this.ILe(s)) return void this.FinishExecute(!1);
                let r = !1;
                switch (s.Option.Type) {
                    case IAction_1.EAdjustPlayerCamera.Horizontal:
                        this.TLe(s, noAimGameplayTag), this.BL0.FightCamera.LogicComponent.ApplyCameraSpline(s
                                .Option.SplineEntityId, s.Option.YawAngle, s.Option.PitchAngle, s.Option
                                .FadeInTime), void 0 !== s.Option.DepthOfField ? this.BL0.FightCamera
                            .LogicComponent.ApplyDepthOfField(s.Option.DepthOfField.Fstop, s.Option.DepthOfField
                                .Distance, s.Option.DepthOfField.BlurAmount, s.Option.DepthOfField.BlurRadius) :
                            this.BL0.FightCamera.LogicComponent.ExitDepthOfField(), this.BL0.SequenceCamera
                            .PlayerComponent.SetPlayCameraSequenceEnabled(!1), ControllerHolder_1
                            .ControllerHolder.CameraNearClipController
                            .EnableLevelEventAdjustPlayerCameraNearClip(s.Option.NearClipDistanceToTarget),
                            RenderUtil_1.RenderUtil.CloseVelocityScreenSizeCull();
                        break;
                    case IAction_1.EAdjustPlayerCamera.Dialog:
                        this.TLe(s, noAimGameplayTag);
                        let e = s.Option.PitchAngle,
                            t = (void 0 !== e && (e = -e), s.Option.YawAngle);
                        void 0 !== t && (t += 180);
                        var a = this.yLe.DefaultConfig.get(1);
                        this.BL0.FightCamera.LogicComponent.AdjustDialogueCamera(s.Option.CenterPos, e, t, a);
                        break;
                    case IAction_1.EAdjustPlayerCamera.Fixed:
                        this.TLe(s, noAimGameplayTag);
                        var a = Vector_1.Vector.Create(),
                            n = Rotator_1.Rotator.Create();
                        a.Set(s.Option.CenterPos.X ?? 0, s.Option.CenterPos.Y ?? 0, s.Option.CenterPos.Z ?? 0),
                            n.Set(s.Option.CenterRot.Y ?? 0, s.Option.CenterRot.Z ?? 0, s.Option.CenterRot.X ??
                                0);
                        let i = void 0,
                            o = (s.Option.OrthogonalConfig && (this.cz.Set(s.Option.OrthogonalConfig.BasePoint
                                    .X ?? 0, s.Option.OrthogonalConfig.BasePoint.Y ?? 0, s.Option
                                    .OrthogonalConfig.BasePoint.Z ?? 0), l = s.Option.OrthogonalConfig
                                .FadeInTime ?? 0, _ = s.Option.OrthogonalConfig.FadeOutTime ?? 0, this.$Jd
                                .Set(this.cz, l, _, s.Option.FadeOutTime), i = this.$Jd), void 0);
                        s.Option.RotateConfig && (this.Vep.Set(s.Option.RotateConfig.PitchLimitMin, s.Option
                                .RotateConfig.PitchLimitMax, s.Option.RotateConfig.YawLimitMin, s.Option
                                .RotateConfig.YawLimitMax, s.Option.RotateConfig.PitchRotateSpeed, s.Option
                                .RotateConfig.YawRotateSpeed), o = this.Vep), this.BL0.SceneCamera
                            .PlayerComponent.EnterFixSceneSubCamera(a, n, s.Option.Fov, s.Option.FadeInTime, s
                                .Option.FadeOutTime, 1, void 0, s.Option.BlendIn?.Type, s.Option.BlendIn
                                ?.BlendExp, s.Option.BlendOut?.Type, s.Option.BlendOut?.BlendExp, !!s.Option
                                .OrthogonalConfig, i, !!s.Option.RotateConfig, o);
                        break;
                    case IAction_1.EAdjustPlayerCamera.Basic:
                        s.Option.IsSynchronous && (r = !0, EventSystem_1.EventSystem.Add(EventDefine_1
                                .EEventName.AdjustCameraSync, this.N4l)), this.TLe(s), ControllerHolder_1
                            .ControllerHolder.CameraNearClipController
                            .EnableLevelEventAdjustPlayerCameraNearClip(s.Option.NearClipDistanceToTarget), s
                            .Option.SightUi && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .SetCameraAimVisible, !0, 0, s.Option.SightUi);
                        break;
                    case IAction_1.EAdjustPlayerCamera.AxisLock:
                        var l = s.Option.AxisRotate.Y ?? 0,
                            _ = s.Option.AxisRotate.Z ?? 0;
                        if (this.yLe.DefaultConfig.set(45, l), this.yLe.DefaultConfig.set(46, l), this.yLe
                            .DefaultConfig.set(60, _), this.yLe.DefaultConfig.set(61, _), ControllerHolder_1
                            .ControllerHolder.CameraNearClipController
                            .EnableLevelEventAdjustPlayerCameraNearClip(s.Option.NearClipDistanceToTarget), s
                            .Option.ScreenConfig)
                            if (Math.abs(this.BL0.CameraRotator.Pitch - l) <= s.Option.ScreenConfig
                                .TriggerAngle && Math.abs(this.BL0.CameraRotator.Yaw - _) <= s.Option
                                .ScreenConfig.TriggerAngle) this.TLe(s, noAimGameplayTag);
                            else {
                                a = s.Option.ScreenConfig.FadeInTime;
                                const h = s.Option.ScreenConfig.FadeOutTime;
                                ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(0, 3,
                                    "LevelEventAdjustPlayerCamera_AxisLock", () => {
                                        this.yLe.FadeInTime = IMMEDIATELY_FADE_CAMERA_TIME, this.TLe(s,
                                                noAimGameplayTag), ControllerHolder_1.ControllerHolder
                                            .LevelLoadingController.CloseLoading(0,
                                                "LevelEventAdjustPlayerCamera_AxisLock", void 0, h)
                                    }, a)
                            }
                        else this.TLe(s, noAimGameplayTag);
                        break;
                    case IAction_1.EAdjustPlayerCamera.FirstPerson:
                        this.TLe(s, noAimGameplayTag), ControllerHolder_1.ControllerHolder.CameraController
                            .SetHideHeadEnable(!0, 0, this.BL0.CameraName), s.Option.HidePlayer && this.BL0
                            .SetHidePlayer(!0);
                        break;
                    case IAction_1.EAdjustPlayerCamera.FixedLookAt:
                        !this.X6m() && (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 74, "当前不能调整相机!"),
                            this.FinishExecute(!1));
                        break;
                    case IAction_1.EAdjustPlayerCamera.ZoneFollow:
                        r = !0;
                        const v = s.Option;
                        ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_ZoneFollowCameraController_C", () => {
                            var e, t, i;
                            this.OPt === s && ((e = this.OS0(v.SceneActorRefEntityId)) ? (t = (0,
                                    puerts_1.$ref)(void 0), e.PackageCameraConfig(t), e = (0,
                                    puerts_1.$unref)(t), t = v.IsFollowPlayer ?? !0, (i = this
                                    .BL0.FightCamera.LogicComponent)
                                .EnterZoneFollowCamera(e), i.EnableZoneFollowExternalPosition(!
                                    t), this.N4l()) : this.FinishExecute(!1))
                        })
                }
                r || this.N4l()
            } else this.FinishExecute(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57,
                "进入相机调整失败,因为model不存在", ["targetCamera", e])
        } else this.FinishExecute(!1)
    }
    ILe(e) {
        var t, i = this.BL0.FightCamera.LogicComponent.CameraConfigController;
        return i ? (t = e.Option.Type, (i = i.GetCameraConfigByTag(GameplayTagUtils_1.GameplayTagUtils
            .GetTagIdByName(t))) ? ((this.yLe = i)
            .Priority = e.Option.Priority, i.FadeInTime = e.Option.FadeInTime, i.FadeOutTime = e.Option
            .FadeOutTime, e.Option.FadeInCurve ? i.FadeInCurve = ConfigCurveUtils_1.ConfigCurveUtils
            .CreateCurveByBaseCurve(e.Option.FadeInCurve) : i.FadeInCurve = CurveUtils_1.CurveUtils
            .CreateCurve(0), e.Option.FadeOutCurve ? i.FadeOutCurve = ConfigCurveUtils_1
            .ConfigCurveUtils.CreateCurveByBaseCurve(e.Option.FadeOutCurve) : i.FadeOutCurve =
            CurveUtils_1.CurveUtils.CreateCurve(0), e.Option.ArmLength && 0 !== e.Option.ArmLength ? i
            .DefaultConfig.set(1, e.Option.ArmLength) : i.DefaultConfig.delete(1), e.Option
            .MinumArmLength && 0 !== e.Option.MinumArmLength ? i.DefaultConfig.set(2, e.Option
                .MinumArmLength) : i.DefaultConfig.delete(2), e.Option.MaxiumArmLength && 0 !== e.Option
            .MaxiumArmLength ? i.DefaultConfig.set(3, e.Option.MaxiumArmLength) : i.DefaultConfig
            .delete(3), e.Option.ArmOffset && e.Option.ArmOffset.X && 0 !== e.Option.ArmOffset.X ? i
            .DefaultConfig.set(62, e.Option.ArmOffset.X) : i.DefaultConfig.delete(62), e.Option
            .ArmOffset && e.Option.ArmOffset.Y && 0 !== e.Option.ArmOffset.Y ? i.DefaultConfig.set(63, e
                .Option.ArmOffset.Y) : i.DefaultConfig.delete(63), e.Option.ArmOffset && e.Option
            .ArmOffset.Z && 0 !== e.Option.ArmOffset.Z ? i.DefaultConfig.set(64, e.Option.ArmOffset.Z) :
            i.DefaultConfig.delete(64), e.Option.Offset.X && 0 !== e.Option.Offset.X ? i.DefaultConfig
            .set(6, e.Option.Offset.X) : i.DefaultConfig.delete(6), e.Option.Offset.Y && 0 !== e.Option
            .Offset.Y ? i.DefaultConfig.set(7, e.Option.Offset.Y) : i.DefaultConfig.delete(7), e.Option
            .Offset.Z && 0 !== e.Option.Offset.Z ? i.DefaultConfig.set(8, e.Option.Offset.Z) : i
            .DefaultConfig.delete(8), e.Option.Fov && 0 !== e.Option.Fov ? i.DefaultConfig.set(5, e
                .Option.Fov) : i.DefaultConfig.delete(5), void 0 === e.Option.IsDisableResetFocus ? i
            .DefaultConfig.delete(56) : i.DefaultConfig.set(56, e.Option.IsDisableResetFocus ? 1 : 0), e
            .Option.Type !== IAction_1.EAdjustPlayerCamera.Basic && e.Option.Type !== IAction_1
            .EAdjustPlayerCamera.Horizontal && e.Option.Type !== IAction_1.EAdjustPlayerCamera
            .AxisLock || (void 0 !== e.Option.SpringArmFix?.LeftRightFix ? i.DefaultConfig.set(115, e
                    .Option.SpringArmFix.LeftRightFix ? 1 : 0) : i.DefaultConfig.delete(115), void 0 !==
                e.Option.SpringArmFix?.UpDownFix ? i.DefaultConfig.set(116, e.Option.SpringArmFix
                    .UpDownFix ? 1 : 0) : i.DefaultConfig.delete(116), void 0 !== e.Option.SpringArmFix
                ?.ForwardBackFix ? i.DefaultConfig.set(117, e.Option.SpringArmFix.ForwardBackFix ? 1 :
                    0) : i.DefaultConfig.delete(117), void 0 !== e.Option.SpringArmSoftZoneConfig
                ?.ForwardBackConfig?.MinOffsetDistance ? i.DefaultConfig.set(28, e.Option
                    .SpringArmSoftZoneConfig.ForwardBackConfig.MinOffsetDistance) : i.DefaultConfig
                .delete(28), void 0 !== e.Option.SpringArmSoftZoneConfig?.ForwardBackConfig
                ?.MaxOffsetDistance ? i.DefaultConfig.set(29, e.Option.SpringArmSoftZoneConfig
                    .ForwardBackConfig.MaxOffsetDistance) : i.DefaultConfig.delete(29), void 0 !== e
                .Option.SpringArmSoftZoneConfig?.ForwardBackConfig?.MinInterpolationSpeed ? i
                .DefaultConfig.set(26, e.Option.SpringArmSoftZoneConfig.ForwardBackConfig
                    .MinInterpolationSpeed) : i.DefaultConfig.delete(26), void 0 !== e.Option
                .SpringArmSoftZoneConfig?.ForwardBackConfig?.MaxInterpolationSpeed ? i.DefaultConfig
                .set(27, e.Option.SpringArmSoftZoneConfig.ForwardBackConfig.MaxInterpolationSpeed) : i
                .DefaultConfig.delete(27), void 0 !== e.Option.SpringArmSoftZoneConfig?.LeftRightConfig
                ?.MinOffsetDistance ? i.DefaultConfig.set(49, e.Option.SpringArmSoftZoneConfig
                    .LeftRightConfig.MinOffsetDistance) : i.DefaultConfig.delete(49), void 0 !== e
                .Option.SpringArmSoftZoneConfig?.LeftRightConfig?.MaxOffsetDistance ? i.DefaultConfig
                .set(50, e.Option.SpringArmSoftZoneConfig.LeftRightConfig.MaxOffsetDistance) : i
                .DefaultConfig.delete(50), void 0 !== e.Option.SpringArmSoftZoneConfig?.LeftRightConfig
                ?.MinInterpolationSpeed ? i.DefaultConfig.set(47, e.Option.SpringArmSoftZoneConfig
                    .LeftRightConfig.MinInterpolationSpeed) : i.DefaultConfig.delete(47), void 0 !== e
                .Option.SpringArmSoftZoneConfig?.LeftRightConfig?.MaxInterpolationSpeed ? i
                .DefaultConfig.set(48, e.Option.SpringArmSoftZoneConfig.LeftRightConfig
                    .MaxInterpolationSpeed) : i.DefaultConfig.delete(48), void 0 !== e.Option
                .SpringArmSoftZoneConfig?.UpDownConfig?.MinOffsetDistance ? i.DefaultConfig.set(22, e
                    .Option.SpringArmSoftZoneConfig.UpDownConfig.MinOffsetDistance) : i.DefaultConfig
                .delete(22), void 0 !== e.Option.SpringArmSoftZoneConfig?.UpDownConfig
                ?.MaxOffsetDistance ? i.DefaultConfig.set(23, e.Option.SpringArmSoftZoneConfig
                    .UpDownConfig.MaxOffsetDistance) : i.DefaultConfig.delete(23), void 0 !== e.Option
                .SpringArmSoftZoneConfig?.UpDownConfig?.MinInterpolationSpeed ? i.DefaultConfig.set(20,
                    e.Option.SpringArmSoftZoneConfig.UpDownConfig.MinInterpolationSpeed) : i
                .DefaultConfig.delete(20), void 0 !== e.Option.SpringArmSoftZoneConfig?.UpDownConfig
                ?.MaxInterpolationSpeed ? i.DefaultConfig.set(21, e.Option.SpringArmSoftZoneConfig
                    .UpDownConfig.MaxInterpolationSpeed) : i.DefaultConfig.delete(21)), e.Option
            .Type === IAction_1.EAdjustPlayerCamera.Basic || e.Option.Type === IAction_1
            .EAdjustPlayerCamera.FirstPerson ? (void 0 !== e.Option.YawLimitMax ? i.DefaultConfig.set(
                    34, e.Option.YawLimitMax) : i.DefaultConfig.delete(34), void 0 !== e.Option
                .YawLimitMin ? i.DefaultConfig.set(33, e.Option.YawLimitMin) : i.DefaultConfig.delete(
                    33), void 0 !== e.Option.PitchLimitMax ? i.DefaultConfig.set(46, e.Option
                    .PitchLimitMax) : i.DefaultConfig.delete(46), void 0 !== e.Option.PitchLimitMin ? i
                .DefaultConfig.set(45, e.Option.PitchLimitMin) : i.DefaultConfig.delete(45)) : e.Option
            .Type === IAction_1.EAdjustPlayerCamera.Horizontal && (void 0 !== e.Option
                .OffsetInMovementDirection?.MinInterpolationSpeed ? i.DefaultConfig.set(70, 4) : i
                .DefaultConfig.delete(70), void 0 !== e.Option.OffsetInMovementDirection
                ?.MinInterpolationSpeed ? i.DefaultConfig.set(47, e.Option.OffsetInMovementDirection
                    .MinInterpolationSpeed) : i.DefaultConfig.delete(47), void 0 !== e.Option
                .OffsetInMovementDirection?.MaxInterpolationSpeed ? i.DefaultConfig.set(48, e.Option
                    .OffsetInMovementDirection.MaxInterpolationSpeed) : i.DefaultConfig.delete(48),
                void 0 !== e.Option.OffsetInMovementDirection?.OffsetDistance1 ? i.DefaultConfig.set(49,
                    e.Option.OffsetInMovementDirection.OffsetDistance1) : i.DefaultConfig.delete(49),
                void 0 !== e.Option.OffsetInMovementDirection?.OffsetDistance2 ? i.DefaultConfig.set(50,
                    e.Option.OffsetInMovementDirection.OffsetDistance2) : i.DefaultConfig.delete(50),
                void 0 !== e.Option.OffsetInMovementDirection?.StartupWaitTime ? i.DefaultConfig.set(
                    111, e.Option.OffsetInMovementDirection.StartupWaitTime * MathUtils_1.MathUtils
                    .MillisecondToSecond) : i.DefaultConfig.delete(111), void 0 !== e.Option
                .OffsetInMovementDirection?.CenteringWaitTime ? i.DefaultConfig.set(112, e.Option
                    .OffsetInMovementDirection.CenteringWaitTime * MathUtils_1.MathUtils
                    .MillisecondToSecond) : i.DefaultConfig.delete(112)), !0) : (Log_1.Log
        .CheckError() && Log_1.Log.Error("Event", 38, "没有找到对应Tag的镜头配置", ["tag", t]), !1)) : (Log_1.Log
            .CheckError() && Log_1.Log.Error("Event", 38, "CameraConfigController不存在"), !1)
    }
    TLe(e, t = void 0) {
        this.Ytf(e), this.Q6C(e), this.X6C(e), this.BL0.CameraName === CameraModel_1.MAIN_CAMERA && this.BL0
            .FightCamera.LogicComponent?.CameraConfigController.EnableHookConfig(e.Option.Type, t), Global_1
            .Global.BaseCharacter && ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1.Global
                .BaseCharacter.EntityId)
            ?.Entity?.GetComponent(69)
            ?.InterruptAutoMoving("进入相机调整AdjustPlayerCamera", !0)
    }
    OnUpdateGuarantee() {
        var e = {
            Name: "RestorePlayerCameraAdjustment",
            Params: {
                SubScreenKey: this.OPt?.Option.SubScreenBindKey ?? ""
            }
        };
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction, this.Type, this.BaseContext,
            e, !0)
    }
    eag(e, t, i, o, r, s, a, n = !1, l = !1, _ = 0, v = !1, h, d = !1) {
        ControllerHolder_1.ControllerHolder.PanoramicController.CheckCanEnterCameraGuide() ? (this.BL0
            .FightCamera.LogicComponent.ApplyCameraGuide(e, t, i, o, r, s, a, n, l, _, v, h, d), this.Zsg &&
            (TickSystem_1.TickSystem.Remove(this.Zsg.Id), this.Zsg = void 0), this.Zsg = TickSystem_1
            .TickSystem.Add(e => {
                var t = this.BL0.FightCamera?.LogicComponent;
                t && t.CameraCollision?.GetIsMiddleCollision() && (t.ExitCameraGuideAtOnce(), h?.(),
                    this.Zsg && (TickSystem_1.TickSystem.Remove(this.Zsg.Id), this.Zsg = void 0),
                    Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Panoramic", 74,
                    "[环视]检测到相机碰撞, 退出CameraGuide")
            }, "LevelEventAdjustPlayerCamera_TryEnterCameraGuide")) : (Log_1.Log.CheckWarn() && Log_1.Log
            .Warn("Event", 74, "[环视]TryEnterCameraGuide 当前无法进入CameraGuide, 直接跳过"), h?.())
    }
    X6m() {
        var e = this.OPt?.Option,
            t = e.TargetType,
            i = t.EntityId,
            o = t.MovingFlow,
            t = t.MovingTimeParams,
            i = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(i);
        if (!i) return !1;
        var r = (0, IComponent_1.getComponent)(i.ComponentsData, "RangeComponent");
        if (!r) return !1;
        var s, a, n = Vector_1.Vector.Create();
        let l = 0;
        return "Cylinder" === r?.Shape?.Type && (r = r?.Shape, !(!(i = i.Transform?.Pos) || (s = r.Height, l = r
            .Radius, n.FromConfigVector(i), n.Z += s / 2, n.IsNearlyZero()) || (r = Vector_1.Vector
            .Create(), !(i = this.BL0.FightCamera.LogicComponent.PlayerLocation)) || ((s = Vector_1
                .Vector.Create())
            .X = i.X, s.Y = i.Y, s.Z = n.Z, a = Vector_1.Vector.Create(), n.Subtraction(s, a), a
            .Normalize(), a.MultiplyEqual(-l), n.Addition(a, r), Log_1.Log.CheckInfo() && Log_1.Log
            .Info("Event", 45, "[环视]FixedLookAt", ["normalVector", a], ["cameraFinalVector", r], [
                "cameraLocation", i
            ]), ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!0, e
                .PlayerMoveTag), this.BL0.FightCamera.LogicComponent.ExitSequenceDialogue(), this
            .Ytf(this.OPt), o ? (FlowController_1.FlowController.StartFlowForCallback(o
                .FlowListName, o.FlowId, o.StateId, this.W6m), this.eag(n, t?.FadeInTime ?? 1,
                1, t?.FadeOutTime ?? 1, !0, r, 75, !1, !0, 1, !1, () => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 45,
                        "[环视]ApplyCameraGuide 等待StartFlowForCallback")
                }, !0)) : this.eag(n, t?.FadeInTime ?? 1, (t?.AfterFadeInStayTime ?? .02) < .02 ?
                .02 : t?.AfterFadeInStayTime ?? .02, t?.FadeOutTime ?? 1, !0, r, 75, !1, !0, 1, !1,
                this.W6m, !0), 0)))
    }
    OnReset() {
        this.OPt = void 0, this.H6m && this.H6m.Valid() && this.H6m.Remove(), this.H6m = void 0, this.$6m &&
            this.$6m.Valid() && this.$6m.Remove(), this.$6m = void 0, this.Zsg && (TickSystem_1.TickSystem
                .Remove(this.Zsg.Id), this.Zsg = void 0)
    }
    OS0(e) {
        var t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e);
        if (t) {
            t = (0, IComponent_1.getComponent)(t.ComponentsData, "SceneActorRefComponent");
            if (t) {
                t = t.ZoneFollowCameraControllerRef;
                if (t && 0 !== t.length) {
                    for (const o of t) {
                        var i = this.PSp(e, o.PathName);
                        if (i) {
                            if (i instanceof UE.BP_ZoneFollowCameraController_C) return i;
                            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 104,
                                "区域焦点镜头引用不是BP_ZoneFollowCameraController_C", ["SceneActorRefEntityId", e], [
                                    "RefPath", o.PathName
                                ], ["ActorClass", i.GetClass()
                                    ?.GetName()
                                ])
                        }
                    }
                    Log_1.Log.CheckError() && Log_1.Log.Error("Event", 104, "未找到可用的区域焦点镜头BP引用", [
                        "SceneActorRefEntityId", e
                    ])
                } else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 104,
                    "区域焦点模式状态实体未配置ZoneFollowCameraControllerRef", ["SceneActorRefEntityId", e])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 104,
                "区域焦点模式状态实体未配置SceneActorRefComponent", ["SceneActorRefEntityId", e])
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 104, "区域焦点模式状态实体不存在", [
            "SceneActorRefEntityId", e
        ])
    }
    PSp(e, t) {
        var i = t.split(".");
        if (i.length < RefCompControllerBase_1.PATH_LENGTH) Log_1.Log.CheckError() && Log_1.Log.Error("Event",
            104, "区域焦点镜头BP路径错误", ["RefPath", t]);
        else {
            var i = i[1] + "." + i[2],
                o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)
                ?.Entity?.GetComponent(177);
            if (!o || o.IsValidPlatFormPath(i)) {
                o = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                        .KuroActorSubsystem.StaticClass())
                    .GetActor(new UE.FName(i));
                if (o?.IsValid()) return o;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 104, "区域焦点镜头BP未找到对应运行时Actor", [
                    "SceneActorRefEntityId", e
                ], ["RefPath", t])
            }
        }
    }
    K6m() {
        return !this.OPt?.Option?.Type || this.OPt.Option.Type !== IAction_1.EAdjustPlayerCamera.FixedLookAt &&
            this.OPt.Option.Type !== IAction_1.EAdjustPlayerCamera.ZoneFollow
    }
    Ytf(e) {
        var t = this.BL0.FightCamera.LogicComponent;
        t && ((e = e?.Option.GravityDirection) ? ((e = Vector_1.Vector.Create(GravityUtils_1.GravityUtils
                .GetGravityDirectionByConfigAndActor(e, void 0)))
            .Normalize(), t.SetCameraGravityMode(1, e)) : t.SetCameraGravityMode(2))
    }
    Q6C(e) {
        var t = this.BL0.FightCamera.LogicComponent;
        t && (e?.Option.IsDisableCollision ? t.LockCameraCollision(1) : t.UnlockCameraCollision(1))
    }
    X6C(e) {
        var t = this.BL0.FightCamera.LogicComponent;
        t && (e?.Option.IsDisableDither ? t.LockCameraNpcDither(1) : t.UnlockCameraNpcDither(1))
    }
    Xtf() {
        this.BL0.FightCamera.LogicComponent?.SetCameraGravityMode(2)
    }
}
exports.LevelEventAdjustPlayerCamera = LevelEventAdjustPlayerCamera;
//# sourceMappingURL=LevelEventAdjustPlayerCamera.js.map
