"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuaranteeActionRestorePlayerCameraAdjustment = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    CameraModel_1 = require("../../../Camera/CameraModel"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GuaranteeActionBase_1 = require("./GuaranteeActionBase");
class GuaranteeActionRestorePlayerCameraAdjustment extends GuaranteeActionBase_1.GuaranteeActionBase {
    OnExecute(e) {
        var a;
        e && (e = e.SubScreenKey ?? CameraModel_1.MAIN_CAMERA, a = StringUtils_1.StringUtils.IsNothing(e) ?
            CameraModel_1.MAIN_CAMERA : e, Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 57,
                "保底相机调整", ["subScreenKey", e], ["targetCamera", a]), (e = ModelManager_1.ModelManager
                .CameraModel?.GetSeparateCameraModel(a)) ? e.FightCamera.LogicComponent
            .RestoreCameraFromAdjust() : Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57,
                "进入保底相机调整失败,因为model不存在", ["targetCamera", a]))
    }
}
exports.GuaranteeActionRestorePlayerCameraAdjustment = GuaranteeActionRestorePlayerCameraAdjustment;
//# sourceMappingURL=GuaranteeActionRestorePlayerCameraAdjustment.js.map
