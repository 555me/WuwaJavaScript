"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotPhoneMsgEntrance = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotPhoneMsgEntrance extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnPhoneMsgSetAsRead, EventDefine_1.EEventName.OnPhoneMsgSetReceived,
            EventDefine_1.EEventName.OnPhoneMsgAdd, EventDefine_1.EEventName.OnPhoneHaveMsgToRemove,
            EventDefine_1.EEventName.OnPhoneMsgPanelOpen
        ]
    }
    IsAllEventParamAsUId() {
        return !1
    }
    OnCheck() {
        var e = ModelManager_1.ModelManager.PhoneMsgModel.IsHasPhoneMsgUnReview(),
            n = ModelManager_1.ModelManager.PhoneMsgModel.IsHasUnReceivedMsg();
        return e || n
    }
}
exports.RedDotPhoneMsgEntrance = RedDotPhoneMsgEntrance;
//# sourceMappingURL=RedDotPhoneMsgEntrance.js.map
