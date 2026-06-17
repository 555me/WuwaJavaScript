"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotPhoneMsgChatItem = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotPhoneMsgChatItem extends RedDotBase_1.RedDotBase
{

    IsMultiple()
    {

        return !0
    }
    OnGetEvents()
    {

        return [EventDefine_1.EEventName.OnPhoneMsgSetAsRead, EventDefine_1.EEventName.OnPhoneMsgPanelOpen]
    }
    OnCheck(e)
    {

        return !ModelManager_1.ModelManager.PhoneMsgModel.IsShortMsgRead(e)
    }
}
exports.RedDotPhoneMsgChatItem = RedDotPhoneMsgChatItem;
//# sourceMappingURL=RedDotPhoneMsgChatItem.js.map
