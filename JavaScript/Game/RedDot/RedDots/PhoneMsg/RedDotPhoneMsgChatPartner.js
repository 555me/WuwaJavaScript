"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotPhoneMsgChatPartner = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotPhoneMsgChatPartner extends RedDotBase_1.RedDotBase {
    IsMultiple() {
        return !0
    }
    IsAllEventParamAsUId() {
        return !1
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnPhoneMsgSetAsRead, EventDefine_1.EEventName.OnPhoneMsgSetReceived,
            EventDefine_1.EEventName.OnPhoneMsgPanelOpen
        ]
    }
    OnCheck(e) {
        var n = ModelManager_1.ModelManager.PhoneMsgModel.IsSomeOneHasUnReadMsg(e),
            e = ModelManager_1.ModelManager.PhoneMsgModel.IsSomeOneHasUnReceivedMsg(e);
        return n && !e
    }
}
exports.RedDotPhoneMsgChatPartner = RedDotPhoneMsgChatPartner;
//# sourceMappingURL=RedDotPhoneMsgChatPartner.js.map
