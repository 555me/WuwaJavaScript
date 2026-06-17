"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneMsgConfig = void 0;
const ChatBgAll_1 = require("../../../Core/Define/ConfigQuery/ChatBgAll"),
    ChatBgById_1 = require("../../../Core/Define/ConfigQuery/ChatBgById"),
    ChatDialogAll_1 = require("../../../Core/Define/ConfigQuery/ChatDialogAll"),
    ChatDialogById_1 = require("../../../Core/Define/ConfigQuery/ChatDialogById"),
    ChatFilterTypeAll_1 = require("../../../Core/Define/ConfigQuery/ChatFilterTypeAll"),
    ChatFilterTypeById_1 = require("../../../Core/Define/ConfigQuery/ChatFilterTypeById"),
    ChatPartnerById_1 = require("../../../Core/Define/ConfigQuery/ChatPartnerById"),
    ChatPartnerFilterAll_1 = require("../../../Core/Define/ConfigQuery/ChatPartnerFilterAll"),
    ChatPartnerFilterById_1 = require("../../../Core/Define/ConfigQuery/ChatPartnerFilterById"),
    PhoneInputTimeById_1 = require("../../../Core/Define/ConfigQuery/PhoneInputTimeById"),
    ShortMessageByAll_1 = require("../../../Core/Define/ConfigQuery/ShortMessageByAll"),
    ShortMessageById_1 = require("../../../Core/Define/ConfigQuery/ShortMessageById"),
    SpeakerAfterChangeById_1 = require("../../../Core/Define/ConfigQuery/SpeakerAfterChangeById"),
    SpeakerChangeById_1 = require("../../../Core/Define/ConfigQuery/SpeakerChangeById"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class PhoneMsgConfig extends ConfigBase_1.ConfigBase {
    GetPhoneMsgConfig(e) {
        return ShortMessageById_1.configShortMessageById.GetConfig(e)
    }
    GetChatPartnerConfig(e) {
        return ChatPartnerById_1.configChatPartnerById.GetConfig(e)
    }
    GetChatBgConfig(e) {
        return ChatBgById_1.configChatBgById.GetConfig(e)
    }
    GetAllChatBgConfigList() {
        return ChatBgAll_1.configChatBgAll.GetConfigList()
    }
    GetChatDialogConfig(e) {
        return ChatDialogById_1.configChatDialogById.GetConfig(e)
    }
    GetAllChatDialogConfigList() {
        return ChatDialogAll_1.configChatDialogAll.GetConfigList()
    }
    GetShortMessageConfigByPlayFlow(e) {
        var r = e.FlowListName,
            t = e.FlowId,
            i = e.StateId;
        for (const C of ShortMessageByAll_1.configShortMessageByAll.GetConfigList()) {
            var n = C.FlowParam;
            if (3 === n.length && (n[0] === r && parseInt(n[1]) === t && parseInt(n[2]) === i)) return C
        }
    }
    GetPhoneInputTimeConfig(e) {
        return PhoneInputTimeById_1.configPhoneInputTimeById.GetConfig(e)
    }
    GetSpeakerChangeConfig(e) {
        return SpeakerChangeById_1.configSpeakerChangeById.GetConfig(e)
    }
    GetNewSpeakerConfig(e) {
        return SpeakerAfterChangeById_1.configSpeakerAfterChangeById.GetConfig(e)
    }
    GetChatFilterTypeConfig(e) {
        return ChatFilterTypeById_1.configChatFilterTypeById.GetConfig(e)
    }
    GetAllChatFilterTypeConfigList() {
        return ChatFilterTypeAll_1.configChatFilterTypeAll.GetConfigList()
    }
    GetChatPartnerFilterConfig(e) {
        return ChatPartnerFilterById_1.configChatPartnerFilterById.GetConfig(e)
    }
    GetChatPartnerFilterConfigListByFilterType(r) {
        var e = this.GetAllChatPartnerFilterConfigList();
        if (e) return e.filter(e => e.Type === r)
            .sort((e, r) => (e.SortId ?? 0) - (r.SortId ?? 0))
    }
    GetAllChatPartnerFilterConfigList() {
        return ChatPartnerFilterAll_1.configChatPartnerFilterAll.GetConfigList()
    }
}
exports.PhoneMsgConfig = PhoneMsgConfig;
//# sourceMappingURL=PhoneMsgConfig.js.map
