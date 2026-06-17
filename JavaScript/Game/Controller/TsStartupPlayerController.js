"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TsStartupPlayerController = void 0;
const ConfigManager_1 = require("../Manager/ConfigManager"),
    TsBasePlayerController_1 = require("./TsBasePlayerController");
class TsStartupPlayerController extends TsBasePlayerController_1.TsBasePlayerController {
    Constructor() {
        super.Constructor()
    }
    BindActionHandle() {
        super.BindActionHandle();
        for (const r of ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllActionMappingConfig()) this
            .AddActionHandle(r.ActionName)
    }
    BindAxisHandle() {
        super.BindAxisHandle();
        for (const r of ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllAxisMappingConfig()) this
            .AddAxisHandle(r.AxisName)
    }
}
exports.TsStartupPlayerController = TsStartupPlayerController, exports.default = TsStartupPlayerController;
//# sourceMappingURL=TsStartupPlayerController.js.map
