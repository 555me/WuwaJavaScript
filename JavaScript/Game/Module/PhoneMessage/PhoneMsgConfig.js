"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhoneMsgConfig = void 0;
const ChatBgAll_1 = require("../../../Core/Define/ConfigQuery/ChatBgAll");
ChatBgById_1 = require("../../../Core/Define/ConfigQuery/ChatBgById");
ChatDialogAll_1 = require("../../../Core/Define/ConfigQuery/ChatDialogAll");
ChatDialogById_1 = require("../../../Core/Define/ConfigQuery/ChatDialogById");
ChatPartnerById_1 = require("../../../Core/Define/ConfigQuery/ChatPartnerById");
PhoneInputTimeById_1 = require("../../../Core/Define/ConfigQuery/PhoneInputTimeById");
ShortMessageByAll_1 = require("../../../Core/Define/ConfigQuery/ShortMessageByAll");
ShortMessageById_1 = require("../../../Core/Define/ConfigQuery/ShortMessageById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class PhoneMsgConfig extends ConfigBase_1.ConfigBase
{

    GetPhoneMsgConfig(e)
    {

        return ShortMessageById_1.configShortMessageById.GetConfig(e)
    }
    GetChatPartnerConfig(e)
    {

        return ChatPartnerById_1.configChatPartnerById.GetConfig(e)
    }
    GetChatBgConfig(e)
    {

        return ChatBgById_1.configChatBgById.GetConfig(e)
    }
    GetAllChatBgConfigList()
    {

        return ChatBgAll_1.configChatBgAll.GetConfigList()
    }
    GetChatDialogConfig(e)
    {

        return ChatDialogById_1.configChatDialogById.GetConfig(e)
    }
    GetAllChatDialogConfigList()
    {

        return ChatDialogAll_1.configChatDialogAll.GetConfigList()
    }
    GetShortMessageConfigByPlayFlow(e)
    {

        var r = e.FlowListName;
        t = e.FlowId;
        o = e.StateId;
        for (const i of ShortMessageByAll_1.configShortMessageByAll.GetConfigList())
        {

            var n = i.FlowParam;
            if (3 === n.length && (n[0] === r && parseInt(n[1]) === t && parseInt(n[2]) === o)) return i
        }
    }
    GetPhoneInputTimeConfig(e)
    {

        return PhoneInputTimeById_1.configPhoneInputTimeById.GetConfig(e)
    }
}
exports.PhoneMsgConfig = PhoneMsgConfig;
//# sourceMappingURL=PhoneMsgConfig.js.map
