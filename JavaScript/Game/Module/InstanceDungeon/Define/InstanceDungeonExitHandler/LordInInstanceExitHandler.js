"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordInInstanceExitHandler = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class LordInInstanceExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase {
    Checker() {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1
            .ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager
                .InstanceDungeonConfig.GetConfig(e))) || 3 !== e.InstSubType && 4 !== e.InstSubType)
    }
    HandleExit(e) {
        var r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(352);
        r.IsEscViewTriggerCallBack = !1, r.FunctionMap.set(0, e?.CancelBack), r.FunctionMap.set(1, () => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                .RestartInstanceDungeon(), e?.CancelBack && e.CancelBack()
        }), r.FunctionMap.set(2, () => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                .LeaveInstanceDungeonRequest(), e?.ConfirmBack && e?.ConfirmBack()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)
    }
}
exports.LordInInstanceExitHandler = LordInInstanceExitHandler;
//# sourceMappingURL=LordInInstanceExitHandler.js.map
