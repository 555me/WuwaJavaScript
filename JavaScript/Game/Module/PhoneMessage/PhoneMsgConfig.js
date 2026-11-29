"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneMsgConfig = void 0;
const ChatBgAll_1 = require("../../../Core/Define/ConfigQuery/ChatBgAll");
ChatBgById_1 = require("../../../Core/Define/ConfigQuery/ChatBgById");
ChatCharmAll_1 = require("../../../Core/Define/ConfigQuery/ChatCharmAll");
ChatCharmById_1 = require("../../../Core/Define/ConfigQuery/ChatCharmById");
ChatDialogAll_1 = require("../../../Core/Define/ConfigQuery/ChatDialogAll");
ChatDialogById_1 = require("../../../Core/Define/ConfigQuery/ChatDialogById");
ChatFilterTypeAll_1 = require("../../../Core/Define/ConfigQuery/ChatFilterTypeAll");
ChatFilterTypeById_1 = require("../../../Core/Define/ConfigQuery/ChatFilterTypeById");
ChatPartnerById_1 = require("../../../Core/Define/ConfigQuery/ChatPartnerById");
ChatPartnerFilterAll_1 = require("../../../Core/Define/ConfigQuery/ChatPartnerFilterAll");
ChatPartnerFilterById_1 = require("../../../Core/Define/ConfigQuery/ChatPartnerFilterById");
ChatThemeAll_1 = require("../../../Core/Define/ConfigQuery/ChatThemeAll");
ChatThemeById_1 = require("../../../Core/Define/ConfigQuery/ChatThemeById");
PhoneInputTimeById_1 = require("../../../Core/Define/ConfigQuery/PhoneInputTimeById");
ShortMessageByAll_1 = require("../../../Core/Define/ConfigQuery/ShortMessageByAll");
ShortMessageById_1 = require("../../../Core/Define/ConfigQuery/ShortMessageById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class PhoneMsgConfig extends ConfigBase_1.ConfigBase
{
    constructor()
    {
        super(...arguments);
        this.PyS = void 0
    }
    GetPhoneMsgConfig(e)
    {
        return ShortMessageById_1.configShortMessageById.GetConfig(e)
    }
    GetShortMessageByQuestId(e)
    {
        if (!(e <= 0))
        {
            if (!this.PyS)
            {
                this.PyS = new Map;
                for (const r of ShortMessageByAll_1.configShortMessageByAll.GetConfigList() ?? []) 0 < r.QuestId && !this.PyS.has(r.QuestId) && this.PyS.set(r.QuestId, r)
            }
            return this.PyS.get(e)
        }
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
    GetChatThemeConfig(e)
    {
        return ChatThemeById_1.configChatThemeById.GetConfig(e)
    }
    GetAllChatThemeConfigList()
    {
        return ChatThemeAll_1.configChatThemeAll.GetConfigList()
    }
    GetChatCharmConfig(e)
    {
        return ChatCharmById_1.configChatCharmById.GetConfig(e)
    }
    GetAllChatCharmConfigList()
    {
        return ChatCharmAll_1.configChatCharmAll.GetConfigList()
    }
    GetShortMessageConfigByPlayFlow(e)
    {
        var r = e.FlowListName;
        t = e.FlowId;
        i = e.StateId;
        for (const a of ShortMessageByAll_1.configShortMessageByAll.GetConfigList())
        {
            var C = a.FlowParam;
            if (3 === C.length && (C[0] === r && parseInt(C[1]) === t && parseInt(C[2]) === i)) return a
        }
    }
    GetPhoneInputTimeConfig(e)
    {
        return PhoneInputTimeById_1.configPhoneInputTimeById.GetConfig(e)
    }
    GetChatFilterTypeConfig(e)
    {
        return ChatFilterTypeById_1.configChatFilterTypeById.GetConfig(e)
    }
    GetAllChatFilterTypeConfigList()
    {
        return ChatFilterTypeAll_1.configChatFilterTypeAll.GetConfigList()
    }
    GetChatPartnerFilterConfig(e)
    {
        return ChatPartnerFilterById_1.configChatPartnerFilterById.GetConfig(e)
    }
    GetChatPartnerFilterConfigListByFilterType(r)
    {
        var e = this.GetAllChatPartnerFilterConfigList();
        if (e) return e.filter(e => e.Type === r).sort((e, r) => (e.SortId ?? 0) - (r.SortId ?? 0))
    }
    GetAllChatPartnerFilterConfigList()
    {
        return ChatPartnerFilterAll_1.configChatPartnerFilterAll.GetConfigList()
    }
}
exports.PhoneMsgConfig = PhoneMsgConfig;
//# sourceMappingURL=PhoneMsgConfig.js.map
