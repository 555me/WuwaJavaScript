"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdamSmasherExitHandler = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    AdamSmasherController_1 = require("../../../Activity/ActivityContent/Collaborative34/AdamSmasher/AdamSmasherController"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class AdamSmasherExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase {
    Checker() {
        return ControllerHolder_1.ControllerHolder.AdamSmasherController.IsInAdamSmasherDungeon()
    }
    HandleExit(e) {
        var r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(505);
        r.FunctionMap.set(2, () => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon()
        }), r.FunctionMap.set(1, () => {
            AdamSmasherController_1.AdamSmasherController.OpenAdamSmasherSelectView()
        }), r.FunctionMap.set(0, () => {
            e?.CancelBack?.()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)
    }
}
exports.AdamSmasherExitHandler = AdamSmasherExitHandler;
//# sourceMappingURL=AdamSmasherExitHandler.js.map