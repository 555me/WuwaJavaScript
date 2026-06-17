"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopPreTaskSubConditionData = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CoopDefines_1 = require("../CoopDefines"),
    CoopSubConditionDataBase_1 = require("./CoopSubConditionDataBase");
class CoopPreTaskSubConditionData extends CoopSubConditionDataBase_1.CoopSubConditionDataBase {
    constructor(e, o) {
        super(e, o), this.CoopPreQuestId = 0;
        o = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopTaskConfigById(e);
        o && (this.CoopPreQuestId = o.CoopPreQuest, this.Title = CoopDefines_1.COOP_FIRST_TITLE)
    }
    IsTaskDone() {
        return 0 !== this.CoopPreQuestId && ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(this
            .CoopPreQuestId)
    }
}
exports.CoopPreTaskSubConditionData = CoopPreTaskSubConditionData;
//# sourceMappingURL=CoopPreTaskSubConditionData.js.map
