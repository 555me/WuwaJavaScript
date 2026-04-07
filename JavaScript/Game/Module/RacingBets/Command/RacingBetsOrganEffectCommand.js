"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsOrganEffectCommand = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    UiManager_1 = require("../../../Ui/UiManager"),
    RacingBetsCommandBase_1 = require("./RacingBetsCommandBase");
class RacingBetsOrganEffectCommand extends RacingBetsCommandBase_1.RacingBetsCommandBase {
    constructor() {
        super(...arguments), this.CommandType = 15, this.a8C = void 0
    }
    Init(e) {
        this.a8C = e
    }
    async OnExecute() {
        var e = new CustomPromise_1.CustomPromise;
        UiManager_1.UiManager.OpenView("RacingBetsTerrainTip", [this.a8C.hxC, e]), await e.Promise
    }
    LogInfo() {
        return "RacingBetsOrganEffectCommand"
    }
}
exports.RacingBetsOrganEffectCommand = RacingBetsOrganEffectCommand;
//# sourceMappingURL=RacingBetsOrganEffectCommand.js.map