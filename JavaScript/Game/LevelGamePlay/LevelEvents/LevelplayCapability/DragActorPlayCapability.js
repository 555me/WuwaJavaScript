"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DragActorPlayCapability = exports.DragActorPlayCameraConfigDataComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
Capability_1 = require("../../../Capability/Capability");
CapabilityData_1 = require("../../../Capability/CapabilityData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
OperationRestrictUtils_1 = require("../../OperationRestrict/OperationRestrictUtils");
class DragActorPlayCameraConfigDataComponent extends CapabilityData_1.CapabilityData
{
    constructor()
    {
        super(...arguments);
        this.CameraConfig = void 0
    }
    OnAdded()
    {}
    OnRemoved()
    {}
}
exports.DragActorPlayCameraConfigDataComponent = DragActorPlayCameraConfigDataComponent;
class DragActorPlayCapability extends Capability_1.Capability
{
    Setup()
    {}
    PreTick(a)
    {}
    TickActive(a)
    {}
    ShouldActivate()
    {
        return void 0 !== (this.OwnerGameObject?.GetCapabilityData(DragActorPlayCameraConfigDataComponent))?.CameraConfig
    }
    ShouldDeactivate()
    {
        return !1
    }
    OnActivated()
    {
        var a, t, r;
        e = this.OwnerGameObject?.GetCapabilityData(DragActorPlayCameraConfigDataComponent);
        void 0 === e?.CameraConfig ? Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 73, "[DragActorPlayCapability] OnActivated: CameraConfig 未注入，跳过") : (a = (ModelManager_1.ModelManager.CameraModel?.GetSeparateCameraModel())?.SceneCamera?.PlayerComponent) ? ((t = Vector_1.Vector.Create()).Set(e.CameraConfig.CenterPos.X ?? 0, e.CameraConfig.CenterPos.Y ?? 0, e.CameraConfig.CenterPos.Z ?? 0), (r = Rotator_1.Rotator.Create()).Set(e.CameraConfig.CenterRot.Y ?? 0, e.CameraConfig.CenterRot.Z ?? 0, e.CameraConfig.CenterRot.X ?? 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Capability", 73, "[DragActorPlayCapability] EnterFixSceneSubCamera", ["Fov", e.CameraConfig.Fov], ["FadeIn", e.CameraConfig.FadeInTime]), OperationRestrictUtils_1.OperationRestrictUtils.SetOperationRestrictByOption(
        {
            Type: IAction_1.EPlayerOperationType.DisableAll
        }), a.EnterFixSceneSubCamera(t, r, e.CameraConfig.Fov, e.CameraConfig.FadeInTime, e.CameraConfig.FadeOutTime, 1, () =>
        {
            OperationRestrictUtils_1.OperationRestrictUtils.SetOperationRestrictByOption(
            {
                Type: IAction_1.EPlayerOperationType.EnableAll
            }), 2 !== this.GetState() ? Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 73, "[DragActorPlayCapability] Camera Entered, 但状态不是 Active，跳过") : (ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.OpenSplineConstrainedDragView(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Capability", 73, "[DragActorPlayCapability] Camera Entered, OpenSplineConstrainedDragView"))
        }, 0, 0, 0, 0, !1, void 0, !1, void 0, "DragActorPlayCapability.OnActivated", void 0, void 0, void 0, !1,
        {
            MustCallback: !0
        })) : Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 73, "[DragActorPlayCapability] OnActivated: SceneCamera.PlayerComponent 不存在")
    }
    OnDeactivated()
    {
        ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.CloseSplineConstrainedDragView();
        var a;
        t = ControllerHolder_1.ControllerHolder.CameraController?.MainModel?.FightCamera?.LogicComponent;
        void 0 !== t ? (a = (this.OwnerGameObject?.GetCapabilityData(DragActorPlayCameraConfigDataComponent))?.CameraConfig?.FadeOutTime, t.RestoreCameraFromAdjust(a)) : this.ZYa("OnDeactivated", "FightCamera.LogicComponent 不存在")
    }
    ZYa(a, t)
    {
        t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Capability", 73, "[DragActorPlayCapability] 异常", t, ["stage", a], ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 73, "[DragActorPlayCapability] 异常", ["stage", a], ["error", t])
    }
}
exports.DragActorPlayCapability = DragActorPlayCapability;
//# sourceMappingURL=DragActorPlayCapability.js.map
