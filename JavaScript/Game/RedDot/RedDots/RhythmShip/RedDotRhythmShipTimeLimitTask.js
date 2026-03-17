"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotRhythmShipTimeLimitTask = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotRhythmShipTimeLimitTask extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnRhythmShipTaskRefresh]
    }
    OnCheck(e) {
        return ModelManager_1.ModelManager.RhythmShipModel.GetCanTaskGetReward(Protocol_1.Aki.Protocol.wzg.Proto_Limit)
    }
}
exports.RedDotRhythmShipTimeLimitTask = RedDotRhythmShipTimeLimitTask;
//# sourceMappingURL=RedDotRhythmShipTimeLimitTask.js.map