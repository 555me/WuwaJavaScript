"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotRhythmShipTaskTab = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotRhythmShipTaskTab extends RedDotBase_1.RedDotBase {
    OnGetParentName() {
        return "RhythmShipTask"
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnRhythmShipTaskTabRefresh]
    }
    OnCheck(e) {
        return ModelManager_1.ModelManager.RhythmShipModel.GetCanTaskTabGetReward(e, Protocol_1.Aki.Protocol._eC
            .Proto_Resident)
    }
}
exports.RedDotRhythmShipTaskTab = RedDotRhythmShipTaskTab;
//# sourceMappingURL=RedDotRhythmShipTaskTab.js.map
