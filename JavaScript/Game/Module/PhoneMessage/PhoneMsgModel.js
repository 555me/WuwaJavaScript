"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneMsgModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    BirthDayByMsgId_1 = require("../../../Core/Define/ConfigQuery/BirthDayByMsgId"),
    SpeakerById_1 = require("../../../Core/Define/ConfigQuery/SpeakerById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    MathCommon_1 = require("../../../Core/Utils/Math/MathCommon"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../Common/PublicUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    PlotDefine_1 = require("../Plot/PlotDefine"),
    PhoneSystemDefine_1 = require("./PhoneSystemDefine");
class PhoneMsgModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.IsChatShowInitDone = !1, this.CurrentUsingChatDialogId = 0, this.CurrentUsingChatBgId = 0, this.LAf = new Set, this.PAf = new Set, this.CurrentToBeNotifiedMsgArray = new Array, this.CurrentToBeNotifiedMsgInSmallHeadQueue = [], this.CurrentShowingMsgIdInSmallHead = 0, this.ChatPartnerIdList = new Array, this.ChatPartnerId2ShortMessagesIdsDict = new Map, this.Id2ShortMessagesDict = new Map
    }
    OnInit() {
        return !0
    }
    InitChatShow(e, t, r, i) {
        this.CurrentUsingChatDialogId = e, this.CurrentUsingChatBgId = t, this.SetUnLockChatDialogIds(r), this.SetUnLockChatBgIds(i), this.IsChatShowInitDone = !0
    }
    SetUnLockChatDialogIds(e) {
        for (const t of e) this.LAf.add(t)
    }
    SetUnLockChatBgIds(e) {
        for (const t of e) this.PAf.add(t)
    }
    OnPhoneMsgDialogAndBgAddNotify(e) {
        e.baf && this.SetUnLockChatDialogIds(e.baf), e.waf && this.SetUnLockChatBgIds(e.waf)
    }
    IsChatDialogUnlocked(e) {
        return this.LAf.has(e)
    }
    IsChatBgUnlocked(e) {
        return this.PAf.has(e)
    }
    OnPhoneMsgUpdateNotify(e) {
        var t = e.x9n;
        this.AddMessages(e.gIc, t);
        for (const s of e.pIc) {
            this.Id2ShortMessagesDict.has(s) && this.Id2ShortMessagesDict.delete(s);
            var r, i, a = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(s);
            a && this.ChatPartnerId2ShortMessagesIdsDict.has(a.WhichChat) && (-1 !== (i = (r = this.ChatPartnerId2ShortMessagesIdsDict.get(a.WhichChat)).indexOf(s)) && r.splice(i, 1), 0 === r.length) && (this.ChatPartnerId2ShortMessagesIdsDict.delete(a.WhichChat), -1 !== (i = this.ChatPartnerIdList.indexOf(a.WhichChat))) && this.ChatPartnerIdList.splice(i, 1)
        }
        0 < e.pIc.length && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneHaveMsgToRemove)
    }
    AddMessages(e, t = void 0, r = !0) {
        let i = r;
        for (const g of e) {
            var a = g.v9n,
                s = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(a);
            if (s) {
                var n = new PhoneSystemDefine_1.PhoneMsgShortMsgData(a),
                    o = (this.Id2ShortMessagesDict.set(a, n), n.IsRead = g.qSs, n.IsReceived = g.Iaf, n.LatestProgress = g.Eaf, n.UnLockTime = g.yzs, g.to1);
                for (const l of Object.keys(o)) {
                    var h = o[l];
                    n.SelectedOptionsDict.set(Number(l), h)
                }
                var _, f = s.WhichChat;
                switch (this.ChatPartnerIdList.includes(f) || this.ChatPartnerIdList.push(f), this.ChatPartnerId2ShortMessagesIdsDict.has(f) ? (_ = this.ChatPartnerId2ShortMessagesIdsDict.get(f)).includes(a) || _.push(a) : this.ChatPartnerId2ShortMessagesIdsDict.set(f, [a]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgAdd, a), t) {
                    case Protocol_1.Aki.Protocol.Daf.Proto_None:
                        Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "短信通知原因为Proto_None, 请联系后端"), i = !1;
                        break;
                    case Protocol_1.Aki.Protocol.Daf.Proto_QuestFix:
                    case Protocol_1.Aki.Protocol.Daf.Proto_ActionRevert:
                        i = !1
                }
                i && s.TipType && ((1 === s.TipType ? this.CurrentToBeNotifiedMsgInSmallHeadQueue : this.CurrentToBeNotifiedMsgArray).push(a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnNewPhoneMsgNeedShowTips))
            }
        }
        for (const u of this.ChatPartnerId2ShortMessagesIdsDict.values()) u.sort((e, t) => {
            e = this.Id2ShortMessagesDict.get(e), t = this.Id2ShortMessagesDict.get(t), e = e.UnLockTime, t = t.UnLockTime;
            return e === t ? 0 : e < t ? 1 : -1
        });
        this.ChatPartnerIdList.sort((e, t) => {
            var e = this.ChatPartnerId2ShortMessagesIdsDict.get(e),
                t = this.ChatPartnerId2ShortMessagesIdsDict.get(t),
                e = e[0],
                t = t[0],
                r = this.GetPhoneMsgShortMsgDataByShortMsgId(e).UnLockTime.low,
                i = this.GetPhoneMsgShortMsgDataByShortMsgId(t).UnLockTime.low;
            return r === i ? e < t ? 1 : -1 : r < i ? 1 : -1
        })
    }
    GetAllChatPartnerIds() {
        return this.ChatPartnerIdList
    }
    GetAllPhoneMsgShortMsgDataByChatPartnerId(e) {
        if (this.ChatPartnerIdList.includes(e)) {
            e = this.ChatPartnerId2ShortMessagesIdsDict.get(e);
            if (!e) return;
            var t = [];
            for (const i of e) {
                var r = this.Id2ShortMessagesDict.get(i);
                r && t.push(r)
            }
            return t
        }
    }
    GetPhoneMsgShortMsgDataByShortMsgId(e) {
        if (this.Id2ShortMessagesDict.has(e)) return this.Id2ShortMessagesDict.get(e)
    }
    GetFirstMsgDataByShortMsgId(e) {
        if (this.GetPhoneMsgShortMsgDataByShortMsgId(e)) {
            e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(e), e = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(e.FlowParam[0], Number(e.FlowParam[1]), Number(e.FlowParam[2]));
            if (e)
                if (e[0])
                    for (const s of e)
                        if ("ShowTalk" === s.Name)
                            for (const n of s.Params.TalkItems)
                                if (!this.xAf(n)) {
                                    var t = n.WhoId ? SpeakerById_1.configSpeakerById.GetConfig(n.WhoId) : void 0;
                                    if (!t) return;
                                    var t = PublicUtil_1.PublicUtil.GetConfigTextByTable(0, t.Id) ?? "",
                                        r = SpeakerById_1.configSpeakerById.GetConfig(n.WhoId).HeadIconAsset;
                                    let e = "";
                                    switch (n.Type) {
                                        case "Talk":
                                            e = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(n.TidTalk) ?? "";
                                            break;
                                        case "PhoneMessage":
                                            var i = n;
                                            switch (i.MessageType.Type) {
                                                case "Emoji":
                                                    var a = i.MessageType.EmojiId,
                                                        a = ConfigManager_1.ConfigManager.ChatConfig.GetExpressionConfig(a).Name,
                                                        a = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(a) ?? "";
                                                    e = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Expression", a);
                                                    break;
                                                case "Attachment":
                                                    e = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Attachment") ?? ""
                                            }
                                    }
                                    return [t, r, e]
                                }
        }
    }
    IsShortMsgRead(e) {
        e = this.GetPhoneMsgShortMsgDataByShortMsgId(e);
        return !!e && e.IsRead
    }
    IsSomeOneHasUnReadMsg(e) {
        e = this.GetAllPhoneMsgShortMsgDataByChatPartnerId(e);
        if (e)
            for (const t of e)
                if (!t.IsRead) return !0;
        return !1
    }
    IsSomeOneHasUnReceivedMsg(e) {
        e = this.GetAllPhoneMsgShortMsgDataByChatPartnerId(e);
        if (e)
            for (const r of e) {
                var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(r.ShortMsgId);
                if (t && 6 === t.FinallPopType && !r.IsReceived) return !0
            }
        return !1
    }
    IsAllPhoneMsgRead() {
        for (const e of this.Id2ShortMessagesDict.values())
            if (!e.IsRead) return !1;
        return !0
    }
    IsHasUnReceivedMsg() {
        for (const t of this.Id2ShortMessagesDict.values()) {
            var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(t.ShortMsgId);
            if (e && 6 === e.FinallPopType && !t.IsReceived) return !0
        }
        return !1
    }
    IsPhoneMsgUnlock(e) {
        return this.Id2ShortMessagesDict.has(e)
    }
    SetShortMsgOptionData(e, t, r) {
        var i = this.GetPhoneMsgShortMsgDataByShortMsgId(e);
        i && (i.SelectedOptionsDict.set(t, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUpdateShortMsgOptionData, e))
    }
    GetShortMsgHasAnySelectedOption(e) {
        e = this.GetPhoneMsgShortMsgDataByShortMsgId(e);
        return !!e && 0 < e.SelectedOptionsDict.size
    }
    SetShortMsgRewardData(e, t) {
        e = this.GetPhoneMsgShortMsgDataByShortMsgId(e);
        e && (e.IsReceived = !0)
    }
    CreateShortMessageDisplayDataByShortMsgId(e) {
        e = this.GetPhoneMsgShortMsgDataByShortMsgId(e);
        if (e) return this.CreateShortMessageDisplayData(e)
    }
    CreateShortMessageDisplayData(e) {
        var t, r = e.ShortMsgId,
            i = new PhoneSystemDefine_1.ShortMessageDisplayData(r),
            e = (i.ReadIndex = this.CoverServerProgressToReadIndex(e.LatestProgress), i.OptionSelectedMap = new Map(e.SelectedOptionsDict), i.IsReceivedReward = e.IsReceived, i.ChatDataList.length = 0, ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(r)),
            r = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(e.FlowParam[0], Number(e.FlowParam[1]), Number(e.FlowParam[2]));
        return r && ((t = r.find(e => "SetPlotMode" === e.Name)) && (t = t.Params, this.Zkf(t, i)), (t = r.find(e => "ShowTalk" === e.Name)) && (r = t.Params, i.InitTalkItemData(r), this.e2f(r, e, i)), i.IsJumpToFirstOption && 0 === i.OptionSelectedMap.size && (i.ReadIndex = i.ChatDataList.length - 1), i.ReadIndex = MathCommon_1.MathCommon.Clamp(i.ReadIndex, -1, i.ChatDataList.length - 1)), i
    }
    GetLastChatTextByShortMsgId(e) {
        e = this.CreateShortMessageDisplayDataByShortMsgId(e);
        return e ? this.GetLastChatTextByDisplayData(e) : ""
    }
    GetLastChatTextByDisplayData(t) {
        var r = t.ChatDataList;
        if (0 === r.length) return "";
        let i = void 0,
            a = "";
        for (let e = t.ReadIndex; 0 <= e; e--) {
            var s = r[e];
            if (s && 2 !== s.ChatContentType && (i = s, "" !== (a = this.lag(i, t)))) break
        }
        if ("" === a)
            if (t.ReadIndex < 0) {
                for (const e of r)
                    if (e && 2 !== e.ChatContentType && (i = e, "" !== (a = this.lag(i, t)))) break
            } else a = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Input") ?? "";
        return a
    }
    lag(e, t) {
        let r = "";
        if (!e) return (t = ModelManager_1.ModelManager.PhoneMsgModel.GetFirstMsgDataByShortMsgId(t.ShortMsgId)) ? t[2] : "";
        switch (e.ContentType) {
            case 1:
                r = e.ContentStr;
                break;
            case 2:
                var i = e.ContentNum,
                    i = ConfigManager_1.ConfigManager.ChatConfig.GetExpressionConfig(i).Name,
                    i = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(i) ?? "";
                r = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Expression", i);
                break;
            case 3:
                r = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Attachment") ?? ""
        }
        return r
    }
    Zkf(e, t) {
        e = e.PhoneMessageConfig;
        t.IsJumpToFirstOption = e?.IsJumpToFirstOption ?? !1
    }
    e2f(e, t, r, i = 0) {
        var a = e.TalkItems;
        let s = i;
        for (; 0 <= s && s < a.length;) s = this.AAf(e, t, r, s);
        r.IsLastOption() || this.DAf(t, r)
    }
    AAf(e, t, r, i = 0) {
        var e = e.TalkItems,
            a = e[i];
        let s = void 0,
            n = -1,
            o = !1;
        if (this.xAf(a) ? s = this.CreateSystemTipChatData(a) : this.Oqf(a) ? r.OptionSelectedMap.has(i) ? n = this.UAf(e, i, r) : (s = this.CreateSelfPhoneMsgChatData(a, !0), o = !0) : s = a.WhoId === PlotDefine_1.PLOT_SELF_SPEAKER_ID || a.WhoId === PlotDefine_1.PLOT_MESSAGE_SELF_SPEAKER_ID ? this.CreateSelfPhoneMsgChatData(a) : this.CreateOtherPhoneMsgChatData(a), s && r.ChatDataList.push(s), 0 <= n) return n;
        if (o) return -1;
        var h = a.Actions?.[0];
        if (h) switch (h.Name) {
            case "FinishTalk":
                return -1;
            case "JumpTalk":
                return this.hWf(h, r)
        }
        var _ = a.Options;
        if (_ && 0 < _.length) {
            if (r.OptionSelectedMap.has(i)) return this.UAf(e, i, r);
            _ = this.CreateSelfPhoneMsgChatData(a, !0);
            if (_) return r.ChatDataList.push(_), -1
        }
        return i + 1
    }
    UAf(e, t, r) {
        var i = t,
            e = e[t].Options;
        if (!e) return i;
        t = r.OptionSelectedMap.get(t);
        if (void 0 === t || t < 0 || t >= e.length) Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[短信剧本配置ERROR] 选项选择索引错误", ["短信ID", r.ShortMsgId]);
        else {
            e = e[t];
            if (!e.Actions || 0 === e.Actions.length) return i + 1;
            t = e.Actions.find(e => "JumpTalk" === e.Name);
            if (t) return this.hWf(t, r);
            i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(r.ShortMsgId);
            Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[短信剧本配置ERROR] 选项配置中找不到JumpTalk类型，注意！JumpTalk必须指向玩家选项所对应的完整发言，而非下一句NPC发言，否则将不显示玩家发言", ["短信ID", r.ShortMsgId], ["剧本ID", i.FlowParam[0]])
        }
        return -1
    }
    DAf(e, t) {
        e = this.BAf(e, t);
        e && t.ChatDataList.push(e)
    }
    hWf(e, t) {
        e = t.IdToIndexMap.get(e.Params.TalkId);
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[短信剧本配置ERROR] JumpTalk指向的选项Index不存在", ["短信ID", t.ShortMsgId]), -1) : e
    }
    ProcessAfterAnswer(e, t) {
        var r, i;
        t < 0 || (r = e.ShowTalkConfig) && (e.ChatDataList.splice(e.ChatDataList.length - 1, 1), (t = this.UAf(r.TalkItems, t, e)) < 0 || (i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(e.ShortMsgId), this.e2f(r, i, e, t)))
    }
    xAf(e) {
        return "PhoneMessage" === e.Type && "SystemTip" === e.MessageType.Type
    }
    Oqf(e) {
        return "Option" === e.Type || "SystemOption" === e.Type
    }
    s1f(e) {
        return (e = e && (e ? SpeakerById_1.configSpeakerById.GetConfig(e) : void 0)) ? [PublicUtil_1.PublicUtil.GetConfigTextByTable(0, e.Id) ?? "", e.HeadIconAsset] : ["", ""]
    }
    kAf(e, t, r = !1) {
        if (r) this.lWf(e, t);
        else switch (t.Type) {
            case "Talk":
                this._Wf(e, t);
                break;
            case "PhoneMessage":
                this.uWf(e, t)
        }
    }
    lWf(t, r) {
        r = r.Options;
        if (r && 0 !== r.length) {
            r = r[0];
            let e = void 0;
            if (r.TypeParams) {
                if ("PhoneMessageEmoji" !== r.TypeParams.Type) return void(Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[短信剧本配置ERROR] 选项配置中找不到选项类型"));
                e = 9
            } else e = 8;
            t.ContentType = e
        } else Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[短信剧本配置ERROR] 选项配置中找不到选项")
    }
    _Wf(e, t) {
        e.IsSendError = "PhoneSendError" === t.Style?.Type, e.ContentStr = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(t.TidTalk) ?? "", this.SetDialogChatData(e, t)
    }
    uWf(e, t) {
        var r = t;
        switch (e.IsSendError = "PhoneSendError" === r.Style?.Type, r.MessageType.Type) {
            case "Emoji":
                this.SetEmojiChatData(e, r);
                break;
            case "Attachment":
                this.SetAttachmentChatData(e, r)
        }
    }
    CreateOtherPhoneMsgChatData(e) {
        var t = new PhoneSystemDefine_1.PhoneMsgChatData(0),
            r = (t.TalkItem = e, this.s1f(e.WhoId));
        return t.SpeakerName = r[0], t.SpeakerHeadIconPath = r[1], this.kAf(t, e), t
    }
    CreateSelfPhoneMsgChatData(e, t = !1) {
        var r = new PhoneSystemDefine_1.PhoneMsgChatData(1),
            i = (r.TalkItem = e, ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId()),
            i = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinIdByRoleId(i),
            i = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(i);
        return r.SpeakerHeadIconPath = i.RoleHeadIconCircle, r.SpeakerName = ModelManager_1.ModelManager.FunctionModel.GetPlayerName(), this.kAf(r, e, t), r
    }
    CreateSystemTipChatData(e) {
        var t;
        if ("SystemTip" === e.MessageType.Type) return (t = new PhoneSystemDefine_1.PhoneMsgChatData(2)).TalkItem = e, t.ContentType = 7, t.ContentStr = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(e.TidTalk) ?? "", t
    }
    SetDialogChatData(e, t) {
        e.ContentType = 1, e.ContentStr = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(t.TidTalk) ?? ""
    }
    SetEmojiChatData(e, t) {
        "Emoji" === t.MessageType.Type && (t = t.MessageType, e.ContentType = 2, e.ContentNum = t.EmojiId)
    }
    SetAttachmentChatData(e, t) {
        "Attachment" === t.MessageType.Type && (t = t.MessageType, e.ContentType = 3, e.ContentNum = t.AttachmentId)
    }
    BAf(e, t) {
        if (e.FinallPopType) {
            var r = new PhoneSystemDefine_1.PhoneMsgChatData(2);
            switch (e.FinallPopType) {
                case 4:
                    r.ContentType = 4, r.QuestId = e.QuestId;
                    break;
                case 5:
                    r.ContentType = 5;
                    var i = BirthDayByMsgId_1.configBirthDayByMsgId.GetConfig(e.Id);
                    r.BirthdayCardItemId = i?.BirthDayCardItemId ?? 0;
                    break;
                case 6:
                    r.ContentType = 6, r.DropId = e.DropId, r.IsFinish = t.IsReceivedReward
            }
            var a = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerConfig(e.WhichChat);
            return r.IsGroupChat = a?.IsGroupChat ?? !1, r.ShortMessageId = e.Id, r.ChatParnetId = e.WhichChat, r.UnLockTime = this.Id2ShortMessagesDict.get(e.Id)?.UnLockTime ?? 0, r
        }
    }
    CoverServerProgressToReadIndex(e) {
        return e - 1
    }
    CoverReadIndexToServerProgress(e) {
        return e + 1
    }
}
exports.PhoneMsgModel = PhoneMsgModel;
//# sourceMappingURL=PhoneMsgModel.js.map