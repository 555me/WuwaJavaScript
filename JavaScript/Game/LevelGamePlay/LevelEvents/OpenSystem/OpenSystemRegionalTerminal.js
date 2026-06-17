"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemRegionalTerminal = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemRegionalTerminal extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, o) {
        var r = ModelManager_1.ModelManager.RegionalTerminalModel?.GameplayDataMap.get(e.BoardId);
        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 87,
            "OpenSystemRegionalTerminal failed, 找不到对应的终端配置数据", ["id", e.BoardId]), !1;
        const n = new CustomPromise_1.CustomPromise;
        return r.TerminalFunction(e => {
            n.SetResult(e)
        }), n.Promise
    }
    GetViewName(e, o) {}
}
exports.OpenSystemRegionalTerminal = OpenSystemRegionalTerminal;
//# sourceMappingURL=OpenSystemRegionalTerminal.js.map
