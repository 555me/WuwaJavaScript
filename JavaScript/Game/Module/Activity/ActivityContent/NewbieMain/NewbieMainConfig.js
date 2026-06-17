"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewbieMainConfig = void 0;
const NewbieMainActRewardByActivityId_1 = require(
        "../../../../../Core/Define/ConfigQuery/NewbieMainActRewardByActivityId"),
    NewbieMainActRewardById_1 = require("../../../../../Core/Define/ConfigQuery/NewbieMainActRewardById"),
    NewbieMainActTabByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/NewbieMainActTabByActivityId"),
    NewbieMainActTabById_1 = require("../../../../../Core/Define/ConfigQuery/NewbieMainActTabById"),
    NewbieMainActTaskById_1 = require("../../../../../Core/Define/ConfigQuery/NewbieMainActTaskById"),
    NewbieMainActTaskByTabId_1 = require("../../../../../Core/Define/ConfigQuery/NewbieMainActTaskByTabId"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class NewbieMainConfig extends ConfigBase_1.ConfigBase {
    GetTabListByActivityId(e) {
        return NewbieMainActTabByActivityId_1.configNewbieMainActTabByActivityId.GetConfigList(e)
    }
    GetTabById(e) {
        return NewbieMainActTabById_1.configNewbieMainActTabById.GetConfig(e)
    }
    GetTabTaskById(e) {
        return NewbieMainActTaskById_1.configNewbieMainActTaskById.GetConfig(e)
    }
    GetTabTaskListByTabId(e) {
        return NewbieMainActTaskByTabId_1.configNewbieMainActTaskByTabId.GetConfigList(e)
    }
    GetRewardListByActivityId(e) {
        return NewbieMainActRewardByActivityId_1.configNewbieMainActRewardByActivityId.GetConfigList(e)
    }
    GetRewardById(e) {
        return NewbieMainActRewardById_1.configNewbieMainActRewardById.GetConfig(e)
    }
}
exports.NewbieMainConfig = NewbieMainConfig;
//# sourceMappingURL=NewbieMainConfig.js.map
