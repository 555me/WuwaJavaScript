"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipTaskRouletteAssembly = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    SkipTask_1 = require("./SkipTask");
class SkipTaskRouletteAssembly extends SkipTask_1.SkipTask {
    OnRun(e, o, r) {
        e = Number(e), o = void 0 !== o ? Number(o) : void 0;
        ConfigManager_1.ConfigManager.RouletteConfig.GetExploreRouletteTypeById(e) ? ControllerHolder_1
            .ControllerHolder.RouletteController.OpenAssemblyView(e, void 0, void 0, o) : Log_1.Log
        .CheckError() && Log_1.Log.Error("SkipInterface", 37, "探索工具界面跳转失败,轮盘类型不存在", ["Type", e]), this.Finish()
    }
}
exports.SkipTaskRouletteAssembly = SkipTaskRouletteAssembly;
//# sourceMappingURL=SkipTaskRouletteAssembly.js.map
