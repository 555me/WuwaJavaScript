"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GROUP_CHAT_FILTER_ID = exports.PhoneMsgInputTimeData = exports.PhoneMsgCharmItemData = exports.PhoneMsgThemeItemData = exports.PhoneMsgBgItemData = exports.PhoneMsgDialogItemData = exports.ShortMessageDisplayData = exports.ChatTalkTabItemData = exports.ChatPartnerTabItemData = exports.PhoneMsgShortMsgData = exports.PhoneMsgChatData = exports.DEFAULT_CHAT_THEME_ID = exports.DEFAULT_CHAT_BG_ID = exports.TIPS_ITEM_FLY_TO_LOCATION_DURATION = exports.ALPHA_ENABLE = exports.ALPHA_DISABLE = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
exports.ALPHA_DISABLE = 1;
exports.ALPHA_ENABLE = .5;
exports.TIPS_ITEM_FLY_TO_LOCATION_DURATION = .25;
exports.DEFAULT_CHAT_BG_ID = 80820001;
exports.DEFAULT_CHAT_THEME_ID = 80891001;
class PhoneMsgChatData
{
    constructor(t)
    {
        this.ChatContentType = 2;
        this.ContentType = 0;
        this.SpeakerIcon = 0;
        this.SpeakerHeadIconPath = "";
        this.SpeakerName = "";
        this.ChatDialogId = 0;
        this.TalkItem = void 0;
        this.ContentStr = "";
        this.ContentNum = 0;
        this.IsSendError = !1;
        this.IsFinish = !1;
        this.QuestId = 0;
        this.BirthdayCardItemId = 0;
        this.DropId = 0;
        this.IsGroupChat = !1;
        this.VoiceEventHash = 0;
        this.VoiceDuration = 0;
        this.PushCondition = void 0;
        this.IsAutoPlay = !1;
        this.ScrollWaitTime = 0;
        this.ScrollWaitTimeType = 0;
        this.ShortMessageId = 0;
        this.ChatPartnerId = 0;
        this.UnLockTime = 0;
        this.ChatContentType = t
    }
    get IsVoicePlayed()
    {
        return 10 === this.ContentType && 0 !== this.VoiceEventHash && ModelManager_1.ModelManager.PhoneMsgModel.TryGetVoiceRedDot(this.VoiceEventHash)
    }
    SetScrollWaitTime(t)
    {
        if (0 < t) this.ScrollWaitTimeType = 1;
        this.ScrollWaitTime = t;
        else
        {
            if (0 < this.ContentStr.length)
            {
                var s = this.ContentStr.length;
                for (const a of ModelManager_1.ModelManager.PhoneMsgModel.MsgInputTimeList)
                {
                    var e = a.GetDelayTime(s);
                    if (0 <= e) return this.ScrollWaitTimeType = 2, void(this.ScrollWaitTime = e)
                }
            }
            this.ScrollWaitTimeType = 3;
            this.ScrollWaitTime = 1e3
        }
    }
}
exports.PhoneMsgChatData = PhoneMsgChatData;
class PhoneMsgShortMsgData
{
    constructor(t)
    {
        this.ShortMsgId = 0;
        this.IsRead = !1;
        this.IsReceived = !1;
        this.UnLockTime = 0;
        this.LatestProgress = 0;
        this.SelectedOptionsDict = new Map;
        this.ShortMsgId = t
    }
}
exports.PhoneMsgShortMsgData = PhoneMsgShortMsgData;
class ChatPartnerTabItemData
{
    constructor(t)
    {
        this.ChatPartnerId = 0;
        this.ChatPartnerId = t
    }
}
exports.ChatPartnerTabItemData = ChatPartnerTabItemData;
class ChatTalkTabItemData
{
    constructor(t)
    {
        this.ShortMsgData = void 0;
        this.Title = "";
        this.IsFinish = !1;
        this.UnFinishIconNormal = "";
        this.UnFinishIconSelect = "";
        this.ShortMsgData = t;
        var s = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(t.ShortMsgId);
        switch (s.FinallPopType)
        {
            case 4:
                this.UnFinishIconSelect = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgTaskIconSel");
                this.UnFinishIconNormal = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgTaskIconNml");
                3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(s.QuestId) && (this.IsFinish = !0);
                break;
            case 5:
                this.UnFinishIconSelect = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgJumpIconSel");
                this.UnFinishIconNormal = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgJumpIconNml"), t.IsRead && (this.IsFinish = !0);
                break;
            case 6:
                this.UnFinishIconSelect = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgRewardIconSel");
                this.UnFinishIconNormal = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgRewardIconNml"), t.IsReceived && (this.IsFinish = !0);
                break;
            default:
                this.UnFinishIconSelect = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgNormalIconSel");
                this.UnFinishIconNormal = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgNormalIconNml"), t.IsRead && (this.IsFinish = !0)
        }
        var e = ModelManager_1.ModelManager.PhoneMsgModel.GetFirstMsgDataByShortMsgId(t.ShortMsgId);
        this.Title = e ? e[2] : ""
    }
}
exports.ChatTalkTabItemData = ChatTalkTabItemData;
class ShortMessageDisplayData
{
    constructor(t)
    {
        this.ShortMsgId = 0;
        this.ChatDialogId = 0;
        this.ChatBgId = 0;
        this.ReadIndex = -1;
        this.ChatDataList = [];
        this.OptionSelectedMap = new Map;
        this.IsJumpToFirstOption = !1;
        this.IsReceivedReward = !1;
        this.ShowTalkConfig = void 0;
        this.IdToIndexMap = new Map;
        this.ShortMsgId = t
    }
    IsLastOption()
    {
        var t = this.ChatDataList[this.ChatDataList.length - 1];
        return !!t && (8 === t.ContentType || 9 === t.ContentType)
    }
    IsLastFocusableItem()
    {
        var t;
        return !!this.IsLastOption() || !!(t = this.ChatDataList[this.ChatDataList.length - 1]) && (4 === t.ContentType ? 2 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t.QuestId) : 5 === t.ContentType || 6 === t.ContentType)
    }
    IsFinished()
    {
        return this.IsAllChatRead() && !this.IsLastOption()
    }
    IsAllChatRead()
    {
        return this.ReadIndex >= this.ChatDataList.length - 1
    }
    InitTalkItemData(t)
    {
        (this.ShowTalkConfig = t).TalkItems.forEach((t, s) =>
        {
            this.IdToIndexMap.set(t.Id, s)
        })
    }
}
exports.ShortMessageDisplayData = ShortMessageDisplayData;
class PhoneMsgDialogItemData
{
    constructor()
    {
        this.DialogId = 0;
        this.IsSelected = !1;
        this.IsUsing = !1;
        this.IsUnlocked = !1
    }
    GetConfig()
    {
        return ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatDialogConfig(this.DialogId)
    }
    IsHasRedDot()
    {
        return ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowHasRedDotById(this.DialogId)
    }
}
exports.PhoneMsgDialogItemData = PhoneMsgDialogItemData;
class PhoneMsgBgItemData
{
    constructor()
    {
        this.BgId = 0;
        this.IsSelected = !1;
        this.IsUsing = !1;
        this.IsUnlocked = !1
    }
    GetConfig()
    {
        return ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatBgConfig(this.BgId)
    }
    IsHasRedDot()
    {
        return ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowHasRedDotById(this.BgId)
    }
}
exports.PhoneMsgBgItemData = PhoneMsgBgItemData;
class PhoneMsgThemeItemData
{
    constructor()
    {
        this.ThemeId = 0;
        this.IsSelected = !1;
        this.IsUsing = !1;
        this.IsUnlocked = !1
    }
    GetConfig()
    {
        return ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(this.ThemeId)
    }
    IsHasRedDot()
    {
        return ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowHasRedDotById(this.ThemeId)
    }
}
exports.PhoneMsgThemeItemData = PhoneMsgThemeItemData;
class PhoneMsgCharmItemData
{
    constructor()
    {
        this.CharmId = 0;
        this.IsSelected = !1;
        this.IsUsing = !1;
        this.IsUnlocked = !1
    }
    GetConfig()
    {
        return ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(this.CharmId)
    }
    IsHasRedDot()
    {
        return ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowHasRedDotById(this.CharmId)
    }
}
exports.PhoneMsgCharmItemData = PhoneMsgCharmItemData;
class PhoneMsgInputTimeData
{
    constructor(t)
    {
        this.DelayTime = 0;
        this.MinChatNum = 0;
        this.MaxChatNum = 0;
        this.DelayTime = t.DelayTime;
        this.MinChatNum = t.StartChatNum;
        this.MaxChatNum = t.EndChatNum
    }
    GetDelayTime(t)
    {
        return this.MinChatNum <= t && (0 === this.MaxChatNum || t < this.MaxChatNum) ? this.DelayTime : -1
    }
}
exports.PhoneMsgInputTimeData = PhoneMsgInputTimeData;
exports.GROUP_CHAT_FILTER_ID = 1003;
//# sourceMappingURL=PhoneSystemDefine.js.map
