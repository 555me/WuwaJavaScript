"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhoneMsgModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
BirthDayByMsgId_1 = require("../../../Core/Define/ConfigQuery/BirthDayByMsgId");
PhoneInputTimeAll_1 = require("../../../Core/Define/ConfigQuery/PhoneInputTimeAll");
PhoneTipShowListAll_1 = require("../../../Core/Define/ConfigQuery/PhoneTipShowListAll");
PhoneTipShowListByDungeonSubType_1 = require("../../../Core/Define/ConfigQuery/PhoneTipShowListByDungeonSubType");
SpeakerById_1 = require("../../../Core/Define/ConfigQuery/SpeakerById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
MathCommon_1 = require("../../../Core/Utils/Math/MathCommon");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
PublicUtil_1 = require("../../Common/PublicUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
BattleUiControl_1 = require("../BattleUi/BattleUiControl");
PlotDefine_1 = require("../Plot/PlotDefine");
PhoneSystemDefine_1 = require("./PhoneSystemDefine");
class PhoneMsgModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.NormalDungeonSet = new Set;
        this.MsgInputTimeList = [];
        this.IsChatShowInitDone = !1;
        this.CurrentUsingChatDialogId = 0;
        this.CurrentUsingChatBgId = 0;
        this.PAf = new Set;
        this.AAf = new Set;
        this.lh0 = void 0;
        this._h0 = void 0;
        this.CurrentToBeNotifiedMsgArray = new Array;
        this.CurrentToBeNotifiedMsgInSmallHeadQueue = [];
        this.CurrentShowingMsgIdInSmallHead = 0;
        this.ChatPartnerIdList = new Array;
        this.ChatPartnerId2ShortMessagesIdsDict = new Map;
        this.Id2ShortMessagesDict = new Map
    }
    get IsUsingDefaultChatBg()
    {

        return this.IsDefaultChatBg(this.CurrentUsingChatBgId)
    }
    uh0()
    {

        this.lh0 = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_PhoneMsgChatShowRedDot);
        this._h0 = new Map;
        for (const i of this.lh0.GetContainer())
        {

            var e = i % 10;
            t = Math.floor(i / 10);
            this._h0.has(e) ? this._h0.get(e).add(t) : this._h0.set(e, new Set([t]))
        }
    }
    ch0(e, t)
    {

        return 10 * t + e
    }
    dh0(e, t)
    {

        void 0 === this._h0 && (this._h0 = new Map);
        this._h0.has(e) ? this._h0.get(e).add(t) : this._h0.set(e, new Set([t]));
        e = this.ch0(e, t);
        this.lh0 && this.lh0.Add(e)
    }
    mh0(e, t)
    {

        void 0 !== this._h0 && (this._h0.has(e) && this._h0.get(e).delete(t); e = this.ch0(e, t); this.lh0) && this.lh0.Remove(e)
    }
    OnInit()
    {

        for (const t of PhoneTipShowListAll_1.configPhoneTipShowListAll.GetConfigList()) this.NormalDungeonSet.add(t.DungeonSubType);
        for (const i of PhoneInputTimeAll_1.configPhoneInputTimeAll.GetConfigList())
        {

            var e = new PhoneSystemDefine_1.PhoneMsgInputTimeData(i);
            this.MsgInputTimeList.push(e)
        }
        return !0
    }
    InitChatShow(e, t, i, r)
    {

        this.CurrentUsingChatDialogId = e;
        this.CurrentUsingChatBgId = t;
        this.SetUnLockChatDialogIds(i);
        this.SetUnLockChatBgIds(r);
        this.IsChatShowInitDone = !0;
        this.uh0()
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
            for (const t of e.Naf) this.dh0(0, t)
        }
        if (e.Haf)
        {

            this.SetUnLockChatBgIds(e.Haf);
            for (const i of e.Haf) this.dh0(0, i)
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

        return !!this._h0 && (this._h0.get(0)?.has(e) ?? !1)
    }
    RemoveChatShowRedDotById(e)
    {

        this.mh0(0, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhoneMsgDialogAndBgRedDotUpdate)
    }
    IsChatShowHasRedDot()
    {

        return this.to0(0)
    }
    to0(e)
    {

        return !!this._h0 && void 0 !== (e = this._h0.get(e)) && 0 < e.size
    }
    IsDefaultChatBg(e)
    {

        return e === PhoneSystemDefine_1.DEFAULT_CHAT_BG_ID
    }
    OnPhoneMsgUpdateNotify(e)
    {

        var t = e.x9n;
        this.AddMessages(e.gIc, t);
        for (const n of e.pIc)
        {

            this.Id2ShortMessagesDict.has(n) && this.Id2ShortMessagesDict.delete(n);
            var i, r;
            s = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(n);
            s && this.ChatPartnerId2ShortMessagesIdsDict.has(s.WhichChat) && (-1 !== (r = (i = this.ChatPartnerId2ShortMessagesIdsDict.get(s.WhichChat)).indexOf(n)) && i.splice(r, 1); 0 === i.length) && (this.ChatPartnerId2ShortMessagesIdsDict.delete(s.WhichChat), -1 !== (r = this.ChatPartnerIdList.indexOf(s.WhichChat))) && this.ChatPartnerIdList.splice(r, 1)
        }
        0 < e.pIc.length && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneHaveMsgToRemove)
    }
    AddMessages(e; t = void 0; i = !0)
    {

        let r = i;
        for (const g of e)
        {

            var s = g.v9n;
            n = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(s);
            if (n)
            {

                var o = new PhoneSystemDefine_1.PhoneMsgShortMsgData(s);
                a = (this.Id2ShortMessagesDict.set(s, o); o.IsRead = g.qSs; o.IsReceived = g.Gaf; o.LatestProgress = g.Oaf; o.UnLockTime = g.yzs, g.to1);
                for (const l of Object.keys(a))
                {

                    var h = a[l];
                    o.SelectedOptionsDict.set(Number(l), h)
                }
                var _;
                f = n.WhichChat;
                switch (this.ChatPartnerIdList.includes(f) || this.ChatPartnerIdList.push(f); this.ChatPartnerId2ShortMessagesIdsDict.has(f) ? (_ = this.ChatPartnerId2ShortMessagesIdsDict.get(f)).includes(s) || _.push(s) : this.ChatPartnerId2ShortMessagesIdsDict.set(f, [s]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgAdd, s), t)
                {

                    case Protocol_1.Aki.Protocol.Qaf.Proto_None:
                        Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "短信通知原因为Proto_None, 请联系后端");
                        r = !1;
                        break;
                    case Protocol_1.Aki.Protocol.Qaf.Proto_QuestFix:
                    case Protocol_1.Aki.Protocol.Qaf.Proto_ActionRevert:
                        r = !1
                }
                r && n.TipType && ((1 === n.TipType ? this.CurrentToBeNotifiedMsgInSmallHeadQueue : this.CurrentToBeNotifiedMsgArray).push(s), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnNewPhoneMsgNeedShowTips))
            }
        }
        for (const u of this.ChatPartnerId2ShortMessagesIdsDict.values()) u.sort((e, t) =>
        {

            e = this.Id2ShortMessagesDict.get(e);
            t = this.Id2ShortMessagesDict.get(t);
            e = e.UnLockTime;
            t = t.UnLockTime;
            return e === t ? 0 : e < t ? 1 : -1
        });
        this.ChatPartnerIdList.sort((e, t) =>
        {

            var e = this.ChatPartnerId2ShortMessagesIdsDict.get(e);
            t = this.ChatPartnerId2ShortMessagesIdsDict.get(t);
            e = e[0];
            t = t[0];
            i = this.GetPhoneMsgShortMsgDataByShortMsgId(e).UnLockTime.low;
            r = this.GetPhoneMsgShortMsgDataByShortMsgId(t).UnLockTime.low;
            return i === r ? e < t ? 1 : -1 : i < r ? 1 : -1
        })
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
                    for (const n of e)
                        if ("ShowTalk" === n.Name)
                            for (const o of n.Params.TalkItems)
                                if (!this.BAf(o))
                                {

                                    var t = o.WhoId ? SpeakerById_1.configSpeakerById.GetConfig(o.WhoId) : void 0;
                                    if (!t) return;
                                    var t = PublicUtil_1.PublicUtil.GetConfigTextByTable(0, t.Id) ?? "";
                                    i = SpeakerById_1.configSpeakerById.GetConfig(o.WhoId).HeadIconAsset;
                                    let e = "";
                                    switch (o.Type)
                                    {

                                        case "Talk":
                                            e = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(o.TidTalk) ?? "";
                                            break;
                                        case "PhoneMessage":
                                            var r = o;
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
    CreateShortMessageDisplayDataByShortMsgId(e)
    {

        e = this.GetPhoneMsgShortMsgDataByShortMsgId(e);
        if (e) return this.CreateShortMessageDisplayData(e)
    }
    CreateShortMessageDisplayData(e)
    {

        var t;
        i = e.ShortMsgId;
        r = new PhoneSystemDefine_1.ShortMessageDisplayData(i);
        e = (r.ReadIndex = this.CoverServerProgressToReadIndex(e.LatestProgress); r.OptionSelectedMap = new Map(e.SelectedOptionsDict); r.IsReceivedReward = e.IsReceived; r.ChatDataList.length = 0, ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(i));
        i = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(e.FlowParam[0], Number(e.FlowParam[1]), Number(e.FlowParam[2]));
        return i && ((t = i.find(e => "SetPlotMode" === e.Name)) && (t = t.Params; this.Lkf(t, r)), (t = i.find(e => "ShowTalk" === e.Name)) && (i = t.Params, r.InitTalkItemData(i); this.wkf(i, e, r)), r.IsJumpToFirstOption && 0 === r.OptionSelectedMap.size && (r.ReadIndex = r.ChatDataList.length - 1); r.ReadIndex = MathCommon_1.MathCommon.Clamp(r.ReadIndex, -1, r.ChatDataList.length - 1)), r
    }
    GetLastChatTextByShortMsgId(e)
    {

        e = this.CreateShortMessageDisplayDataByShortMsgId(e);
        return e ? this.GetLastChatTextByDisplayData(e) : ""
    }
    GetLastChatTextByDisplayData(t)
    {

        var i = t.ChatDataList;
        if (0 === i.length) return "";
        let r = void 0;
        s = "";
        for (let e = t.ReadIndex; 0 <= e; e--)
        {

            var n = i[e];
            if (n && 2 !== n.ChatContentType && (r = n, "" !== (s = this._ag(r, t)))) break
        }
        if ("" === s)
            if (t.ReadIndex < 0)
            {

                for (const e of i)
                    if (e && 2 !== e.ChatContentType && (r = e, "" !== (s = this._ag(r, t)))) break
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
                i = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("ChatBubble_Content_Attachment") ?? ""
        }
        return i
    }
    Lkf(e, t)
    {

        e = e.PhoneMessageConfig;
        t.IsJumpToFirstOption = e?.IsJumpToFirstOption ?? !1
    }
    wkf(e, t, i; r = 0)
    {

        var s = e.TalkItems;
        let n = r;
        for (; 0 <= n && n < s.length;) n = this.DAf(e, t, i, n);
        i.IsLastOption() || this.UAf(t, i)
    }
    DAf(e, t, i; r = 0)
    {

        var e = e.TalkItems;
        s = e[r];
        let n = void 0;
        o = -1;
        a = !1;
        if (this.BAf(s) ? n = this.CreateSystemTipChatData(s) : this.Gqf(s) ? i.OptionSelectedMap.has(r) ? o = this.xAf(e, r, i) : (n = this.CreateSelfPhoneMsgChatData(s, !0); a = !0) : n = s.WhoId === PlotDefine_1.PLOT_SELF_SPEAKER_ID || s.WhoId === PlotDefine_1.PLOT_MESSAGE_SELF_SPEAKER_ID ? this.CreateSelfPhoneMsgChatData(s) : this.CreateOtherPhoneMsgChatData(s), n && i.ChatDataList.push(n), 0 <= o) return o;
        if (a) return -1;
        var h = s.Actions?.[0];
        if (h) switch (h.Name)
        {

            case "FinishTalk":
                return -1;
            case "JumpTalk":
                return this.lWf(h, i)
        }
        var _ = s.Options;
        if (_ && 0 < _.length)
        {

            if (i.OptionSelectedMap.has(r)) return this.xAf(e, r, i);
            _ = this.CreateSelfPhoneMsgChatData(s, !0);
            if (_) return i.ChatDataList.push(_), -1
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

        return (e = e && (e ? SpeakerById_1.configSpeakerById.GetConfig(e) : void 0)) ? [PublicUtil_1.PublicUtil.GetConfigTextByTable(0, e.Id) ?? "", e.HeadIconAsset] : ["", ""]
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
                this.SetAttachmentChatData(e, i)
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
            var s = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerConfig(e.WhichChat);
            return i.IsGroupChat = s?.IsGroupChat ?? !1;
            i.ShortMessageId = e.Id;
            i.ChatParnetId = e.WhichChat;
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
}
exports.PhoneMsgModel = PhoneMsgModel;
//# sourceMappingURL=PhoneMsgModel.js.map
