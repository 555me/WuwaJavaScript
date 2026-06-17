"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TowerDefenseInputController = void 0;
const InputController_1 = require("../../../Input/InputController"),
    KscEnv_1 = require("../../KscEnv"),
    KscLog_1 = require("../../KscLog"),
    TDPlayerController_1 = require("../TDPlayer/TDPlayerController");
class TowerDefenseInputController {
    static OnStart() {
        return !0
    }
    static OnStop() {
        return this.RemoveInputLayer(), !0
    }
    static BMd() {
        var r = TDPlayerController_1.TowerDefensePlayerController.GetPossessedPlayerEntity();
        if (r) return InputController_1.InputController.GetInputLayer(r.Id, 7)
    }
    static AddInputLayer() {
        var r, t;
        return this.BMd() && this.RemoveInputLayer(), (r = InputController_1.InputController.CreateInputLayer(7)) ?
            ((t = TDPlayerController_1.TowerDefensePlayerController.GetPossessedPlayerEntity()) ? InputController_1
                .InputController.AddInputLayer(t.Id, r) : KscLog_1.KscLog.Warn("Input", 84, KscEnv_1.KscEnv
                    .KscWorld, "塔防输入层加入异常,无法绑定实体"), !0) : (KscLog_1.KscLog.Warn("Input", 84, KscEnv_1.KscEnv
                .KscWorld, "塔防输入层加入异常"), !1)
    }
    static RemoveInputLayer() {
        var r = this.BMd();
        return r ? (InputController_1.InputController.RemoveInputLayer(r), r.Clear(), !0) : (KscLog_1.KscLog.Warn(
            "Input", 84, KscEnv_1.KscEnv.KscWorld, "塔防输入层移除异常"), !1)
    }
}
exports.TowerDefenseInputController = TowerDefenseInputController;
//# sourceMappingURL=TDInputController.js.map
