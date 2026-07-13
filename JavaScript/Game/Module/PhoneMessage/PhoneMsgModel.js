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
        this.sdv = new Map;
        this.aq0 = !1;
        this.CurrentUsingChatDialogId = 0;
        this.CurrentUsingChatBgId = 0;
        this.PAf = new Set;
        this.AAf = new Set;
        this.hq0 = void 0;
        this.lq0 = void 0;
        this.CurrentToBeNotifiedMsgArray = new Array;
        this.CurrentToBeNotifiedMsgInSmallHeadQueue = [];
        this.CurrentShowingMsgIdInSmallHead = 0;
        this.ChatPartnerIdList = new Array;
        this.ChatPartnerId2ShortMessagesIdsDict = new Map;
        this.Id2ShortMessagesDict = new Map;
        this.Wu0 = void 0;
        this.UZ0 = void 0;
        this.DZ0 = void 0;
        this.Jy0 = 0;
        this.Zy0 = 0;
        this.WE0 = new Map;
        this.KE0 = new Set;
        this.z80 = new Map;
        this.J80 = new Map
    }
    get IsChatShowInitDone()
    {
        return this.aq0 || Log_1.Log.CheckInfo() && Log_1.Log.Info("PhoneSystem", 43, "手机外观设置未初始化，请检查手机系统是否开启！");
        this.aq0
    }
    get IsUsingDefaultChatBg()
    {
        return this.IsDefaultChatBg(this.CurrentUsingChatBgId)
    }
    _q0()
    {
        this.hq0 = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_PhoneMsgChatShowRedDot);
        this.lq0 = new Map;
        this.lq0.set(0, new Set);
        this.lq0.set(1, new Set);
        this.lq0.set(2, new Set);
        for (const i of this.hq0.GetContainer())
        {
            var e = i % 10;
            t = Math.floor(i / 10);
            this.lq0.has(e) ? this.lq0.get(e).add(t) : this.lq0.set(e, new Set([t]))
        }
        this.Mkv()
    }
    Mkv()
    {
        var e = this.lq0?.get(0);
        if (e)
        {
            var t = [];
            for (const i of e) this.PAf.has(i) || this.AAf.has(i) || t.push(i);
            for (const r of t) this.dq0(0, r)
        }
    }
    uq0(e, t)
    {
        return 10 * t + e
    }
    cq0(e, t)
    {
        void 0 === this.lq0 && (this.lq0 = new Map);
        this.lq0.has(e) ? this.lq0.get(e).add(t) : this.lq0.set(e, new Set([t]));
        e = this.uq0(e, t);
        this.hq0 && this.hq0.Add(e)
    }
    dq0(e, t)
    {
        void 0 !== this.lq0 && (this.lq0.has(e) && this.lq0.get(e).delete(t); e = this.uq0(e, t); this.hq0) && this.hq0.Remove(e)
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
    InitChatShow(e, t, i, r)
    {
        this.CurrentUsingChatDialogId = e;
        this.CurrentUsingChatBgId = t;
        this.SetUnLockChatDialogIds(i);
        this.SetUnLockChatBgIds(r);
        this.aq0 = !0;
        this._q0()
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
    OnPhoneMsgDialogAndBgAddNotify(e)
    {
        if (e.Naf)
        {
            this.SetUnLockChatDialogIds(e.Naf);
            for (const t of e.Naf) this.cq0(0, t)
        }
        if (e.Haf)
        {
            this.SetUnLockChatBgIds(e.Haf);
            for (const i of e.Haf) this.cq0(0, i)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhoneMsgDialogAndBgUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhoneMsgDialogAndBgRedDotUpdate)
    }
    IsChatDialogUnlocked(e)
    {
        return this.PAf.has(e)
    }
    IsChatBgUnlocked(e)
    {
        return this.AAf.has(e)
    }
    IsChatShowHasRedDotById(e)
    {
        return !!this.lq0 && (this.lq0.get(0)?.has(e) ?? !1)
    }
    RemoveChatShowRedDotById(e)
    {
        this.dq0(0, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhoneMsgDialogAndBgRedDotUpdate)
    }
    IsChatShowHasRedDot()
    {
        return this.mq0(0)
    }
    mq0(e)
    {
        return !!this.lq0 && void 0 !== (e = this.lq0.get(e)) && 0 < e.size
    }
    IsDefaultChatBg(e)
    {
        return e === PhoneSystemDefine_1.DEFAULT_CHAT_BG_ID
    }
    OnPhoneMsgUpdateNotify(e)
    {
        var t = e.x9n;
        this.AddMessages(e.gIc, t);
        for (const o of e.pIc)
        {
            this.Id2ShortMessagesDict.has(o) && this.Id2ShortMessagesDict.delete(o);
            var i, r;
            s = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(o);
            s && this.ChatPartnerId2ShortMessagesIdsDict.has(s.WhichChat) && (-1 !== (r = (i = this.ChatPartnerId2ShortMessagesIdsDict.get(s.WhichChat)).indexOf(o)) && i.splice(r, 1); 0 === i.length) && (this.ChatPartnerId2ShortMessagesIdsDict.delete(s.WhichChat); this.ChatPartnerIdList) && this.ChatPartnerIdList.includes(s.WhichChat) && this.ChatPartnerIdList.splice(this.ChatPartnerIdList.indexOf(s.WhichChat), 1)
        }
        0 < e.pIc.length && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneHaveMsgToRemove);
        this.UpdateNewPartnerAndSpeakerSet(e.dy0)
    }
    AddMessages(e; t = void 0; i = !0; r = !0)
    {
        let s = i;
        o = 0;
        for (const l of e)
        {
            var n = l.v9n;
            a = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(n);
            if (a)
            {
                var h = new PhoneSystemDefine_1.PhoneMsgShortMsgData(n);
                f = (this.Id2ShortMessagesDict.set(n, h); h.IsRead = l.qSs; h.IsReceived = l.Gaf; h.LatestProgress = l.Oaf; h.UnLockTime = l.yzs, ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(n));
                _ = Number(MathUtils_1.MathUtils.LongToBigInt(h.UnLockTime));
                u = (!h.IsRead && 1 === f.TipType && _ > o && (o = _), l.to1);
                for (const d of Object.keys(u))
                {
                    var g = u[d];
                    h.SelectedOptionsDict.set(Number(d), g)
                }
                f = a.WhichChat;
                switch (this.ChatPartnerIdList.includes(f) || this.ChatPartnerIdList.push(f); this.ChatPartnerId2ShortMessagesIdsDict.has(f) ? (_ = this.ChatPartnerId2ShortMessagesIdsDict.get(f)).includes(n) || _.push(n) : this.ChatPartnerId2ShortMessagesIdsDict.set(f, [n]), t)
                {
                    case Protocol_1.Aki.Protocol.Qaf.Proto_None:
                        Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "短信通知原因为Proto_None, 请联系后端");
                        s = !1;
                        break;
                    case Protocol_1.Aki.Protocol.Qaf.Proto_QuestFix:
                    case Protocol_1.Aki.Protocol.Qaf.Proto_ActionRevert:
                        s = !1
                }
                s && a.TipType && ((1 === a.TipType ? this.CurrentToBeNotifiedMsgInSmallHeadQueue : this.CurrentToBeNotifiedMsgArray).push(n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnNewPhoneMsgNeedShowTips))
            }
        }
        r && this.SetLatestShortMsgTime(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgAdd, 0);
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
            for (const s of this.ChatPartnerId2ShortMessagesIdsDict.values())
                if (!(s.length <= 1))
                {
                    var e = [];
                    t = [];
                    for (const o of s)
                    {
                        var i = this.Id2ShortMessagesDict.get(o);
                        r = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(o);
                        (i && r && 6 === r.FinallPopType && !i.IsReceived ? e : t).push(o)
                    }
                    t.sort((e, t) =>
                    {
                        var e = this.Id2ShortMessagesDict.get(e);
                        t = this.Id2ShortMessagesDict.get(t);
                        return !e.IsRead && t.IsRead ? -1 : e.IsRead && !t.IsRead ? 1 : (e = e.UnLockTime) === (t = t.UnLockTime) ? 0 : e < t ? 1 : -1
                    });
                    s.length = 0, s.push(...e, ...t)
                }
    }
    SortChatPartnerList()
    {
        this.Wu0 = [];
        this.UZ0 = [];
        this.DZ0 = [];
        for (const e of this.ChatPartnerIdList)(this.IsSomeOneHasUnReceivedMsg(e) ? this.Wu0 : this.xZ0(e) ? this.UZ0 : this.DZ0).push(e);
        this.SortReceivedPartnerList();
        this.ChatPartnerIdList = [...this.Wu0, ...this.UZ0, ...this.DZ0]
    }
    xZ0(e)
    {
        e = this.GetAllPhoneMsgShortMsgDataByChatPartnerId(e);
        if (e)
            for (const t of e)
                if (!t.IsRead) return !0;
        return !1
    }
    SortReceivedPartnerList()
    {
        this.UZ0 && 0 < this.UZ0.length && this.UZ0.sort((e, t) => this.BZ0(e, t));
        this.DZ0 && 0 < this.DZ0.length && this.DZ0.sort((e, t) => this.BZ0(e, t))
    }
    BZ0(e, t)
    {
        var e = this.ChatPartnerId2ShortMessagesIdsDict.get(e);
        t = this.ChatPartnerId2ShortMessagesIdsDict.get(t);
        i = this.Id2ShortMessagesDict.get(e[0]);
        r = this.Id2ShortMessagesDict.get(t[0]);
        i = Number(MathUtils_1.MathUtils.LongToBigInt(i.UnLockTime));
        r = Number(MathUtils_1.MathUtils.LongToBigInt(r.UnLockTime));
        return i === r ? e[0] < t[0] ? 1 : -1 : i < r ? 1 : -1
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
            for (const r of e)
            {
                var i = this.Id2ShortMessagesDict.get(r);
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
                                            var r = n;
                                            switch (r.MessageType.Type)
                                            {
                                                case "Emoji":
                                                    var s = r.MessageType.EmojiId;
                                                    s = ConfigManager_1.ConfigManager.ChatConfig.GetExpressionConfig(s).Name;
                                                    s = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(s) ?? "";
                                                    e = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Expression", s);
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
        e /= CommonDefine_1.MILLIONSECOND_PER_SECOND;
        e > this.Jy0 && (this.dq0(1; this.Jy0); this.Jy0 = e; this.cq0(1, e))
    }
    SetLatestShortMsgTime(e)
    {
        e > this.Zy0 && (this.Zy0 = e)
    }
    IsHasPhoneMsgUnReview()
    {
        return this.Zy0 > this.Jy0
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
        var r = this.GetPhoneMsgShortMsgDataByShortMsgId(e);
        r && (r.SelectedOptionsDict.set(t, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUpdateShortMsgOptionData, e))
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
        var t;
        i = e.ShortMsgId;
        r = new PhoneSystemDefine_1.ShortMessageDisplayData(i);
        e = (r.ReadIndex = this.CoverServerProgressToReadIndex(e.LatestProgress); r.OptionSelectedMap = new Map(e.SelectedOptionsDict); r.IsReceivedReward = e.IsReceived; r.ChatDataList.length = 0, ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(i));
        i = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(e.FlowParam[0], Number(e.FlowParam[1]), Number(e.FlowParam[2]));
        return i && ((t = i.find(e => "SetPlotMode" === e.Name)) && (t = t.Params; this.Lkf(t, r)), (t = i.find(e => "ShowTalk" === e.Name)) && (i = t.Params, r.InitTalkItemData(i), await this.adv(i); this.wkf(i, e, r)), (r.IsJumpToFirstOption && 0 === r.OptionSelectedMap.size || !r.IsLastOption()) && (r.ReadIndex = r.ChatDataList.length - 1); r.ReadIndex = MathCommon_1.MathCommon.Clamp(r.ReadIndex, -1, r.ChatDataList.length - 1)), r
    }
    async GetLastChatTextByShortMsgId(e; t = 0)
    {
        e = await this.CreateShortMessageDisplayDataByShortMsgId(e);
        return e ? this.GetLastChatTextByDisplayData(e, t) : ""
    }
    GetLastChatTextByDisplayData(t; e = 0)
    {
        var i = t.ChatDataList;
        if (0 === i.length) return "";
        let r = void 0;
        s = "";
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
            if (n && 2 !== n.ChatContentType && (r = n, "" !== (s = this._ag(r, t)))) break
        }
        if ("" === s)
            if (t.ReadIndex < 0)
            {
                for (const a of i)
                    if (a && 2 !== a.ChatContentType && (r = a, "" !== (s = this._ag(r, t)))) break
            }
        else s = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Input") ?? "";
        return s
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
                var r = e.ContentNum;
                r = ConfigManager_1.ConfigManager.ChatConfig.GetExpressionConfig(r).Name;
                r = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(r) ?? "";
                i = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Expression", r);
                break;
            case 3:
                i = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Attachment") ?? "";
                break;
            case 10:
                var r = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("MessagePreview_Voice") ?? "";
                s = Math.round(e.VoiceDuration / CommonDefine_1.MILLIONSECOND_PER_SECOND);
                s = Math.max(s, 1);
                i = "" + r + s + "″"
        }
        return i
    }
    Lkf(e, t)
    {
        e = e.PhoneMessageConfig;
        t.IsJumpToFirstOption = e?.IsJumpToFirstOption ?? !1
    }
    async adv(e)
    {
        this.sdv.clear();
        var t;
        i = [];
        for (const r of e.TalkItems) "PhoneMessage" === r.Type && "Voice" === r.MessageType.Type && (t = this.hdv(r), i.push(t));
        0 < i.length && await Promise.all(i)
    }
    async hdv(i)
    {
        const r = new CustomPromise_1.CustomPromise;
        var e = i.PlayVoice ? PlotAudioById_1.configPlotAudioById.GetConfig(i.TidTalk) : void 0;
        return e ? (e = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(e), AudioSystem_1.AudioSystem.PostEvent(PhoneMsgAudioComponent_1.PLOT_SILENCE_AUDIO_EVENT, void 0,
        {
            ExternalSourceName: PhoneMsgAudioComponent_1.PLOT_SILENCE_EXTERNAL_SOURCE_NAME,
            ExternalSourceMediaName: e,
            CallbackMask: 8,
            CallbackHandler: (e, t) =>
            {
                3 === e && (0 === (e = Number(t.Duration.toFixed(1))) && Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[短信语音配置ERROR] 获取到的资源时长为0，请检查", ["语音Id", i.Id]); this.sdv.set(i.Id, e));
                r.SetResult(void 0)
            }
        })) : r.SetResult(void 0), r.Promise
    }
    wkf(e, t, i; r = 0)
    {
        var s = e.TalkItems;
        let o = r;
        for (; 0 <= o && o < s.length;) o = this.DAf(e, t, i, o);
        i.IsLastOption() || this.UAf(t, i)
    }
    DAf(e, t, i; r = 0)
    {
        var e = e.TalkItems;
        s = e[r];
        let o = void 0;
        n = -1;
        a = !1;
        if (this.BAf(s) ? o = this.CreateSystemTipChatData(s) : this.Gqf(s) ? i.OptionSelectedMap.has(r) ? n = this.xAf(e, r, i) : (o = this.CreateSelfPhoneMsgChatData(s, !0); a = !0) : o = s.WhoId === PlotDefine_1.PLOT_SELF_SPEAKER_ID || s.WhoId === PlotDefine_1.PLOT_MESSAGE_SELF_SPEAKER_ID ? this.CreateSelfPhoneMsgChatData(s) : this.CreateOtherPhoneMsgChatData(s), o && (i.ChatDataList.push(o); 10 === o.ContentType) && (o.VoiceEventHash = 1e3 * t.Id + r; 1 === o.ChatContentType) && this.cq0(2, o.VoiceEventHash), 0 <= n) return n;
        if (a) return -1;
        var h = s.Actions?.[0];
        if (h) switch (h.Name)
        {
            case "FinishTalk":
                return -1;
            case "JumpTalk":
                return this.lWf(h, i)
        }
        t = s.Options;
        if (t && 0 < t.length)
        {
            if (i.OptionSelectedMap.has(r)) return this.xAf(e, r, i);
            t = this.CreateSelfPhoneMsgChatData(s, !0);
            if (t) return i.ChatDataList.push(t), -1
        }
        return r + 1
    }
    xAf(e, t, i)
    {
        var r = t;
        e = e[t].Options;
        if (!e) return r;
        t = i.OptionSelectedMap.get(t);
        if (void 0 === t || t < 0 || t >= e.length) Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[短信剧本配置ERROR] 选项选择索引错误", ["短信ID", i.ShortMsgId]);
        else
        {
            e = e[t];
            if (!e.Actions || 0 === e.Actions.length) return r + 1;
            t = e.Actions.find(e => "JumpTalk" === e.Name);
            if (t) return this.lWf(t, i);
            r = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(i.ShortMsgId);
            Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[短信剧本配置ERROR] 选项配置中找不到JumpTalk类型，注意！JumpTalk必须指向玩家选项所对应的完整发言，而非下一句NPC发言，否则将不显示玩家发言", ["短信ID", i.ShortMsgId], ["剧本ID", r.FlowParam[0]])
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
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[短信剧本配置ERROR] JumpTalk指向的选项Index不存在", ["短信ID", t.ShortMsgId]), -1) : e
    }
    ProcessAfterAnswer(e, t)
    {
        var i, r;
        t < 0 || (i = e.ShowTalkConfig) && (e.ChatDataList.splice(e.ChatDataList.length - 1, 1), (t = this.xAf(i.TalkItems, t, e)) < 0 || (r = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(e.ShortMsgId); this.wkf(i, r, e, t)))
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
        if (!e) return ["", ""];
        if (this.KE0.has(e))
        {
            var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetNewSpeakerConfig(e);
            if (t)
            {
                const i = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(t.Name) ?? "";
                r = t.Icon ?? "";
                return [i, r]
            }
        }
        t = SpeakerById_1.configSpeakerById.GetConfig(e);
        if (!t) return ["", ""];
        const i = PublicUtil_1.PublicUtil.GetConfigTextByTable(0, t.Id) ?? "";
        r = t.HeadIconAsset;
        return [i, r]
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
                if ("PhoneMessageEmoji" !== i.TypeParams.Type) return void(Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[短信剧本配置ERROR] 选项配置中找不到选项类型"));
                e = 9
            }
            else e = 8;
            t.ContentType = e
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[短信剧本配置ERROR] 选项配置中找不到选项")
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
        r = (i.TalkItem = e, ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId());
        r = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinIdByRoleId(r);
        r = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(r);
        return i.SpeakerHeadIconPath = r.RoleHeadIconCircle;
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
        var i, r;
        "Voice" === t.MessageType.Type && (i = t.MessageType; e.ContentType = 10; e.TalkItem = t; r = this.sdv.get(t.Id) ?? 0; e.VoiceDuration = r; e.ContentStr = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(t.TidTalk) ?? ""; e.PushCondition = i.PushCondition; e.IsAutoPlay = i.AutoPlay ?? !1)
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
                    var r = BirthDayByMsgId_1.configBirthDayByMsgId.GetConfig(e.Id);
                    i.BirthdayCardItemId = r?.BirthDayCardItemId ?? 0;
                    break;
                case 6:
                    i.ContentType = 6;
                    i.DropId = e.DropId;
                    i.IsFinish = t.IsReceivedReward
            }
            var s = e.WhichChat;
            s = this.GetChatPartnerConfigNew(s);
            return i.IsGroupChat = s?.IsGroupChat ?? !1;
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
        return i ? (t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(), i.MaleVariant && 1 === t ? i.MaleVariant : i.ExpressionTexturePath) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "[短信表情包配置ERROR] 表情包配置中不存在对应Id" + e), "")
    }
    UpdateNewPartnerAndSpeakerSet(e)
    {
        for (const i of e)
        {
            var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetSpeakerChangeConfig(i);
            t && (this.WE0.set(t.PartnerBefore, t.ImageId); this.KE0.add(t.SpeakerBefore))
        }
    }
    GetChatPartnerConfigNew(e)
    {
        return ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerConfig(e)
    }
    GetPartnerImageId(e)
    {
        return this.WE0.get(e) ?? 0
    }
    AddVoiceRedDot(e)
    {
        this.cq0(2, e)
    }
    TryGetVoiceRedDot(e)
    {
        return (this.lq0?.get(2))?.has(e) ?? !1
    }
    get SelectedFilterIdSet()
    {
        const t = new Set;
        for (const e of this.J80.values()) e.forEach(e => t.add(e));
        return t
    }
    InitFilterSets()
    {
        this.z80.clear();
        this.J80.clear();
        var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatFilterTypeConfigList();
        t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatPartnerFilterConfigList();
        if (e && t)
        {
            for (const s of e) this.z80.set(s.Id, new Set);
            this.J80.set(s.Id, new Set);
            for (const o of t)
                for (var [i, r] of this.z80)
                    if (o.Type === i)
                    {
                        r.add(o.Id);
                        break
                    }
        }
    }
    SetSelectedFilterIdSet(e)
    {
        for (const r of this.J80.values()) r.clear();
        for (const s of e)
            for (var [t, i] of this.z80)
                if (i.has(s))
                {
                    this.J80.get(t).add(s);
                    break
                } EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgFilterChanged)
    }
    ClearSelectedFilterIdSet()
    {
        for (const e of this.J80.values()) e.clear();
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgFilterChanged)
    }
    IsThisChatPartnerCanShow(e)
    {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerConfig(e);
        if (!t) return !1;
        e = ModelManager_1.ModelManager.PhoneMsgModel.GetAllPhoneMsgShortMsgDataByChatPartnerId(e);
        if (!e) return !1;
        let i = !1;
        for (const s of e)
            if (this.IsThisMessageCanShow(s.ShortMsgId))
            {
                i = !0;
                break
            } if (!i) return !1;
        e = t.IsGroupChat ? PhoneSystemDefine_1.GROUP_CHAT_FILTER_ID : t.TypeFilter;
        e = this.Z80(e);
        let r = !1;
        for (const o of t.RegionFilterList)
            if (this.Z80(o))
            {
                r = !0;
                break
            } return e && r
    }
    IsThisMessageCanShow(e)
    {
        var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(e);
        return !!e && (e = this.e70(e.FinallPopType); this.Z80(e))
    }
    Z80(e)
    {
        let t = void 0;
        0 !== this.z80.size && 0 !== this.J80.size || this.InitFilterSets();
        for (var [i, r] of this.z80)
            if (r.has(e))
            {
                t = i;
                break
            } var s;
        return void 0 !== t && (!(s = this.J80.get(t)) || 0 === s.size || s.has(e))
    }
    e70(e)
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
