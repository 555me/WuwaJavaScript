"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightExitHandler = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class MotorFightExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase {
    Checker() {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1
            .ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager
                .InstanceDungeonConfig.GetConfig(e))) || 44 !== e.InstSubType)
    }
    HandleExit(e) {
        UiManager_1.UiManager.OpenView("MotorFightPauseView")
    }
}
exports.MotorFightExitHandler = MotorFightExitHandler;
//# sourceMappingURL=MotorFightExitHandler.js.map
