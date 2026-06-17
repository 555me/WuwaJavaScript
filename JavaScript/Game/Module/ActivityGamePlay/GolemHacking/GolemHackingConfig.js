"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingConfig = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    DaemonHackConfigCsvById_1 = require("../../../../Core/Define/ConfigQuery/DaemonHackConfigCsvById"),
    ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class GolemHackingConfig extends ConfigBase_1.ConfigBase {
    GetPlayConfig(e) {
        var o = DaemonHackConfigCsvById_1.configDaemonHackConfigCsvById.GetConfig(e);
        return o || Log_1.Log.CheckError() && Log_1.Log.Error("GolemHacking", 77, "DaemonHackConfigCsv数据无效", [
            "Id", e
        ]), o
    }
}
exports.GolemHackingConfig = GolemHackingConfig;
//# sourceMappingURL=GolemHackingConfig.js.map
