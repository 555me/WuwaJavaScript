"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneMsgModel = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
BirthDayByMsgId_1 = require("../../../Core/Define/ConfigQuery/BirthDayByMsgId");
PhoneInputTimeAll_1 = require("../../../Core/Define/ConfigQuery/PhoneInputTimeAll");
PhoneMessageAttachmentById_1 = require("../../../Core/Define/ConfigQuery/PhoneMessageAttachmentById");
PhoneTipShowListAll_1 = require("../../../Core/Define/ConfigQuery/PhoneTipShowListAll");
PhoneTipShowListByDungeonSubType_1 = require("../../../Core/Define/ConfigQuery/PhoneTipShowListByDungeonSubType");
PlotAudioById_1 = require("../../../Core/Define/ConfigQuery/PlotAudioById");
SpeakerById_1 = require("../../../Core/Define/ConfigQuery/SpeakerById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
MathCommon_1 = require("../../../Core/Utils/Math/MathCommon");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
PublicUtil_1 = require("../../Common/PublicUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
BattleUiControl_1 = require("../BattleUi/BattleUiControl");
PlotAudioModel_1 = require("../Plot/PlotAudioModel");
PlotDefine_1 = require("../Plot/PlotDefine");
PhoneMsgAudioComponent_1 = require("./PhoneMsgAudioComponent");
PhoneSystemDefine_1 = require("./PhoneSystemDefine");
class PhoneMsgModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.NormalDungeonSet = new Set;
        this.MsgInputTimeList = [];
        this.KMv = new Map;
        this.Vq0 = !1;
        this.CurrentUsingChatDialogId = 0;
        this.CurrentUsingChatBgId = 0;
        this.CurrentUsingChatThemeId = 0;
        this.CurrentUsingChatCharmId = 0;
        this.gIM = "";
        this.PAf = new Set;
        this.AAf = new Set;
        this.YdM = new Set;
        this.zdM = new Set;
        this.Hq0 = void 0;
        this.jq0 = void 0;
        this.UqM = void 0;
        this.CurrentToBeNotifiedMsgArray = new Array;
        this.CurrentToBeNotifiedMsgInSmallHeadQueue = [];
        this.CurrentShowingMsgIdInSmallHead = 0;
        this.ChatPartnerIdList = new Array;
        this.ChatPartnerId2ShortMessagesIdsDict = new Map;
        this.Id2ShortMessagesDict = new Map;
        this.Zu0 = void 0;
        this.trv = void 0;
        this.irv = void 0;
        this.nS0 = 0;
        this.sS0 = 0;
        this.t90 = new Map;
        this.i90 = new Map
    }
    get IsChatShowInitDone()
    {
        return this.Vq0 || Log_1.Log.CheckInfo() && Log_1.Log.Info("PhoneSystem", 44, "手机外观设置未初始化，请检查手机系统是否开启！");
        this.Vq0
    }
    GetEmptyTexturePath()
    {
        return this.gIM || (this.gIM = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_CommonNone_UI"));
        this.gIM
    }
    get IsUsingDefaultChatBg()
    {
        return this.IsDefaultChatBg(this.CurrentUsingChatBgId)
    }
    $q0()
    {
        this.Hq0 = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_PhoneMsgChatShowRedDot);
        this.jq0 = new Map;
        this.jq0.set(0, new Set);
        this.jq0.set(1, new Set);
        this.jq0.set(2, new Set);
        for (const i of this.Hq0.GetContainer())
        {
            var e = i % 10;
            t = Math.floor(i / 10);
            this.jq0.has(e) ? this.jq0.get(e).add(t) : this.jq0.set(e, new Set([t]))
        }
        this.UqM = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_PhoneMsgLastOpenBigPanelTime);
        this.nS0 = this.UqM?.Get() ?? 0;
        this.RHy()
    }
    RHy()
    {
        var e = this.jq0?.get(1);
        if (e && 0 < e.size)
            for (const i of [...e]) this.Qq0(1, i);
        e = this.jq0?.get(0);
        if (e)
        {
            var t = [];
            for (const s of e) this.PAf.has(s) || this.AAf.has(s) || t.push(s);
            for (const r of t) this.Qq0(0, r)
        }
    }
    Wq0(e, t)
    {
        return 10 * t + e
    }
    Kq0(e, t)
    {
        void 0 === this.jq0 && (this.jq0 = new Map);
        this.jq0.has(e) ? this.jq0.get(e).add(t) : this.jq0.set(e, new Set([t]));
        e = this.Wq0(e, t);
        this.Hq0 && this.Hq0.Add(e)
    }
    Qq0(e, t)
    {
        void 0 !== this.jq0 && (this.jq0.has(e) && this.jq0.get(e).delete(t); e = this.Wq0(e, t); this.Hq0) && this.Hq0.Remove(e)
    }
    OnInit()
    {
        for (const t of PhoneTipShowListAll_1.configPhoneTipShowListAll.GetConfigList()) this.NormalDungeonSet.add(t.DungeonSubType);
        for (const i of PhoneInputTimeAll_1.configPhoneInputTimeAll.GetConfigList())
        {
            var e = new PhoneSystemDefine_1.PhoneMsgInputTimeData(i);
            this.MsgInputTimeList.push(e)
        }
        return this.InitFilterSets(), !0
    }
    InitChatShow(e, t, i, s, r, o, n, a)
    {
        this.CurrentUsingChatDialogId = e;
        this.CurrentUsingChatBgId = t;
        this.CurrentUsingChatThemeId = i;
        this.CurrentUsingChatCharmId = s;
        this.SetUnLockChatDialogIds(r);
        this.SetUnLockChatBgIds(o);
        this.SetUnLockChatThemeIds(n);
        this.SetUnLockChatCharmIds(a);
        this.Vq0 = !0;
        this.$q0()
    }
    CheckIsInWhiteList()
    {
        if ("BattleView" !== BattleUiControl_1.BattleUiControl.GetMainViewName())
        {
            var e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
            e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
            if (!e || !this.NormalDungeonSet.has(e.InstSubType)) return !1;
            if (12 === e.InstSubType)
                if (!PhoneTipShowListByDungeonSubType_1.configPhoneTipShowListByDungeonSubType.GetConfig(12).WorldDungeonSubTypeList.includes(e.WorldDungeonSubType)) return !1
        }
        return !0
    }
    SetUnLockChatDialogIds(e)
    {
        for (const t of e) this.PAf.add(t)
    }
    SetUnLockChatBgIds(e)
    {
        for (const t of e) this.AAf.add(t)
    }
    SetUnLockChatThemeIds(e)
    {
        for (const t of e) this.YdM.add(t)
    }
    SetUnLockChatCharmIds(e)
    {
        for (const t of e) this.zdM.add(t)
    }
    OnPhoneMsgDialogAndBgAddNotify(e)
    {
        if (e.Naf)
        {
            this.SetUnLockChatDialogIds(e.Naf);
            for (const t of e.Naf) this.Kq0(0, t)
        }
        if (e.Haf)
        {
            this.SetUnLockChatBgIds(e.Haf);
            for (const i of e.Haf) this.Kq0(0, i)
        }
        if (e.GWy)
        {
            this.SetUnLockChatThemeIds(e.GWy);
            for (const s of e.GWy) this.Kq0(0, s)
        }
        if (e.OWy)
        {
            this.SetUnLockChatCharmIds(e.OWy);
            for (const r of e.OWy) this.Kq0(0, r)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmRedDotUpdate)
    }
    IsChatDialogUnlocked(e)
    {
        return this.PAf.has(e)
    }
    IsChatBgUnlocked(e)
    {
        return this.AAf.has(e)
    }
    IsChatThemeUnlocked(e)
    {
        return this.YdM.has(e)
    }
    IsChatCharmUnlocked(e)
    {
        return this.zdM.has(e)
    }
    IsChatShowHasRedDotById(e)
    {
        return !!this.jq0 && (this.jq0.get(0)?.has(e) ?? !1)
    }
    RemoveChatShowRedDotById(e)
    {
        this.Qq0(0, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmRedDotUpdate)
    }
    IsChatShowHasRedDot()
    {
        return this.Xq0(0)
    }
    Xq0(e)
    {
        return !!this.jq0 && void 0 !== (e = this.jq0.get(e)) && 0 < e.size
    }
    IsDefaultChatBg(e)
    {
        return e === PhoneSystemDefine_1.DEFAULT_CHAT_BG_ID
    }
    IsDefaultTheme(e)
    {
        return e === PhoneSystemDefine_1.DEFAULT_CHAT_THEME_ID
    }
    OnPhoneMsgUpdateNotify(e)
    {
        var t = e.x9n;
        this.AddMessages(e.gIc, t);
        for (const o of e.pIc)
        {
            this.Id2ShortMessagesDict.has(o) && this.Id2ShortMessagesDict.delete(o);
            var i, s;
            r = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(o);
            r && this.ChatPartnerId2ShortMessagesIdsDict.has(r.WhichChat) && (-1 !== (s = (i = this.ChatPartnerId2ShortMessagesIdsDict.get(r.WhichChat)).indexOf(o)) && i.splice(s, 1); 0 === i.length) && (this.ChatPartnerId2ShortMessagesIdsDict.delete(r.WhichChat); this.ChatPartnerIdList) && this.ChatPartnerIdList.includes(r.WhichChat) && this.ChatPartnerIdList.splice(this.ChatPartnerIdList.indexOf(r.WhichChat), 1)
        }
        0 < e.pIc.length && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneHaveMsgToRemove)
    }
    AddMessages(e; t = void 0; i = !0; s = !0)
    {
        let r = i;
        o = 0;
        for (const g of e)
        {
            var n = g.v9n;
            a = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(n);
            if (a)
            {
                var h = new PhoneSystemDefine_1.PhoneMsgShortMsgData(n);
                f = (this.Id2ShortMessagesDict.set(n, h); h.IsRead = g.qSs; h.IsReceived = g.Gaf; h.LatestProgress = g.Oaf; h.UnLockTime = g.yzs, ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(n));
                _ = Number(MathUtils_1.MathUtils.LongToBigInt(h.UnLockTime));
                u = (!h.IsRead && 1 === f.TipType && _ > o && (o = _), g.to1);
                for (const c of Object.keys(u))
                {
                    var l = u[c];
                    h.SelectedOptionsDict.set(Number(c), l)
                }
                f = a.WhichChat;
                switch (this.ChatPartnerIdList.includes(f) || this.ChatPartnerIdList.push(f); this.ChatPartnerId2ShortMessagesIdsDict.has(f) ? (_ = this.ChatPartnerId2ShortMessagesIdsDict.get(f)).includes(n) || _.push(n) : this.ChatPartnerId2ShortMessagesIdsDict.set(f, [n]), t)
                {
                    case Protocol_1.Aki.Protocol.Qaf.Proto_None:
                        Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "短信通知原因为Proto_None, 请联系后端");
                        r = !1;
                        break;
                    case Protocol_1.Aki.Protocol.Qaf.Proto_QuestFix:
                    case Protocol_1.Aki.Protocol.Qaf.Proto_ActionRevert:
                        r = !1
                }
                r && a.TipType && ((1 === a.TipType ? this.CurrentToBeNotifiedMsgInSmallHeadQueue : this.CurrentToBeNotifiedMsgArray).push(n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnNewPhoneMsgNeedShowTips))
            }
        }
        s && this.SetLatestShortMsgTime(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgAdd, 0);
        this.SortChatPartnerAndMessages()
    }
    SortChatPartnerAndMessages()
    {
        this.SortAllMessages();
        this.SortChatPartnerList()
    }
    SortAllMessages()
    {
        if (!(this.ChatPartnerId2ShortMessagesIdsDict.size <= 1))
            for (const r of this.ChatPartnerId2ShortMessagesIdsDict.values())
                if (!(r.length <= 1))
                {
                    var e = [];
                    t = [];
                    for (const o of r)
                    {
                        var i = this.Id2ShortMessagesDict.get(o);
                        s = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(o);
                        (i && s && 6 === s.FinallPopType && !i.IsReceived ? e : t).push(o)
                    }
                    t.sort((e, t) =>
                    {
                        var e = this.Id2ShortMessagesDict.get(e);
                        t = this.Id2ShortMessagesDict.get(t);
                        return !e.IsRead && t.IsRead ? -1 : e.IsRead && !t.IsRead ? 1 : (e = e.UnLockTime) === (t = t.UnLockTime) ? 0 : e < t ? 1 : -1
                    });
                    r.length = 0, r.push(...e, ...t)
                }
    }
    SortChatPartnerList()
    {
        this.Zu0 = [];
        this.trv = [];
        this.irv = [];
        for (const e of this.ChatPartnerIdList)(this.IsSomeOneHasUnReceivedMsg(e) ? this.Zu0 : this.rrv(e) ? this.trv : this.irv).push(e);
        this.SortReceivedPartnerList();
        this.ChatPartnerIdList = [...this.Zu0, ...this.trv, ...this.irv]
    }
    rrv(e)
    {
        e = this.GetAllPhoneMsgShortMsgDataByChatPartnerId(e);
        if (e)
            for (const t of e)
                if (!t.IsRead) return !0;
        return !1
    }
    SortReceivedPartnerList()
    {
        this.trv && 0 < this.trv.length && this.trv.sort((e, t) => this.nrv(e, t));
        this.irv && 0 < this.irv.length && this.irv.sort((e, t) => this.nrv(e, t))
    }
    nrv(e, t)
    {
        var e = this.ChatPartnerId2ShortMessagesIdsDict.get(e);
        t = this.ChatPartnerId2ShortMessagesIdsDict.get(t);
        i = this.Id2ShortMessagesDict.get(e[0]);
        s = this.Id2ShortMessagesDict.get(t[0]);
        i = Number(MathUtils_1.MathUtils.LongToBigInt(i.UnLockTime));
        s = Number(MathUtils_1.MathUtils.LongToBigInt(s.UnLockTime));
        return i === s ? e[0] < t[0] ? 1 : -1 : i < s ? 1 : -1
    }
    GetAllChatPartnerIds()
    {
        return this.ChatPartnerIdList
    }
    GetAllPhoneMsgShortMsgDataByChatPartnerId(e)
    {
        if (this.ChatPartnerIdList.includes(e))
        {
            e = this.ChatPartnerId2ShortMessagesIdsDict.get(e);
            if (!e) return;
            var t = [];
            for (const s of e)
            {
                var i = this.Id2ShortMessagesDict.get(s);
                i && t.push(i)
            }
            return t
        }
    }
    GetPhoneMsgShortMsgDataByShortMsgId(e)
    {
        if (this.Id2ShortMessagesDict.has(e)) return this.Id2ShortMessagesDict.get(e)
    }
    GetFirstMsgDataByShortMsgId(e)
    {
        if (this.GetPhoneMsgShortMsgDataByShortMsgId(e))
        {
            e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(e);
            e = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(e.FlowParam[0], Number(e.FlowParam[1]), Number(e.FlowParam[2]));
            if (e)
                if (e[0])
                    for (const o of e)
                        if ("ShowTalk" === o.Name)
                            for (const n of o.Params.TalkItems)
                                if (!this.BAf(n))
                                {
                                    var t = n.WhoId ? SpeakerById_1.configSpeakerById.GetConfig(n.WhoId) : void 0;
                                    if (!t) return;
                                    var t = PublicUtil_1.PublicUtil.GetConfigTextByTable(0, t.Id) ?? "";
                                    i = SpeakerById_1.configSpeakerById.GetConfig(n.WhoId).HeadIconAsset;
                                    let e = "";
                                    switch (n.Type)
                                    {
                                        case "Talk":
                                            e = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(n.TidTalk) ?? "";
                                            break;
                                        case "PhoneMessage":
                                            var s = n;
                                            switch (s.MessageType.Type)
                                            {
                                                case "Emoji":
                                                    var r = s.MessageType.EmojiId;
                                                    r = ConfigManager_1.ConfigManager.ChatConfig.GetExpressionConfig(r).Name;
                                                    r = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(r) ?? "";
                                                    e = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Expression", r);
                                                    break;
                                                case "Attachment":
                                                    e = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Attachment") ?? ""
                                            }
                                    }
                                    return [t, i, e]
                                }
        }
    }
    IsShortMsgRead(e)
    {
        e = this.GetPhoneMsgShortMsgDataByShortMsgId(e);
        return !!e && e.IsRead
    }
    IsSomeOneHasUnReadMsg(e)
    {
        e = this.GetAllPhoneMsgShortMsgDataByChatPartnerId(e);
        if (e)
            for (const t of e)
                if (!t.IsRead) return !0;
        return !1
    }
    IsSomeOneHasUnReceivedMsg(e)
    {
        e = this.GetAllPhoneMsgShortMsgDataByChatPartnerId(e);
        if (e)
            for (const i of e)
            {
                var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(i.ShortMsgId);
                if (t && 6 === t.FinallPopType && !i.IsReceived) return !0
            }
        return !1
    }
    SetLastOpenBigPanelTime(e)
    {
        e = Math.floor(e / CommonDefine_1.MILLIONSECOND_PER_SECOND);
        e > this.nS0 && (this.nS0 = e; this.UqM?.Set(e))
    }
    SetLatestShortMsgTime(e)
    {
        e > this.sS0 && (this.sS0 = e)
    }
    IsHasPhoneMsgUnReview()
    {
        return this.sS0 > this.nS0
    }
    IsAllPhoneMsgRead()
    {
        for (const e of this.Id2ShortMessagesDict.values())
            if (!e.IsRead) return !1;
        return !0
    }
    IsHasUnReceivedMsg()
    {
        for (const t of this.Id2ShortMessagesDict.values())
        {
            var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(t.ShortMsgId);
            if (e && 6 === e.FinallPopType && !t.IsReceived) return !0
        }
        return !1
    }
    IsPhoneMsgUnlock(e)
    {
        return this.Id2ShortMessagesDict.has(e)
    }
    SetShortMsgOptionData(e, t, i)
    {
        var s = this.GetPhoneMsgShortMsgDataByShortMsgId(e);
        s && (s.SelectedOptionsDict.set(t, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUpdateShortMsgOptionData, e))
    }
    GetShortMsgHasAnySelectedOption(e)
    {
        e = this.GetPhoneMsgShortMsgDataByShortMsgId(e);
        return !!e && 0 < e.SelectedOptionsDict.size
    }
    SetShortMsgRewardData(e, t)
    {
        e = this.GetPhoneMsgShortMsgDataByShortMsgId(e);
        e && (e.IsReceived = !0)
    }
    async CreateShortMessageDisplayDataByShortMsgId(e)
    {
        e = this.GetPhoneMsgShortMsgDataByShortMsgId(e);
        if (e) return this.CreateShortMessageDisplayData(e)
    }
    async CreateShortMessageDisplayData(e)
    {
        var t = e.ShortMsgId;
        i = new PhoneSystemDefine_1.ShortMessageDisplayData(t);
        e = (i.ReadIndex = this.CoverServerProgressToReadIndex(e.LatestProgress); i.OptionSelectedMap = new Map(e.SelectedOptionsDict); i.IsReceivedReward = e.IsReceived; i.ChatDataList.length = 0, ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(t));
        s = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(e.FlowParam[0], Number(e.FlowParam[1]), Number(e.FlowParam[2]));
        if (s)
        {
            var r = s.find(e => "SetPlotMode" === e.Name);
            r = (r && (r = r.Params; this.Lkf(r, i)), s.find(e => "ShowTalk" === e.Name));
            r && (s = r.Params, i.InitTalkItemData(s), await this.QMv(s); this.wkf(s, e, i)), i.IsJumpToFirstOption && 0 === i.OptionSelectedMap.size && (i.ReadIndex = i.ChatDataList.length - 1);
            i.ReadIndex = MathCommon_1.MathCommon.Clamp(i.ReadIndex, -1, i.ChatDataList.length - 1);
            for (const o of i.ChatDataList) o.ShortMessageId = t
        }
        return i
    }
    async GetLastChatTextByShortMsgId(e; t = 0)
    {
        e = await this.CreateShortMessageDisplayDataByShortMsgId(e);
        return e ? -1 === e.ReadIndex ? this.GetLastChatTextByDisplayData(e, 0) : this.GetLastChatTextByDisplayData(e, t) : ""
    }
    GetLastChatTextByDisplayData(t; e = 0)
    {
        var i = t.ChatDataList;
        if (0 === i.length) return "";
        let s = void 0;
        r = "";
        o = 0;
        switch (e)
        {
            case 0:
                o = t.ReadIndex;
                break;
            case 1:
                o = i.length - 1
        }
        for (let e = o; 0 <= e; e--)
        {
            var n = i[e];
            if (n && 2 !== n.ChatContentType && (s = n, "" !== (r = this._ag(s, t)))) break
        }
        if ("" === r)
            if (t.ReadIndex < 0)
            {
                for (const a of i)
                    if (a && 2 !== a.ChatContentType && (s = a, "" !== (r = this._ag(s, t)))) break
            }
        else r = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Input") ?? "";
        return r
    }
    _ag(e, t)
    {
        let i = "";
        if (!e) return (t = ModelManager_1.ModelManager.PhoneMsgModel.GetFirstMsgDataByShortMsgId(t.ShortMsgId)) ? t[2] : "";
        switch (e.ContentType)
        {
            case 1:
                i = e.ContentStr;
                break;
            case 2:
                var s = e.ContentNum;
                s = ConfigManager_1.ConfigManager.ChatConfig.GetExpressionConfig(s).Name;
                s = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(s) ?? "";
                i = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Expression", s);
                break;
            case 3:
                s = PhoneMessageAttachmentById_1.configPhoneMessageAttachmentById.GetConfig(e.ContentNum)?.Type;
                i = "InformationView" === s ? ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Information") ?? "" : ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Attachment") ?? "";
                break;
            case 10:
                var s = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("MessagePreview_Voice") ?? "";
                r = Math.round(e.VoiceDuration / CommonDefine_1.MILLIONSECOND_PER_SECOND);
                r = Math.max(r, 1);
                i = "" + s + r + "″"
        }
        return i
    }
    Lkf(e, t)
    {
        e = e.PhoneMessageConfig;
        t.IsJumpToFirstOption = e?.IsJumpToFirstOption ?? !1
    }
    async QMv(e)
    {
        this.KMv.clear();
        var t;
        i = [];
        for (const s of e.TalkItems) "PhoneMessage" === s.Type && "Voice" === s.MessageType.Type && (t = this.XMv(s), i.push(t));
        0 < i.length && await Promise.all(i)
    }
    async XMv(i)
    {
        const s = new CustomPromise_1.CustomPromise;
        var e = i.PlayVoice ? PlotAudioById_1.configPlotAudioById.GetConfig(i.TidTalk) : void 0;
        return e ? (e = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(e), AudioSystem_1.AudioSystem.PostEvent(PhoneMsgAudioComponent_1.PLOT_SILENCE_AUDIO_EVENT, void 0,
        {
            ExternalSourceName: PhoneMsgAudioComponent_1.PLOT_SILENCE_EXTERNAL_SOURCE_NAME,
            ExternalSourceMediaName: e,
            CallbackMask: 8,
            CallbackHandler: (e, t) =>
            {
                3 === e && (0 === (e = Number(t.Duration.toFixed(1))) && Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "[短信语音配置ERROR] 获取到的资源时长为0，请检查", ["语音Id", i.Id]); this.KMv.set(i.Id, e));
                s.SetResult(void 0)
            }
        })) : s.SetResult(void 0), s.Promise
    }
    wkf(e, t, i; s = 0)
    {
        var r = e.TalkItems;
        let o = s;
        for (; 0 <= o && o < r.length;) o = this.DAf(e, t, i, o);
        i.IsLastOption() || this.UAf(t, i)
    }
    DAf(e, t, i; s = 0)
    {
        var e = e.TalkItems;
        r = e[s];
        let o = void 0;
        n = -1;
        a = !1;
        if (this.BAf(r) ? o = this.CreateSystemTipChatData(r) : this.Gqf(r) ? i.OptionSelectedMap.has(s) ? n = this.xAf(e, s, i) : (o = this.CreateSelfPhoneMsgChatData(r, !0); a = !0) : o = r.WhoId === PlotDefine_1.PLOT_SELF_SPEAKER_ID || r.WhoId === PlotDefine_1.PLOT_MESSAGE_SELF_SPEAKER_ID ? this.CreateSelfPhoneMsgChatData(r) : this.CreateOtherPhoneMsgChatData(r), o && (i.ChatDataList.push(o); 10 === o.ContentType) && (o.VoiceEventHash = 1e3 * t.Id + s; 1 === o.ChatContentType) && this.Kq0(2, o.VoiceEventHash), 0 <= n) return n;
        if (a) return -1;
        var h = r.Actions?.[0];
        if (h) switch (h.Name)
        {
            case "FinishTalk":
                return -1;
            case "JumpTalk":
                return this.lWf(h, i)
        }
        t = r.Options;
        if (t && 0 < t.length)
        {
            if (i.OptionSelectedMap.has(s)) return this.xAf(e, s, i);
            t = this.CreateSelfPhoneMsgChatData(r, !0);
            if (t) return i.ChatDataList.push(t), -1
        }
        return s + 1
    }
    xAf(e, t, i)
    {
        var s = t;
        e = e[t].Options;
        if (!e) return s;
        t = i.OptionSelectedMap.get(t);
        if (void 0 === t || t < 0 || t >= e.length) Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "[短信剧本配置ERROR] 选项选择索引错误", ["短信ID", i.ShortMsgId]);
        else
        {
            e = e[t];
            if (!e.Actions || 0 === e.Actions.length) return s + 1;
            t = e.Actions.find(e => "JumpTalk" === e.Name);
            if (t) return this.lWf(t, i);
            s = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(i.ShortMsgId);
            Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "[短信剧本配置ERROR] 选项配置中找不到JumpTalk类型，注意！JumpTalk必须指向玩家选项所对应的完整发言，而非下一句NPC发言，否则将不显示玩家发言", ["短信ID", i.ShortMsgId], ["剧本ID", s.FlowParam[0]])
        }
        return -1
    }
    UAf(e, t)
    {
        e = this.kAf(e, t);
        e && t.ChatDataList.push(e)
    }
    lWf(e, t)
    {
        e = t.IdToIndexMap.get(e.Params.TalkId);
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "[短信剧本配置ERROR] JumpTalk指向的选项Index不存在", ["短信ID", t.ShortMsgId]), -1) : e
    }
    ProcessAfterAnswer(e, t)
    {
        var i, s;
        t < 0 || (i = e.ShowTalkConfig) && (e.ChatDataList.splice(e.ChatDataList.length - 1, 1), (t = this.xAf(i.TalkItems, t, e)) < 0 || (s = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(e.ShortMsgId); this.wkf(i, s, e, t)))
    }
    BAf(e)
    {
        return "PhoneMessage" === e.Type && "SystemTip" === e.MessageType.Type
    }
    Gqf(e)
    {
        return "Option" === e.Type || "SystemOption" === e.Type
    }
    S1f(e)
    {
        return (e = e && SpeakerById_1.configSpeakerById.GetConfig(e)) ? [PublicUtil_1.PublicUtil.GetConfigTextByTable(0, e.Id) ?? "", e.HeadIconAsset] : ["", ""]
    }
    qAf(e, t; i = !1)
    {
        if (i) this._Wf(e, t);
        else switch (t.Type)
        {
            case "Talk":
                this.uWf(e, t);
                e.SetScrollWaitTime(t.OtherIsTypingDuration ?? 0);
                break;
            case "PhoneMessage":
                this.cWf(e, t);
                e.SetScrollWaitTime(t.OtherIsTypingDuration ?? 0)
        }
    }
    _Wf(t, i)
    {
        i = i.Options;
        if (i && 0 !== i.length)
        {
            i = i[0];
            let e = void 0;
            if (i.TypeParams)
            {
                if ("PhoneMessageEmoji" !== i.TypeParams.Type) return void(Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "[短信剧本配置ERROR] 选项配置中找不到选项类型"));
                e = 9
            }
            else e = 8;
            t.ContentType = e
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "[短信剧本配置ERROR] 选项配置中找不到选项")
    }
    uWf(e, t)
    {
        e.IsSendError = "PhoneSendError" === t.Style?.Type;
        e.ContentStr = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(t.TidTalk) ?? "";
        this.SetDialogChatData(e, t)
    }
    cWf(e, t)
    {
        var i = t;
        switch (e.IsSendError = "PhoneSendError" === i.Style?.Type, i.MessageType.Type)
        {
            case "Emoji":
                this.SetEmojiChatData(e, i);
                break;
            case "Attachment":
                this.SetAttachmentChatData(e, i);
                break;
            case "Voice":
                this.SetVoiceChatData(e, i)
        }
    }
    CreateOtherPhoneMsgChatData(e)
    {
        var t = new PhoneSystemDefine_1.PhoneMsgChatData(0);
        i = (t.TalkItem = e; this.S1f(e.WhoId));
        return t.SpeakerName = i[0];
        t.SpeakerHeadIconPath = i[1];
        this.qAf(t, e), t
    }
    CreateSelfPhoneMsgChatData(e; t = !1)
    {
        var i = new PhoneSystemDefine_1.PhoneMsgChatData(1);
        s = (i.TalkItem = e, ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId());
        s = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinIdByRoleId(s);
        s = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(s);
        return i.SpeakerHeadIconPath = s.RoleHeadIconCircle;
        i.SpeakerName = ModelManager_1.ModelManager.FunctionModel.GetPlayerName();
        this.qAf(i, e, t), i
    }
    CreateSystemTipChatData(e)
    {
        var t;
        if ("SystemTip" === e.MessageType.Type) return (t = new PhoneSystemDefine_1.PhoneMsgChatData(2)).TalkItem = e;
        t.ContentType = 7;
        t.ContentStr = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(e.TidTalk) ?? "", t
    }
    SetDialogChatData(e, t)
    {
        e.ContentType = 1;
        e.ContentStr = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(t.TidTalk) ?? ""
    }
    SetEmojiChatData(e, t)
    {
        "Emoji" === t.MessageType.Type && (t = t.MessageType; e.ContentType = 2; e.ContentNum = t.EmojiId)
    }
    SetAttachmentChatData(e, t)
    {
        "Attachment" === t.MessageType.Type && (t = t.MessageType; e.ContentType = 3; e.ContentNum = t.AttachmentId)
    }
    SetVoiceChatData(e, t)
    {
        var i, s;
        "Voice" === t.MessageType.Type && (i = t.MessageType; e.ContentType = 10; e.TalkItem = t; s = this.KMv.get(t.Id) ?? 0; e.VoiceDuration = s; e.ContentStr = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(t.TidTalk) ?? ""; e.PushCondition = i.PushCondition; e.IsAutoPlay = i.AutoPlay ?? !1)
    }
    kAf(e, t)
    {
        if (e.FinallPopType)
        {
            var i = new PhoneSystemDefine_1.PhoneMsgChatData(2);
            switch (e.FinallPopType)
            {
                case 4:
                    i.ContentType = 4;
                    i.QuestId = e.QuestId;
                    break;
                case 5:
                    i.ContentType = 5;
                    var s = BirthDayByMsgId_1.configBirthDayByMsgId.GetConfig(e.Id);
                    i.BirthdayCardItemId = s?.BirthDayCardItemId ?? 0;
                    break;
                case 6:
                    i.ContentType = 6;
                    i.DropId = e.DropId;
                    i.IsFinish = t.IsReceivedReward
            }
            var r = e.WhichChat;
            r = this.GetChatPartnerConfigNew(r);
            return i.IsGroupChat = r?.IsGroupChat ?? !1;
            i.ShortMessageId = e.Id;
            i.ChatPartnerId = e.WhichChat;
            i.UnLockTime = this.Id2ShortMessagesDict.get(e.Id)?.UnLockTime ?? 0, i
        }
    }
    CoverServerProgressToReadIndex(e)
    {
        return e - 1
    }
    CoverReadIndexToServerProgress(e)
    {
        return e + 1
    }
    GetEmojiTexturePathByEmojiId(e)
    {
        var t;
        i = ConfigManager_1.ConfigManager.ChatConfig.GetExpressionConfig(e);
        return i ? (t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(), i.MaleVariant && 1 === t ? i.MaleVariant : i.ExpressionTexturePath) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "[短信表情包配置ERROR] 表情包配置中不存在对应Id" + e), "")
    }
    GetChatPartnerConfigNew(e)
    {
        return ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerConfig(e)
    }
    AddVoiceRedDot(e)
    {
        this.Kq0(2, e)
    }
    TryGetVoiceRedDot(e)
    {
        return (this.jq0?.get(2))?.has(e) ?? !1
    }
    get SelectedFilterIdSet()
    {
        const t = new Set;
        for (const e of this.i90.values()) e.forEach(e => t.add(e));
        return t
    }
    InitFilterSets()
    {
        this.t90.clear();
        this.i90.clear();
        var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatFilterTypeConfigList();
        t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatPartnerFilterConfigList();
        if (e && t)
        {
            for (const r of e) this.t90.set(r.Id, new Set);
            this.i90.set(r.Id, new Set);
            for (const o of t)
                for (var [i, s] of this.t90)
                    if (o.Type === i)
                    {
                        s.add(o.Id);
                        break
                    }
        }
    }
    SetSelectedFilterIdSet(e)
    {
        for (const s of this.i90.values()) s.clear();
        for (const r of e)
            for (var [t, i] of this.t90)
                if (i.has(r))
                {
                    this.i90.get(t).add(r);
                    break
                } EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgFilterChanged)
    }
    ClearSelectedFilterIdSet()
    {
        for (const e of this.i90.values()) e.clear();
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgFilterChanged)
    }
    IsThisChatPartnerCanShow(e)
    {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerConfig(e);
        if (!t) return !1;
        e = ModelManager_1.ModelManager.PhoneMsgModel.GetAllPhoneMsgShortMsgDataByChatPartnerId(e);
        if (!e) return !1;
        let i = !1;
        for (const r of e)
            if (this.IsThisMessageCanShow(r.ShortMsgId))
            {
                i = !0;
                break
            } if (!i) return !1;
        e = t.IsGroupChat ? PhoneSystemDefine_1.GROUP_CHAT_FILTER_ID : t.TypeFilter;
        e = this.r90(e);
        let s = !1;
        for (const o of t.RegionFilterList)
            if (this.r90(o))
            {
                s = !0;
                break
            } return e && s
    }
    IsThisMessageCanShow(e)
    {
        var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(e);
        return !!e && (e = this.o90(e.FinallPopType); this.r90(e))
    }
    r90(e)
    {
        let t = void 0;
        0 !== this.t90.size && 0 !== this.i90.size || this.InitFilterSets();
        for (var [i, s] of this.t90)
            if (s.has(e))
            {
                t = i;
                break
            } var r;
        return void 0 !== t && (!(r = this.i90.get(t)) || 0 === r.size || r.has(e))
    }
    o90(e)
    {
        switch (e)
        {
            case 4:
                return 3001;
            case 6:
                return 3002;
            default:
                return 3003
        }
    }
}
exports.PhoneMsgModel = PhoneMsgModel;
//# sourceMappingURL=PhoneMsgModel.js.map
