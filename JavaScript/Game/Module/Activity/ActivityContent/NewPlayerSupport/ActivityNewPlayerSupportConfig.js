"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityNewPlayerSupportConfig = void 0;
const ConditionGroupById_1 = require("../../../../../Core/Define/ConfigQuery/ConditionGroupById"),
    NewPlayerSupportTaskAll_1 = require("../../../../../Core/Define/ConfigQuery/NewPlayerSupportTaskAll"),
    NewPlayerSupportTaskById_1 = require("../../../../../Core/Define/ConfigQuery/NewPlayerSupportTaskById"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager");
class ActivityNewPlayerSupportConfig extends ConfigBase_1.ConfigBase {
    GetTaskConfig(e) {
        return NewPlayerSupportTaskById_1.configNewPlayerSupportTaskById.GetConfig(e)
    }
    GetAllTaskConfigs() {
        return NewPlayerSupportTaskAll_1.configNewPlayerSupportTaskAll.GetConfigList()
    }
    GetTrialRoleUnlockDesc() {
        var e = new Map;
        for (const o of this.GetAllTaskConfigs() ?? []) {
            var r = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionGroupConfig(o.ConditionGroup)
                .HintText;
            e.set(o.TrialRoleGroupId, r)
        }
        return e
    }
    GetConditionGroup(e) {
        return ConditionGroupById_1.configConditionGroupById.GetConfig(e)
    }
}
exports.ActivityNewPlayerSupportConfig = ActivityNewPlayerSupportConfig;
//# sourceMappingURL=ActivityNewPlayerSupportConfig.js.map
