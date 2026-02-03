"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventAdjustPlayerCamera = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    TickSystem_1 = require("../../../Core/Tick/TickSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    CurveUtils_1 = require("../../../Core/Utils/Curve/CurveUtils"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    SceneCameraDisplayComponent_1 = require("../../Camera/SceneCameraDisplayComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GameSettingsUtils_1 = require("../../GameSettings/GameSettingsUtils"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FlowController_1 = require("../../Module/Plot/Flow/FlowController"),
    RenderUtil_1 = require("../../Render/Utils/RenderUtil"),
    ConfigCurveUtils_1 = require("../../Utils/ConfigCurveUtils"),
    GravityUtils_1 = require("../../Utils/GravityUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    IMMEDIATELY_FADE_CAMERA_TIME = .1,
    noAimGameplayTag = -1036349300;
class LevelEventAdjustPlayerCamera extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.yLe = void 0, this.$Jd = new SceneCameraDisplayComponent_1.CameraAberrationView, this.cz = Vector_1.Vector.Create(), this.OPt = void 0, this.H6m = void 0, this.$6m = void 0, this.Jsg = void 0, this.N4l = () => {
            this.FinishExecute(!0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AdjustCameraSync, this.N4l) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AdjustCameraSync, this.N4l)
        }, this.W6m = () => {
            if (ControllerHolder_1.ControllerHolder.CameraController.SceneCamera?.PlayerComponent?.IsDefaultSubCameraValid())
                if (this.OPt) {
                    var e = this.OPt.Option.TargetType.CutCameraConfig;
                    if (e?.CameraParams) {
                        const o = e?.CutFlow;
                        var t = Vector_1.Vector.Create(),
                            r = Rotator_1.Rotator.Create();
                        t.FromConfigVector(e.CameraParams.Pos), r.Pitch = e?.CameraParams.Rot.Y ?? 0, r.Yaw = e?.CameraParams.Rot.Z ?? 0, r.Roll = e?.CameraParams.Rot.X ?? 0, GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(0), ControllerHolder_1.ControllerHolder.CameraController.SceneCamera.PlayerComponent.EnterFixSceneSubCamera(t, r, e?.CameraParams.Fov ?? 75, 0, 0, 1, () => {
                            GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(1), o ? FlowController_1.FlowController.StartFlowForCallback(o.FlowListName, o.FlowId, o.StateId, this.Q6m) : this.Q6m()
                        })
                    } else this.Q6m()
                } else this.Q6m();
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 74, "[环视]FixedLookAtCallback 场景子相机不可用, 结束环视"), ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!1, void 0), this.FinishExecute(!1)
        }, this.Q6m = () => {
            var e = (this.OPt?.Option)?.TargetType;
            if (GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(0), e) {
                var t = (e.CutCameraConfig?.CutTimeParams?.CutStayTime ?? .02) < .02 ? .02 : e.CutCameraConfig?.CutTimeParams?.CutStayTime ?? .02;
                const r = (e.MovingTimeParams?.BeforeFadeOutStayTime ?? .02) < .02 ? .02 : e.MovingTimeParams?.BeforeFadeOutStayTime ?? .02;
                this.H6m = TimerSystem_1.TimerSystem.Delay(() => {
                    ControllerHolder_1.ControllerHolder.CameraController.SceneCamera.PlayerComponent.ExitFixSceneSubCamera(() => {
                        GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(1), this.$6m = TimerSystem_1.TimerSystem.Delay(() => {
                            ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!1, void 0), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraGuideFinishStaying(), this.Xtf(), this.FinishExecute(!0)
                        }, 1e3 * r)
                    }, !1)
                }, 1e3 * t)
            } else ControllerHolder_1.ControllerHolder.CameraController.SceneCamera.PlayerComponent.ExitFixSceneSubCamera(() => {
                GameSettingsUtils_1.GameSettingsUtils.ApplyMotionBlur(1), this.$6m = TimerSystem_1.TimerSystem.Delay(() => {
                    ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!1, void 0), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraGuideFinishStaying(), this.Xtf(), this.FinishExecute(!0)
                }, 20)
            }, !1)
        }
    }
    ExecuteNew(e, t) {
        const i = e;
        if (i) {
            if (this.OPt = i, Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 38, "进入相机调整"), this.K6m())
                if (!this.ILe(i)) return void this.FinishExecute(!1);
            let o = !1;
            switch (i.Option.Type) {
                case IAction_1.EAdjustPlayerCamera.Horizontal:
                    this.TLe(i, noAimGameplayTag), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ApplyCameraSpline(i.Option.SplineEntityId, i.Option.YawAngle, i.Option.PitchAngle, i.Option.FadeInTime), void 0 !== i.Option.DepthOfField ? ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ApplyDepthOfField(i.Option.DepthOfField.Fstop, i.Option.DepthOfField.Distance, i.Option.DepthOfField.BlurAmount, i.Option.DepthOfField.BlurRadius) : ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ExitDepthOfField(), ControllerHolder_1.ControllerHolder.CameraController.SequenceCamera.PlayerComponent.SetPlayCameraSequenceEnabled(!1), RenderUtil_1.RenderUtil.CloseVelocityScreenSizeCull();
                    break;
                case IAction_1.EAdjustPlayerCamera.Dialog:
                    this.TLe(i, noAimGameplayTag);
                    let e = i.Option.PitchAngle,
                        t = (void 0 !== e && (e = -e), i.Option.YawAngle);
                    void 0 !== t && (t += 180);
                    var l = this.yLe.DefaultConfig.get(1);
                    ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.AdjustDialogueCamera(i.Option.CenterPos, e, t, l);
                    break;
                case IAction_1.EAdjustPlayerCamera.Fixed:
                    this.TLe(i, noAimGameplayTag);
                    var l = Vector_1.Vector.Create(),
                        s = Rotator_1.Rotator.Create();
                    l.Set(i.Option.CenterPos.X ?? 0, i.Option.CenterPos.Y ?? 0, i.Option.CenterPos.Z ?? 0), s.Set(i.Option.CenterRot.Y ?? 0, i.Option.CenterRot.Z ?? 0, i.Option.CenterRot.X ?? 0);
                    let r = void 0;
                    i.Option.OrthogonalConfig && (this.cz.Set(i.Option.OrthogonalConfig.BasePoint.X ?? 0, i.Option.OrthogonalConfig.BasePoint.Y ?? 0, i.Option.OrthogonalConfig.BasePoint.Z ?? 0), a = i.Option.OrthogonalConfig.FadeInTime ?? 0, n = i.Option.OrthogonalConfig.FadeOutTime ?? 0, this.$Jd.Set(this.cz, a, n, i.Option.FadeOutTime), r = this.$Jd), ControllerHolder_1.ControllerHolder.CameraController.SceneCamera.PlayerComponent.EnterFixSceneSubCamera(l, s, i.Option.Fov, i.Option.FadeInTime, i.Option.FadeOutTime, 1, void 0, i.Option.BlendIn?.Type, i.Option.BlendIn?.BlendExp, i.Option.BlendOut?.Type, i.Option.BlendOut?.BlendExp, !!i.Option.OrthogonalConfig, r);
                    break;
                case IAction_1.EAdjustPlayerCamera.Basic:
                    i.Option.IsSynchronous && (o = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AdjustCameraSync, this.N4l)), this.TLe(i), i.Option.SightUi && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetCameraAimVisible, !0, 0, i.Option.SightUi);
                    break;
                case IAction_1.EAdjustPlayerCamera.AxisLock:
                    var a = i.Option.AxisRotate.Y ?? 0,
                        n = i.Option.AxisRotate.Z ?? 0;
                    if (this.yLe.DefaultConfig.set(45, a), this.yLe.DefaultConfig.set(46, a), this.yLe.DefaultConfig.set(60, n), this.yLe.DefaultConfig.set(61, n), i.Option.ScreenConfig)
                        if (Math.abs(ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Pitch - a) <= i.Option.ScreenConfig.TriggerAngle && Math.abs(ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Yaw - n) <= i.Option.ScreenConfig.TriggerAngle) this.TLe(i, noAimGameplayTag);
                        else {
                            l = i.Option.ScreenConfig.FadeInTime;
                            const _ = i.Option.ScreenConfig.FadeOutTime;
                            ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(0, 3, () => {
                                this.yLe.FadeInTime = IMMEDIATELY_FADE_CAMERA_TIME, this.TLe(i, noAimGameplayTag), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0, void 0, _)
                            }, l)
                        }
                    else this.TLe(i, noAimGameplayTag);
                    break;
                case IAction_1.EAdjustPlayerCamera.FirstPerson:
                    this.TLe(i, noAimGameplayTag), ControllerHolder_1.ControllerHolder.CameraController.SetHideHeadEnable(!0, 0), i.Option.HidePlayer && ModelManager_1.ModelManager.CameraModel.SetHidePlayer(!0);
                    break;
                case IAction_1.EAdjustPlayerCamera.FixedLookAt:
                    return void(!this.X6m() && (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 74, "当前不能调整相机!"), this.FinishExecute(!1)))
            }
            o || this.N4l()
        } else this.FinishExecute(!1)
    }
    ILe(e) {
        var t, r = ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraConfigController;
        return r ? (t = e.Option.Type, (r = r.GetCameraConfigByTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t))) ? ((this.yLe = r).Priority = e.Option.Priority, r.FadeInTime = e.Option.FadeInTime, r.FadeOutTime = e.Option.FadeOutTime, e.Option.FadeInCurve ? r.FadeInCurve = ConfigCurveUtils_1.ConfigCurveUtils.CreateCurveByBaseCurve(e.Option.FadeInCurve) : r.FadeInCurve = CurveUtils_1.CurveUtils.CreateCurve(0), e.Option.FadeOutCurve ? r.FadeOutCurve = ConfigCurveUtils_1.ConfigCurveUtils.CreateCurveByBaseCurve(e.Option.FadeOutCurve) : r.FadeOutCurve = CurveUtils_1.CurveUtils.CreateCurve(0), e.Option.ArmLength && 0 !== e.Option.ArmLength ? r.DefaultConfig.set(1, e.Option.ArmLength) : r.DefaultConfig.delete(1), e.Option.MinumArmLength && 0 !== e.Option.MinumArmLength ? r.DefaultConfig.set(2, e.Option.MinumArmLength) : r.DefaultConfig.delete(2), e.Option.MaxiumArmLength && 0 !== e.Option.MaxiumArmLength ? r.DefaultConfig.set(3, e.Option.MaxiumArmLength) : r.DefaultConfig.delete(3), e.Option.Offset.X && 0 !== e.Option.Offset.X ? r.DefaultConfig.set(6, e.Option.Offset.X) : r.DefaultConfig.delete(6), e.Option.Offset.Y && 0 !== e.Option.Offset.Y ? r.DefaultConfig.set(7, e.Option.Offset.Y) : r.DefaultConfig.delete(7), e.Option.Offset.Z && 0 !== e.Option.Offset.Z ? r.DefaultConfig.set(8, e.Option.Offset.Z) : r.DefaultConfig.delete(8), e.Option.Fov && 0 !== e.Option.Fov ? r.DefaultConfig.set(5, e.Option.Fov) : r.DefaultConfig.delete(5), void 0 === e.Option.IsDisableResetFocus ? r.DefaultConfig.delete(56) : r.DefaultConfig.set(56, e.Option.IsDisableResetFocus ? 1 : 0), e.Option.Type === IAction_1.EAdjustPlayerCamera.Basic || e.Option.Type === IAction_1.EAdjustPlayerCamera.FirstPerson ? (void 0 !== e.Option.YawLimitMax ? r.DefaultConfig.set(34, e.Option.YawLimitMax) : r.DefaultConfig.delete(34), void 0 !== e.Option.YawLimitMin ? r.DefaultConfig.set(33, e.Option.YawLimitMin) : r.DefaultConfig.delete(33), void 0 !== e.Option.PitchLimitMax ? r.DefaultConfig.set(46, e.Option.PitchLimitMax) : r.DefaultConfig.delete(46), void 0 !== e.Option.PitchLimitMin ? r.DefaultConfig.set(45, e.Option.PitchLimitMin) : r.DefaultConfig.delete(45)) : e.Option.Type === IAction_1.EAdjustPlayerCamera.Horizontal && (void 0 !== e.Option.OffsetInMovementDirection?.MinInterpolationSpeed ? r.DefaultConfig.set(70, 4) : r.DefaultConfig.delete(70), void 0 !== e.Option.OffsetInMovementDirection?.MinInterpolationSpeed ? r.DefaultConfig.set(47, e.Option.OffsetInMovementDirection.MinInterpolationSpeed) : r.DefaultConfig.delete(47), void 0 !== e.Option.OffsetInMovementDirection?.MaxInterpolationSpeed ? r.DefaultConfig.set(48, e.Option.OffsetInMovementDirection.MaxInterpolationSpeed) : r.DefaultConfig.delete(48), void 0 !== e.Option.OffsetInMovementDirection?.OffsetDistance1 ? r.DefaultConfig.set(49, e.Option.OffsetInMovementDirection.OffsetDistance1) : r.DefaultConfig.delete(49), void 0 !== e.Option.OffsetInMovementDirection?.OffsetDistance2 ? r.DefaultConfig.set(50, e.Option.OffsetInMovementDirection.OffsetDistance2) : r.DefaultConfig.delete(50), void 0 !== e.Option.OffsetInMovementDirection?.StartupWaitTime ? r.DefaultConfig.set(111, e.Option.OffsetInMovementDirection.StartupWaitTime * MathUtils_1.MathUtils.MillisecondToSecond) : r.DefaultConfig.delete(111), void 0 !== e.Option.OffsetInMovementDirection?.CenteringWaitTime ? r.DefaultConfig.set(112, e.Option.OffsetInMovementDirection.CenteringWaitTime * MathUtils_1.MathUtils.MillisecondToSecond) : r.DefaultConfig.delete(112)), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 38, "没有找到对应Tag的镜头配置", ["tag", t]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 38, "CameraConfigController不存在"), !1)
    }
    TLe(e, t = void 0) {
        this.Ytf(e), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent?.CameraConfigController.EnableHookConfig(e.Option.Type, t), Global_1.Global.BaseCharacter && ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1.Global.BaseCharacter.EntityId)?.Entity?.GetComponent(67)?.InterruptAutoMoving("进入相机调整AdjustPlayerCamera", !0)
    }
    OnUpdateGuarantee() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction, this.Type, this.BaseContext, {
            Name: "RestorePlayerCameraAdjustment"
        }, !0)
    }
    Zsg(e, t, r, o, i, l, s, a = !1, n = !1, _ = 0, v = !1, d, h = !1) {
        ControllerHolder_1.ControllerHolder.PanoramicController.CheckCanEnterCameraGuide() ? (ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ApplyCameraGuide(e, t, r, o, i, l, s, a, n, _, v, d, h), this.Jsg && (TickSystem_1.TickSystem.Remove(this.Jsg.Id), this.Jsg = void 0), this.Jsg = TickSystem_1.TickSystem.Add(e => {
            var t = ControllerHolder_1.ControllerHolder.CameraController.FightCamera?.LogicComponent;
            t && t.CameraCollision?.GetIsMiddleCollision() && (t.ExitCameraGuideAtOnce(), d?.(), this.Jsg && (TickSystem_1.TickSystem.Remove(this.Jsg.Id), this.Jsg = void 0), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Panoramic", 74, "[环视]检测到相机碰撞, 退出CameraGuide")
        }, "LevelEventAdjustPlayerCamera_TryEnterCameraGuide")) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 74, "[环视]TryEnterCameraGuide 当前无法进入CameraGuide, 直接跳过"), d?.())
    }
    X6m() {
        var e = this.OPt?.Option,
            t = e.TargetType,
            r = t.EntityId,
            o = t.MovingFlow,
            t = t.MovingTimeParams,
            r = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(r);
        if (!r) return !1;
        var i = (0, IComponent_1.getComponent)(r.ComponentsData, "RangeComponent");
        if (!i) return !1;
        var l, s, a = Vector_1.Vector.Create();
        let n = 0;
        return "Cylinder" === i?.Shape?.Type && (i = i?.Shape, !(!(r = r.Transform?.Pos) || (l = i.Height, n = i.Radius, a.FromConfigVector(r), a.Z += l / 2, a.IsNearlyZero()) || (i = Vector_1.Vector.Create(), !(r = ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.PlayerLocation)) || ((l = Vector_1.Vector.Create()).X = r.X, l.Y = r.Y, l.Z = a.Z, s = Vector_1.Vector.Create(), a.Subtraction(l, s), s.Normalize(), s.MultiplyEqual(-n), a.Addition(s, i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 45, "[环视]FixedLookAt", ["normalVector", s], ["cameraFinalVector", i], ["cameraLocation", r]), ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!0, e.PlayerMoveTag), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ExitSequenceDialogue(), this.Ytf(this.OPt), o ? (FlowController_1.FlowController.StartFlowForCallback(o.FlowListName, o.FlowId, o.StateId, this.W6m), this.Zsg(a, t?.FadeInTime ?? 1, 1, t?.FadeOutTime ?? 1, !0, i, 75, !1, !0, 1, !1, () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 45, "[环视]ApplyCameraGuide 等待StartFlowForCallback")
        }, !0)) : this.Zsg(a, t?.FadeInTime ?? 1, (t?.AfterFadeInStayTime ?? .02) < .02 ? .02 : t?.AfterFadeInStayTime ?? .02, t?.FadeOutTime ?? 1, !0, i, 75, !1, !0, 1, !1, this.W6m, !0), 0)))
    }
    OnReset() {
        this.OPt = void 0, this.H6m && this.H6m.Valid() && this.H6m.Remove(), this.H6m = void 0, this.$6m && this.$6m.Valid() && this.$6m.Remove(), this.$6m = void 0, this.Jsg && (TickSystem_1.TickSystem.Remove(this.Jsg.Id), this.Jsg = void 0)
    }
    K6m() {
        return !this.OPt?.Option?.Type || this.OPt.Option.Type !== IAction_1.EAdjustPlayerCamera.FixedLookAt
    }
    Ytf(e) {
        var t = ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent;
        t && ((e = e?.Option.GravityDirection) ? ((e = Vector_1.Vector.Create(GravityUtils_1.GravityUtils.GetGravityDirectionByConfigAndActor(e, void 0))).Normalize(), t.SetCameraGravityMode(1, e)) : t.SetCameraGravityMode(2))
    }
    Xtf() {
        ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent?.SetCameraGravityMode(2)
    }
}
exports.LevelEventAdjustPlayerCamera = LevelEventAdjustPlayerCamera;
//# sourceMappingURL=LevelEventAdjustPlayerCamera.js.map