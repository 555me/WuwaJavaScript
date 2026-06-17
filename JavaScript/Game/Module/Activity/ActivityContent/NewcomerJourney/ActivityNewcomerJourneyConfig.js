"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityNewcomerJourneyConfig = void 0;
const AdventureRoleById_1 = require("../../../../../Core/Define/ConfigQuery/AdventureRoleById"),
    AdventureTaskChapterV2ById_1 = require("../../../../../Core/Define/ConfigQuery/AdventureTaskChapterV2ById"),
    AdventureTaskV2ById_1 = require("../../../../../Core/Define/ConfigQuery/AdventureTaskV2ById"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class ActivityNewcomerJourneyConfig extends ConfigBase_1.ConfigBase {
    GetChapterById(e) {
        return AdventureTaskChapterV2ById_1.configAdventureTaskChapterV2ById.GetConfig(e)
    }
    GetRoleById(e) {
        return AdventureRoleById_1.configAdventureRoleById.GetConfig(e)
    }
    GetTaskById(e) {
        return AdventureTaskV2ById_1.configAdventureTaskV2ById.GetConfig(e)
    }
}
exports.ActivityNewcomerJourneyConfig = ActivityNewcomerJourneyConfig;
//# sourceMappingURL=ActivityNewcomerJourneyConfig.js.map
