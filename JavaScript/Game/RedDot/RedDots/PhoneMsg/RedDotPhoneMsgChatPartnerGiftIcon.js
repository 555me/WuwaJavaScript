"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotPhoneMsgChatPartnerGiftIcon = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotPhoneMsgChatPartnerGiftIcon extends RedDotBase_1.RedDotBase {
    OnGetParentName() {
        return "FunctionPhoneMsg"
    }
    IsMultiple() {
        return !0
    }
    IsAllEventParamAsUId() {
        return !1
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnPhoneMsgSetReceived, EventDefine_1.EEventName.OnPhoneMsgAdd]
    }
    OnCheck(e) {
        return ModelManager_1.ModelManager.PhoneMsgModel.IsSomeOneHasUnReceivedMsg(e)
    }
}
exports.RedDotPhoneMsgChatPartnerGiftIcon = RedDotPhoneMsgChatPartnerGiftIcon;
//# sourceMappingURL=RedDotPhoneMsgChatPartnerGiftIcon.js.map