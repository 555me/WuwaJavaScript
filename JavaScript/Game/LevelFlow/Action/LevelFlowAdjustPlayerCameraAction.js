"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelFlowAdjustPlayerCameraAction = void 0;
const Log_1 = require("../../../Core/Common/Log");
CurveUtils_1 = require("../../../Core/Utils/Curve/CurveUtils");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
CameraModel_1 = require("../../Camera/CameraModel");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
RenderUtil_1 = require("../../Render/Utils/RenderUtil");
ConfigCurveUtils_1 = require("../../Utils/ConfigCurveUtils");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
IMMEDIATELY_FADE_CAMERA_TIME = .1;
noAimGameplayTag = -1036349300;
class LevelFlowAdjustPlayerCameraAction extends LevelFlowActionBase_1.LevelFlowActionBase
{
    constructor()
    {
        super(...arguments);
        this.yLe = void 0;
        this.pDe = void 0;
        this.N4l = e =>
        {
            e === CameraModel_1.MAIN_CAMERA && (this.FinishExecute(!0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AdjustCameraSync; this.N4l)) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AdjustCameraSync; this.N4l)
        }
    }
    Init(e)
    {
        return this.pDe = e, this
    }
    OnExecute()
    {
        if (this.pDe)
        {
            const i = this.pDe;
            if (this.ILe(i))
            {
                let r = !1;
                switch (i.Option.Type)
                {
                    case IAction_1.EAdjustPlayerCamera.Horizontal:
                        this.TLe(i, noAimGameplayTag), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ApplyCameraSpline(i.Option.SplineEntityId, i.Option.YawAngle, i.Option.PitchAngle, i.Option.FadeInTime), void 0 !== i.Option.DepthOfField ? ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ApplyDepthOfField(i.Option.DepthOfField.Fstop, i.Option.DepthOfField.Distance, i.Option.DepthOfField.BlurAmount, i.Option.DepthOfField.BlurRadius) : ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ExitDepthOfField(), ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera.PlayerComponent.SetPlayCameraSequenceEnabled(!1), RenderUtil_1.RenderUtil.CloseVelocityScreenSizeCull();
                        break;
                    case IAction_1.EAdjustPlayerCamera.Dialog:
                        this.TLe(i, noAimGameplayTag);
                        let e = i.Option.PitchAngle;
                        o = (void 0 !== e && (e = -e), i.Option.YawAngle);
                        void 0 !== o && (o += 180);
                        var t = this.yLe.DefaultConfig.get(1);
                        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.AdjustDialogueCamera(i.Option.CenterPos, e, o, t);
                        break;
                    case IAction_1.EAdjustPlayerCamera.Fixed:
                        this.TLe(i, noAimGameplayTag);
                        var t = Vector_1.Vector.Create();
                        l = Rotator_1.Rotator.Create();
                        t.Set(i.Option.CenterPos.X ?? 0, i.Option.CenterPos.Y ?? 0, i.Option.CenterPos.Z ?? 0);
                        l.Set(i.Option.CenterRot.Y ?? 0, i.Option.CenterRot.Z ?? 0, i.Option.CenterRot.X ?? 0), ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.PlayerComponent.EnterFixSceneSubCamera(t, l, i.Option.Fov, i.Option.FadeInTime, i.Option.FadeOutTime, 1, void 0, i.Option.BlendIn?.Type, i.Option.BlendIn?.BlendExp, i.Option.BlendOut?.Type, i.Option.BlendOut?.BlendExp), !0 === i.Option.HidePlayer && ControllerHolder_1.ControllerHolder.CameraController.MainModel.SetHidePlayer(!0, !0);
                        break;
                    case IAction_1.EAdjustPlayerCamera.Basic:
                        i.Option.IsSynchronous && (r = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AdjustCameraSync; this.N4l));
                        this.TLe(i), i.Option.SightUi && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetCameraAimVisible, !0, 0, i.Option.SightUi);
                        break;
                    case IAction_1.EAdjustPlayerCamera.AxisLock:
                        t = i.Option.AxisRotate.Y ?? 0;
                        l = i.Option.AxisRotate.Z ?? 0;
                        if (this.yLe.DefaultConfig.set(45, t); this.yLe.DefaultConfig.set(46, t); this.yLe.DefaultConfig.set(60, l); this.yLe.DefaultConfig.set(61, l), i.Option.ScreenConfig)
                            if (Math.abs(ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraRotator.Pitch - t) <= i.Option.ScreenConfig.TriggerAngle && Math.abs(ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraRotator.Yaw - l) <= i.Option.ScreenConfig.TriggerAngle) this.TLe(i, noAimGameplayTag), !0 === i.Option.HidePlayer && ControllerHolder_1.ControllerHolder.CameraController.MainModel.SetHidePlayer(!0, !0);
                            else
                            {
                                t = i.Option.ScreenConfig.FadeInTime;
                                const a = i.Option.ScreenConfig.FadeOutTime;
                                n = !0 === i.Option.HidePlayer;
                                ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(0, 3, "LevelFlowAdjustPlayerCameraAction_AxisLock", () =>
                                {
                                    this.yLe.FadeInTime = IMMEDIATELY_FADE_CAMERA_TIME;
                                    this.TLe(i, noAimGameplayTag), n && ControllerHolder_1.ControllerHolder.CameraController.MainModel.SetHidePlayer(!0, !0), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0, "LevelFlowAdjustPlayerCameraAction_AxisLock", void 0, a)
                                }, t)
                            }
                        else this.TLe(i, noAimGameplayTag), !0 === i.Option.HidePlayer && ControllerHolder_1.ControllerHolder.CameraController.MainModel.SetHidePlayer(!0, !0);
                        break;
                    case IAction_1.EAdjustPlayerCamera.FirstPerson:
                        this.TLe(i, noAimGameplayTag), ControllerHolder_1.ControllerHolder.CameraController.SetHideHeadEnable(!0, 0), !0 === i.Option.HidePlayer && ControllerHolder_1.ControllerHolder.CameraController.MainModel.SetHidePlayer(!0)
                }
                r || this.N4l(CameraModel_1.MAIN_CAMERA)
            }
            else this.FinishExecute(!1)
        }
        else this.FinishExecute(!1)
    }
    ILe(e)
    {
        var o;
        r = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraConfigController;
        return r ? (o = e.Option.Type, (r = r.GetCameraConfigByTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(o))) ? ((this.yLe = r).Priority = e.Option.Priority; r.FadeInTime = e.Option.FadeInTime; r.FadeOutTime = e.Option.FadeOutTime, e.Option.FadeInCurve ? r.FadeInCurve = ConfigCurveUtils_1.ConfigCurveUtils.CreateCurveByBaseCurve(e.Option.FadeInCurve) : r.FadeInCurve = CurveUtils_1.CurveUtils.CreateCurve(0), e.Option.FadeOutCurve ? r.FadeOutCurve = ConfigCurveUtils_1.ConfigCurveUtils.CreateCurveByBaseCurve(e.Option.FadeOutCurve) : r.FadeOutCurve = CurveUtils_1.CurveUtils.CreateCurve(0), e.Option.ArmLength && 0 !== e.Option.ArmLength ? r.DefaultConfig.set(1, e.Option.ArmLength) : r.DefaultConfig.delete(1), e.Option.MinumArmLength && 0 !== e.Option.MinumArmLength ? r.DefaultConfig.set(2, e.Option.MinumArmLength) : r.DefaultConfig.delete(2), e.Option.MaxiumArmLength && 0 !== e.Option.MaxiumArmLength ? r.DefaultConfig.set(3, e.Option.MaxiumArmLength) : r.DefaultConfig.delete(3), e.Option.Offset.X && 0 !== e.Option.Offset.X ? r.DefaultConfig.set(6, e.Option.Offset.X) : r.DefaultConfig.delete(6), e.Option.Offset.Y && 0 !== e.Option.Offset.Y ? r.DefaultConfig.set(7, e.Option.Offset.Y) : r.DefaultConfig.delete(7), e.Option.Offset.Z && 0 !== e.Option.Offset.Z ? r.DefaultConfig.set(8, e.Option.Offset.Z) : r.DefaultConfig.delete(8), e.Option.Fov && 0 !== e.Option.Fov ? r.DefaultConfig.set(5, e.Option.Fov) : r.DefaultConfig.delete(5), void 0 === e.Option.IsDisableResetFocus ? r.DefaultConfig.delete(56) : r.DefaultConfig.set(56, e.Option.IsDisableResetFocus ? 1 : 0), e.Option.Type !== IAction_1.EAdjustPlayerCamera.Basic && e.Option.Type !== IAction_1.EAdjustPlayerCamera.FirstPerson || (void 0 !== e.Option.YawLimitMax ? r.DefaultConfig.set(34, e.Option.YawLimitMax) : r.DefaultConfig.delete(34), void 0 !== e.Option.YawLimitMin ? r.DefaultConfig.set(33, e.Option.YawLimitMin) : r.DefaultConfig.delete(33), void 0 !== e.Option.PitchLimitMax ? r.DefaultConfig.set(46, e.Option.PitchLimitMax) : r.DefaultConfig.delete(46), void 0 !== e.Option.PitchLimitMin ? r.DefaultConfig.set(45, e.Option.PitchLimitMin) : r.DefaultConfig.delete(45)), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 39, "没有找到对应Tag的镜头配置", ["tag", o]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 39, "CameraConfigController不存在"), !1)
    }
    TLe(e; o = void 0)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent?.CameraConfigController.EnableHookConfig(e.Option.Type, o), Global_1.Global.BaseCharacter && ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1.Global.BaseCharacter.EntityId)?.Entity?.GetComponent(71)?.InterruptAutoMoving("进入相机调整AdjustPlayerCamera", !0)
    }
}
exports.LevelFlowAdjustPlayerCameraAction = LevelFlowAdjustPlayerCameraAction;
//# sourceMappingURL=LevelFlowAdjustPlayerCameraAction.js.map
