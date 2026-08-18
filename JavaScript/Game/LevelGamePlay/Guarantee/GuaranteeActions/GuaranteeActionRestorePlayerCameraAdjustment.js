"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuaranteeActionRestorePlayerCameraAdjustment = void 0;
const Log_1 = require("../../../../Core/Common/Log");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
CameraModel_1 = require("../../../Camera/CameraModel");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
GuaranteeActionBase_1 = require("./GuaranteeActionBase");
class GuaranteeActionRestorePlayerCameraAdjustment extends GuaranteeActionBase_1.GuaranteeActionBase
{
    OnExecute(e)
    {
        var r;
        e && (e = e.SubScreenKey ?? CameraModel_1.MAIN_CAMERA; r = StringUtils_1.StringUtils.IsNothing(e) ? CameraModel_1.MAIN_CAMERA : e, Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 58, "保底相机调整", ["subScreenKey", e], ["targetCamera", r]), (e = ModelManager_1.ModelManager.CameraModel?.GetSeparateCameraModel(r)) ? (e.FightCamera.LogicComponent.RestoreCameraFromAdjust(), ModelManager_1.ModelManager.PanoramicModel?.IsPanoramic && ControllerHolder_1.ControllerHolder.PanoramicController.EnterPanoramic(!1, void 0)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 58, "进入保底相机调整失败,因为model不存在", ["targetCamera", r]))
    }
}
exports.GuaranteeActionRestorePlayerCameraAdjustment = GuaranteeActionRestorePlayerCameraAdjustment;
//# sourceMappingURL=GuaranteeActionRestorePlayerCameraAdjustment.js.map
