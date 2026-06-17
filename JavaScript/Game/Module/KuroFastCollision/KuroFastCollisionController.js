"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KuroFastCollisionController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    GlobalData_1 = require("../../GlobalData");
class KuroFastCollisionController extends ControllerBase_1.ControllerBase {
    static CreateAlgorithm(o, t) {
        var r = this.JNg()
            ?.CreateAlgorithm(o, t);
        return r ? Log_1.Log.CheckInfo() && Log_1.Log.Info("CombatInfo", 28, "KFC算法创建成功", ["algorithmClass", o
            .GetName()
        ], ["tickEnabled", t]) : Log_1.Log.CheckError() && Log_1.Log.Error("CombatInfo", 28, "KFC算法创建失败", [
            "algorithmClass", o.GetName()
        ]), r
    }
    static DestroyAlgorithm(o) {
        this.JNg()
            ?.DestroyAlgorithm(o), Log_1.Log.CheckInfo() && Log_1.Log.Info("CombatInfo", 28, "KFC算法已销毁", [
                "algorithmClass", o?.GetName()
            ])
    }
    static JNg() {
        return UE.KuroFastCollisionSubsystem.Get(GlobalData_1.GlobalData.World)
    }
}
exports.KuroFastCollisionController = KuroFastCollisionController;
//# sourceMappingURL=KuroFastCollisionController.js.map
