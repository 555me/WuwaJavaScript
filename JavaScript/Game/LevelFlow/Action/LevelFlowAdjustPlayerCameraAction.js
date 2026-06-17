"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowAdjustPlayerCameraAction = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CurveUtils_1 = require("../../../Core/Utils/Curve/CurveUtils"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RenderUtil_1 = require("../../Render/Utils/RenderUtil"),
    ConfigCurveUtils_1 = require("../../Utils/ConfigCurveUtils"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase"),
    IMMEDIATELY_FADE_CAMERA_TIME = .1,
    noAimGameplayTag = -1036349300;
class LevelFlowAdjustPlayerCameraAction extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.yLe = void 0, this.pDe = void 0, this.N4l = () => {
            this.FinishExecute(!0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AdjustCameraSync,
                this.N4l) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AdjustCameraSync,
                this.N4l)
        }
    }
    Init(e) {
        return this.pDe = e, this
    }
    OnExecute() {
        if (this.pDe) {
            const l = this.pDe;
            if (this.ILe(l)) {
                let t = !1;
                switch (l.Option.Type) {
                    case IAction_1.EAdjustPlayerCamera.Horizontal:
                        this.TLe(l, noAimGameplayTag), ControllerHolder_1.ControllerHolder.CameraController
                            .MainModel.FightCamera.LogicComponent.ApplyCameraSpline(l.Option.SplineEntityId, l
                                .Option.YawAngle, l.Option.PitchAngle, l.Option.FadeInTime), void 0 !== l.Option
                            .DepthOfField ? ControllerHolder_1.ControllerHolder.CameraController.MainModel
                            .FightCamera.LogicComponent.ApplyDepthOfField(l.Option.DepthOfField.Fstop, l.Option
                                .DepthOfField.Distance, l.Option.DepthOfField.BlurAmount, l.Option.DepthOfField
                                .BlurRadius) : ControllerHolder_1.ControllerHolder.CameraController.MainModel
                            .FightCamera.LogicComponent.ExitDepthOfField(), ControllerHolder_1.ControllerHolder
                            .CameraController.MainModel.SequenceCamera.PlayerComponent
                            .SetPlayCameraSequenceEnabled(!1), RenderUtil_1.RenderUtil
                            .CloseVelocityScreenSizeCull();
                        break;
                    case IAction_1.EAdjustPlayerCamera.Dialog:
                        this.TLe(l, noAimGameplayTag);
                        let e = l.Option.PitchAngle,
                            o = (void 0 !== e && (e = -e), l.Option.YawAngle);
                        void 0 !== o && (o += 180);
                        var r = this.yLe.DefaultConfig.get(1);
                        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera
                            .LogicComponent.AdjustDialogueCamera(l.Option.CenterPos, e, o, r);
                        break;
                    case IAction_1.EAdjustPlayerCamera.Fixed:
                        this.TLe(l, noAimGameplayTag);
                        var r = Vector_1.Vector.Create(),
                            i = Rotator_1.Rotator.Create();
                        r.Set(l.Option.CenterPos.X ?? 0, l.Option.CenterPos.Y ?? 0, l.Option.CenterPos.Z ?? 0),
                            i.Set(l.Option.CenterRot.Y ?? 0, l.Option.CenterRot.Z ?? 0, l.Option.CenterRot.X ??
                                0), ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera
                            .PlayerComponent.EnterFixSceneSubCamera(r, i, l.Option.Fov, l.Option.FadeInTime, l
                                .Option.FadeOutTime, 1, void 0, l.Option.BlendIn?.Type, l.Option.BlendIn
                                ?.BlendExp, l.Option.BlendOut?.Type, l.Option.BlendOut?.BlendExp);
                        break;
                    case IAction_1.EAdjustPlayerCamera.Basic:
                        l.Option.IsSynchronous && (t = !0, EventSystem_1.EventSystem.Add(EventDefine_1
                                .EEventName.AdjustCameraSync, this.N4l)), this.TLe(l), l.Option.SightUi &&
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetCameraAimVisible, !0, 0,
                                l.Option.SightUi);
                        break;
                    case IAction_1.EAdjustPlayerCamera.AxisLock:
                        r = l.Option.AxisRotate.Y ?? 0, i = l.Option.AxisRotate.Z ?? 0;
                        if (this.yLe.DefaultConfig.set(45, r), this.yLe.DefaultConfig.set(46, r), this.yLe
                            .DefaultConfig.set(60, i), this.yLe.DefaultConfig.set(61, i), l.Option.ScreenConfig)
                            if (Math.abs(ControllerHolder_1.ControllerHolder.CameraController.MainModel
                                    .CameraRotator.Pitch - r) <= l.Option.ScreenConfig.TriggerAngle && Math.abs(
                                    ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraRotator
                                    .Yaw - i) <= l.Option.ScreenConfig.TriggerAngle) this.TLe(l,
                                noAimGameplayTag);
                            else {
                                r = l.Option.ScreenConfig.FadeInTime;
                                const a = l.Option.ScreenConfig.FadeOutTime;
                                ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(0, 3,
                                    "LevelFlowAdjustPlayerCameraAction_AxisLock", () => {
                                        this.yLe.FadeInTime = IMMEDIATELY_FADE_CAMERA_TIME, this.TLe(l,
                                                noAimGameplayTag), ControllerHolder_1.ControllerHolder
                                            .LevelLoadingController.CloseLoading(0,
                                                "LevelFlowAdjustPlayerCameraAction_AxisLock", void 0, a)
                                    }, r)
                            }
                        else this.TLe(l, noAimGameplayTag);
                        break;
                    case IAction_1.EAdjustPlayerCamera.FirstPerson:
                        this.TLe(l, noAimGameplayTag), ControllerHolder_1.ControllerHolder.CameraController
                            .SetHideHeadEnable(!0, 0)
                }
                t || this.N4l()
            } else this.FinishExecute(!1)
        } else this.FinishExecute(!1)
    }
    ILe(e) {
        var o, t = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent
            .CameraConfigController;
        return t ? (o = e.Option.Type, (t = t.GetCameraConfigByTag(GameplayTagUtils_1.GameplayTagUtils
            .GetTagIdByName(o))) ? ((this.yLe = t)
            .Priority = e.Option.Priority, t.FadeInTime = e.Option.FadeInTime, t.FadeOutTime = e.Option
            .FadeOutTime, e.Option.FadeInCurve ? t.FadeInCurve = ConfigCurveUtils_1.ConfigCurveUtils
            .CreateCurveByBaseCurve(e.Option.FadeInCurve) : t.FadeInCurve = CurveUtils_1.CurveUtils
            .CreateCurve(0), e.Option.FadeOutCurve ? t.FadeOutCurve = ConfigCurveUtils_1
            .ConfigCurveUtils.CreateCurveByBaseCurve(e.Option.FadeOutCurve) : t.FadeOutCurve =
            CurveUtils_1.CurveUtils.CreateCurve(0), e.Option.ArmLength && 0 !== e.Option.ArmLength ? t
            .DefaultConfig.set(1, e.Option.ArmLength) : t.DefaultConfig.delete(1), e.Option
            .MinumArmLength && 0 !== e.Option.MinumArmLength ? t.DefaultConfig.set(2, e.Option
                .MinumArmLength) : t.DefaultConfig.delete(2), e.Option.MaxiumArmLength && 0 !== e.Option
            .MaxiumArmLength ? t.DefaultConfig.set(3, e.Option.MaxiumArmLength) : t.DefaultConfig
            .delete(3), e.Option.Offset.X && 0 !== e.Option.Offset.X ? t.DefaultConfig.set(6, e.Option
                .Offset.X) : t.DefaultConfig.delete(6), e.Option.Offset.Y && 0 !== e.Option.Offset.Y ? t
            .DefaultConfig.set(7, e.Option.Offset.Y) : t.DefaultConfig.delete(7), e.Option.Offset.Z &&
            0 !== e.Option.Offset.Z ? t.DefaultConfig.set(8, e.Option.Offset.Z) : t.DefaultConfig
            .delete(8), e.Option.Fov && 0 !== e.Option.Fov ? t.DefaultConfig.set(5, e.Option.Fov) : t
            .DefaultConfig.delete(5), void 0 === e.Option.IsDisableResetFocus ? t.DefaultConfig.delete(
                56) : t.DefaultConfig.set(56, e.Option.IsDisableResetFocus ? 1 : 0), e.Option.Type !==
            IAction_1.EAdjustPlayerCamera.Basic && e.Option.Type !== IAction_1.EAdjustPlayerCamera
            .FirstPerson || (void 0 !== e.Option.YawLimitMax ? t.DefaultConfig.set(34, e.Option
                    .YawLimitMax) : t.DefaultConfig.delete(34), void 0 !== e.Option.YawLimitMin ? t
                .DefaultConfig.set(33, e.Option.YawLimitMin) : t.DefaultConfig.delete(33), void 0 !== e
                .Option.PitchLimitMax ? t.DefaultConfig.set(46, e.Option.PitchLimitMax) : t
                .DefaultConfig.delete(46), void 0 !== e.Option.PitchLimitMin ? t.DefaultConfig.set(45, e
                    .Option.PitchLimitMin) : t.DefaultConfig.delete(45)), !0) : (Log_1.Log
        .CheckError() && Log_1.Log.Error("Event", 38, "没有找到对应Tag的镜头配置", ["tag", o]), !1)) : (Log_1.Log
            .CheckError() && Log_1.Log.Error("Event", 38, "CameraConfigController不存在"), !1)
    }
    TLe(e, o = void 0) {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent
            ?.CameraConfigController.EnableHookConfig(e.Option.Type, o), Global_1.Global.BaseCharacter &&
            ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1.Global.BaseCharacter.EntityId)
            ?.Entity?.GetComponent(69)
            ?.InterruptAutoMoving("进入相机调整AdjustPlayerCamera", !0)
    }
}
exports.LevelFlowAdjustPlayerCameraAction = LevelFlowAdjustPlayerCameraAction;
//# sourceMappingURL=LevelFlowAdjustPlayerCameraAction.js.map
