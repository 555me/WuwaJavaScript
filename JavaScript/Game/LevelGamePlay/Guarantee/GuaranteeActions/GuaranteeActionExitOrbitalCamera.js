"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuaranteeActionExitOrbitalCamera = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
GuaranteeActionBase_1 = require("./GuaranteeActionBase");
class GuaranteeActionExitOrbitalCamera extends GuaranteeActionBase_1.GuaranteeActionBase
{
    OnExecute(e)
    {
        ModelManager_1.ModelManager.PlotModel?.PlotProgressSequence.IsPlaying ? ModelManager_1.ModelManager.PlotModel.PlotProgressSequence.Stop() : ControllerHolder_1.ControllerHolder.CameraController.MainModel.OrbitalCamera.PlayerComponent.StopCameraOrbital()
    }
}
exports.GuaranteeActionExitOrbitalCamera = GuaranteeActionExitOrbitalCamera;
//# sourceMappingURL=GuaranteeActionExitOrbitalCamera.js.map
