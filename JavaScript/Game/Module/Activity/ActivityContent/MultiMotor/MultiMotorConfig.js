"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiMotorConfig = void 0;
const OnlineMotorBroadcastByBroadcastGroup_1 = require("../../../../../Core/Define/ConfigQuery/OnlineMotorBroadcastByBroadcastGroup"),
    OnlineMotorBroadcastById_1 = require("../../../../../Core/Define/ConfigQuery/OnlineMotorBroadcastById"),
    OnlineMotorGlobalTaskById_1 = require("../../../../../Core/Define/ConfigQuery/OnlineMotorGlobalTaskById"),
    OnlineMotorLevelAll_1 = require("../../../../../Core/Define/ConfigQuery/OnlineMotorLevelAll"),
    OnlineMotorLevelById_1 = require("../../../../../Core/Define/ConfigQuery/OnlineMotorLevelById"),
    OnlineMotorLevelByInstId_1 = require("../../../../../Core/Define/ConfigQuery/OnlineMotorLevelByInstId"),
    OnlineMotorLevelTaskById_1 = require("../../../../../Core/Define/ConfigQuery/OnlineMotorLevelTaskById"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class MultiMotorConfig extends ConfigBase_1.ConfigBase {
    GetAllMotorMultiParkourLevel() {
        return OnlineMotorLevelAll_1.configOnlineMotorLevelAll.GetConfigList()
    }
    GetMotorMultiParkourLevelById(e) {
        return OnlineMotorLevelById_1.configOnlineMotorLevelById.GetConfig(e)
    }
    GetMotorMultiParkourLevelByInstId(e) {
        return OnlineMotorLevelByInstId_1.configOnlineMotorLevelByInstId.GetConfig(e)
    }
    GetMotorLevelTaskByTaskId(e) {
        return OnlineMotorLevelTaskById_1.configOnlineMotorLevelTaskById.GetConfig(e)
    }
    GetMotorGlobalTaskByTaskId(e) {
        return OnlineMotorGlobalTaskById_1.configOnlineMotorGlobalTaskById.GetConfig(e)
    }
    GetMotorBroadcastById(e) {
        return OnlineMotorBroadcastById_1.configOnlineMotorBroadcastById.GetConfig(e)
    }
    GetMotorBroadcastByGroup(e) {
        return OnlineMotorBroadcastByBroadcastGroup_1.configOnlineMotorBroadcastByBroadcastGroup.GetConfigList(e)
    }
}
exports.MultiMotorConfig = MultiMotorConfig;
//# sourceMappingURL=MultiMotorConfig.js.map