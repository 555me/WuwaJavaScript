"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventQuickHackCameraControl = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    QuickHackController_1 = require("../../Module/QuickHack/QuickHackController"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine");
class LevelEventQuickHackCameraControl extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, r) {
        var o;
        e.CameraConfig && e.Entities ? r instanceof LevelGeneralContextDefine_1.EntityContext ? (o =
                ModelManager_1.ModelManager.CreatureModel.GetEntityById(r.EntityId ?? 0))
            ?.Valid ? QuickHackController_1.QuickHackController.OpenQuickHackCameraControl(o.Entity
                .GetComponent(0)
                .GetPbDataId(), e) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 48,
                "QuickHackCameraControl 实体不存在", ["EntityId", r.EntityId]) : Log_1.Log.CheckError() && Log_1.Log
            .Error("LevelEvent", 48, "QuickHackCameraControl 上下文错误") : (o = ModelManager_1.ModelManager
                .SceneTeamModel.GetCurrentEntity)
            ?.Valid && (QuickHackController_1.QuickHackController.CloseQuickHack(), QuickHackController_1
                .QuickHackController.OpenQuickHack(e.DeviceId, o.Id))
    }
}
exports.LevelEventQuickHackCameraControl = LevelEventQuickHackCameraControl;
//# sourceMappingURL=LevelEventQuickHackCameraControl.js.map
