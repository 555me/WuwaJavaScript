"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckTrackQuest = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckTrackQuest extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, r, o) {
        return "CheckIsTrackingCurrentQuest" === e.Type && 6 === o?.Type && o.BtType === Protocol_1.Aki.Protocol
            .hps.Proto_BtTypeQuest && ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest()
            ?.Id === o.TreeConfigId
    }
}
exports.LevelConditionCheckTrackQuest = LevelConditionCheckTrackQuest;
//# sourceMappingURL=LevelConditionCheckTrackQuest.js.map
