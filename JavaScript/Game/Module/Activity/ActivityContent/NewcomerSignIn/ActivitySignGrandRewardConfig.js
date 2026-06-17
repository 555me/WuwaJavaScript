"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivitySignGrandRewardConfig = void 0;
const ActivitySignGrandRewardById_1 = require("../../../../../Core/Define/ConfigQuery/ActivitySignGrandRewardById"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class ActivitySignGrandRewardConfig extends ConfigBase_1.ConfigBase {
    GetById(e) {
        return ActivitySignGrandRewardById_1.configActivitySignGrandRewardById.GetConfig(e)
    }
}
exports.ActivitySignGrandRewardConfig = ActivitySignGrandRewardConfig;
//# sourceMappingURL=ActivitySignGrandRewardConfig.js.map
