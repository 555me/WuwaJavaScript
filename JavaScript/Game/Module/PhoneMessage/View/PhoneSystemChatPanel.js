"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneSystemChatPanel = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
TickSystem_1 = require("../../../../Core/Tick/TickSystem");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
LguiUtil_1 = require("../../Util/LguiUtil");
MultiTemplateComponent_1 = require("../../Util/ScrollView/MultiTemplateComponent");
PhoneMsgAudioComponent_1 = require("../PhoneMsgAudioComponent");
PhoneSystemChatItem_1 = require("./PhoneSystemChatItem");
PhoneMsgOtherChatItem_1 = require("./PhoneSystemChatItems/PhoneMsgOtherChatItem");
PhoneMsgSelfChatItem_1 = require("./PhoneSystemChatItems/PhoneMsgSelfChatItem");
class PhoneSystemChatPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.HAf = void 0;
        this.jAf = [];
        this.Rqe = void 0;
        this.aBv = !1;
        this.uUf = !1;
        this.cUf = !1;
        this.hBv = -1;
        this.pWf = !1;
        this.lBv = !1;
        this.sye = !1;
        this.tc0 = !1;
        this.ic0 = -1;
        this.dLc = void 0;
        this.nyf = void 0;
        this.HLM = void 0;
        this.jLM = "";
        this.gZM = void 0;
        this.QtE = !1;
        this.OnAfterOneMsgShow = void 0;
        this.OnMsgReadFinished = void 0;
        this.J_ = t =>
        {
            this.uUf && (this.mUf(this.hBv; this.cUf); this.uUf = !1)
        };
        this.fUf = () =>
        {
            this.lBv && (this.GetScrollViewWithScrollbar(4).ScrollToEnd(); this.lBv = !1; this.aBv = !1; this.uUf = !1);
            this.aBv && (this.uUf = !0; this.aBv = !1);
            this.pWf && this.vWf() && (this.GetVerticalLayout(5)?.SetHeightFitToChildren(!0); this.pWf = !1)
        };
        this.nFf = () =>
        {
            var t = ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatBgId;
            t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatBgConfig(t).ChatBgPathBig;
            this.SetTextureByPath(t; this.GetTexture(6))
        };
        this.$LM = () =>
        {
            this.gLM(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId)
        };
        this.zrf = () =>
        {
            this.xkf()
        };
        this.Zlg = async t =>
        {
            var i = this.HAf;
            return i.ReadIndex >= i.ChatDataList.length - 1 ? i.ReadIndex = i.ChatDataList.length - 1 : i.ReadIndex = t, Promise.resolve()
        };
        this.LVf = async t =>
        {
            var i = this.HAf;
            return t > i.ChatDataList.length - 1 || (i = this.syf(i.ChatDataList[t])) && (this.jAf.push(i); this.nyf.AddItem(i)), Promise.resolve()
        };
        this.wVf = async i =>
        {
            this.tc0 = !0;
            this.ic0 = i;
            var s = this.nyf.GetTemplateIndexByDisplayIndex(i);
            if (0 === s)
            {
                s = this.nyf.GetProxyByDisplayIndex(i);
                let t = s.GetScrollWaitTime();
                t <= 0 && (t = 1e3), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhoneSystem", 44, `[PhoneSystem] 发言内容：${s.GetChatContent()}

            [PhoneSystem] 字符数：${s.GetChatContentNum()}

            [PhoneSystem] 等待时间获取方式（1配置，2根据文本长度自动生成，3保底时长）：${s.GetScrollWaitTimeType()}

            [PhoneSystem] 实际等待时间》》》${t}（毫秒）

            =========================
`), await Promise.all([s.PlayInputtingAnimationAsyncNew(t);
this.zAf()]);
                this.tc0 = !1;
                this.ic0 = -1
            }
        };
        this.PVf = async t =>
        {
            var i = this.nyf.GetTemplateIndexByDisplayIndex(t);
            if (0 === i || 1 === i)
            {
                var s = this.nyf.GetProxyByDisplayIndex(t);
                switch (this.OnAfterOneMsgShow && (t = ModelManager_1.ModelManager.PhoneMsgModel.GetLastChatTextByDisplayData(this.HAf); this.OnAfterOneMsgShow(t)), i)
                {
                    case 0:
                        var h = s;
                        h.RefreshDisplayItem(), await Promise.all([this.zAf(), h.PlayChatContentAnimationAsync()]);
                        break;
                    case 1:
                        await Promise.all([this.zAf(), s.PlayChatContentAnimationAsync()])
                }
            }
        };
        this.AVf = async t =>
        {
            2 === this.nyf.GetTemplateIndexByDisplayIndex(t) && (t = this.nyf.GetProxyByDisplayIndex(t), await Promise.all([t.PlayTipsAnimationAsync();
this.zAf()]))
        };
        this.DVf = async t =>
        {
            5 === this.nyf.GetTemplateIndexByDisplayIndex(t) && (t = this.nyf.GetProxyByDisplayIndex(t), await Promise.all([t.PlayRewardAnimationAsync();
this.zAf()]))
        };
        this.UVf = async t =>
        {
            4 === this.nyf.GetTemplateIndexByDisplayIndex(t) && (t = this.nyf.GetProxyByDisplayIndex(t), await Promise.all([t.PlayBirthdayAnimationAsync();
this.zAf()]))
        };
        this.xVf = async t =>
        {
            3 === this.nyf.GetTemplateIndexByDisplayIndex(t) && (t = this.nyf.GetProxyByDisplayIndex(t), await Promise.all([t.PlayTaskAnimationAsync();
this.zAf()]))
        };
        this.rDf = async () =>
        {
            var t = new PhoneSystemChatItem_1.EndLineChatGridData(!0);
            this.jAf.push(t);
            this.nyf.AddItem(t), await this.zAf()
        };
        this.$Vf = t =>
        {
            1 === t && this.WVf()
        };
        this.oDf = async () => (this.GetScrollViewWithScrollbar(4)?.SetCanScroll(!1); this.GetScrollViewWithScrollbar(4)?.SetRayCastTargetForScrollView(!1); this.sye = !0; this.GetItem(16)?.SetUIActive(!0), Promise.resolve());
        this.QVf = t =>
        {
            this.GetScrollViewWithScrollbar(4)?.SetCanScroll(!0);
            this.GetScrollViewWithScrollbar(4)?.SetRayCastTargetForScrollView(!0);
            this.sye = !1
        };
        this.nDf = async () => (this.GetScrollViewWithScrollbar(4)?.SetCanScroll(!0); this.GetScrollViewWithScrollbar(4)?.SetRayCastTargetForScrollView(!0); this.sye = !1; this.GAp(), Promise.resolve());
        this.KVf = t =>
        {
            1 === t && (this.GetScrollViewWithScrollbar(4)?.SetCanScroll(!0); this.GetScrollViewWithScrollbar(4)?.SetRayCastTargetForScrollView(!0); this.sye = !1)
        };
        this.aDf = async t =>
        {
            await this.hDf(t)
        };
        this.sDf = async () => (this.OnMsgReadFinished?.(this.HAf.ShortMsgId), Promise.resolve());
        this.qkf = async (t, i) =>
        {
            this.HAf && void 0 !== (t = this.HAf.ChatDataList[t]) && void 0 !== (t = t.TalkItem?.Id) && void 0 !== (t = this.HAf.IdToIndexMap.get(t)) && (await ControllerHolder_1.ControllerHolder.PhoneMsgController.ShortMessageReplyAsync(this.HAf.ShortMsgId, t, i); this.HAf.OptionSelectedMap.set(t, i), ModelManager_1.ModelManager.PhoneMsgModel.ProcessAfterAnswer(this.HAf, t))
        };
        this.yWf = async t =>
        {
            t = this.nyf.GetProxyByDisplayIndex(t);
            t && (this.SWf() || (this.pWf = !0; this.GetVerticalLayout(5)?.SetHeightFitToChildren(!1)), await t?.PlayOptionHideAnimationAsync())
        };
        this.MWf = (t, i) =>
        {
            1 === t && (this.nyf.GetProxyByDisplayIndex(i)?.StopOptionHideAnimation(); this.pWf = !1; this.GetVerticalLayout(5)?.SetHeightFitToChildren(!0))
        };
        this.EWf = async t =>
        {
            var i;
            s = this.nyf.GetProxyByDisplayIndex(t);
            s && void 0 !== (i = this.HAf.ChatDataList[t]) && (s = s; this.jAf[t].Data = i, s.Refresh(i); this.OnAfterOneMsgShow && (t = ModelManager_1.ModelManager.PhoneMsgModel.GetLastChatTextByDisplayData(this.HAf); this.OnAfterOneMsgShow(t)), await s.PlayChatContentAnimationAsync(!0))
        };
        this.IWf = (t, i) =>
        {
            1 === t && (t = this.nyf.GetProxyByDisplayIndex(i)) && t?.StopChatContentAnimation(!0)
        };
        this.XVf = async t => (this.TWf(t); this.bWf(t); this.QAf(); this.KAf(), Promise.resolve());
        this.YVf = (t, i) =>
        {
            1 === t && this.CancelAllAsyncTask()
        };
        this.Okf = async () =>
        {
            var t, i;
            await ControllerHolder_1.ControllerHolder.PhoneMsgController.ShortMessageReceiveAsync(this.HAf.ShortMsgId) && (i = this.HAf?.ChatDataList) && (t = i[i.length - 1]) && 2 === t.ChatContentType && 6 === t.ContentType && (t.IsFinish = !0; i = this.nyf.GetProxyByDisplayIndex(i.length - 1)) && i.Refresh(t)
        };
        this.rc0 = void 0;
        this.oc0 = void 0;
        this.RWf = (t, i) =>
        {
            this.sye || void 0 !== this.HAf.ChatDataList[t] && (this.$Af(); this.kkf(t, i); this.zVf(t))
        };
        this.ZMv = t =>
        {
            var i = this.HAf.ChatDataList[t];
            i && 10 === i.ContentType && this.eEv(t)
        };
        this.nc0 = () =>
        {
            var t;
            this.sye && this.tc0 && (this.tc0 = !1; t = this.ic0; this.ic0 = -1, t < 0 || 0 === this.nyf.GetTemplateIndexByDisplayIndex(t) && (t = this.nyf.GetProxyByDisplayIndex(t)) && t.SkipInputtingAnimationTask())
        };
        this.tEv = void 0;
        this.iEv = -1;
        this.f_o = 1;
        this._Bv = !1;
        this.rEv = () =>
        {
            this.M_o(0)
        };
        this.oEv = () =>
        {
            this.nEv() || this.VGy()
        };
        this.sEv = () =>
        {
            this.VGy()
        };
        this.N7v = void 0;
        this.LogReport = (t, i) =>
        {
            var s = ConfigManager_1.ConfigManager.PhoneMsgConfig;
            h = ModelManager_1.ModelManager.PhoneMsgModel;
            s = s.GetPhoneMsgConfig(t);
            e = s.WhichChat;
            e = h.GetChatPartnerConfigNew(e);
            h = h.GetPhoneMsgShortMsgDataByShortMsgId(t);
            a = new LogReportDefine_1.OnSelectShortMessageLogEvent;
            a.i_id = t;
            a.i_type = e?.IsGroupChat ? 1 : 2;
            a.i_reason = i;
            a.l_received_time = h.UnLockTime.low ?? 0;
            a.i_role_id = s.WhichChat, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(a)
        };
        this.du1 = t =>
        {
            t && void 0 === t.dragComponent && 0 === this.f_o && this.sye && (this._Bv = !0; this.nEv() || this.VGy())
        }
    }
    get GetIsPlaying()
    {
        return this.sye
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIScrollViewWithScrollbarComponent], [5, UE.UIVerticalLayout], [6, UE.UITexture], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIButtonComponent], [15, UE.UITexture], [16, UE.UIItem], [17, UE.UITexture], [18, UE.UISprite], [19, UE.UISprite], [20, UE.UISprite], [21, UE.UIItem]];
        this.BtnBindInfo = [[14;
this.nc0]]
    }
    OnStart()
    {
        var t = new Map([[0;
this.GetItem(7)], [1;
this.GetItem(8)], [2;
this.GetItem(9)], [3;
this.GetItem(10)], [4;
this.GetItem(11)], [5;
this.GetItem(12)], [6;
this.GetItem(13)]]);
        t = (this.nyf = new MultiTemplateComponent_1.MultiTemplateComponent(this.GetVerticalLayout(5).RootUIComp, t); this.GetButton(14).RootUIComp.SetUIActive(!0); this.tEv = new PhoneMsgAudioComponent_1.PhoneMsgAudioComponent; this.tEv.Init(
        {
            OnAudioStartDelegate: this.rEv,
            OnAudioEndDelegate: this.oEv,
            OnAudioLoadTimeoutDelegate: this.sEv
        }), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.nFf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.$LM); this.GetText(0));
        t.bGameRichText = !0;
        t.richText = !0;
        this.dLc = this.GetScrollViewWithScrollbar(4);
        this.dLc.OnScrollViewDownUpCallback.Bind(this.du1)
    }
    OnBeforeShow()
    {
        this.Rqe = TickSystem_1.TickSystem.Add(this.J_, "PhoneSystemChatPanel", 0, !0, void 0, !0);
        this.GetScrollViewWithScrollbar(4).OnLateUpdate.Bind(this.fUf);
        this.nFf();
        this.$LM()
    }
    OnBeforeHide()
    {
        this.Gkf();
        this.gUf();
        this.GetScrollViewWithScrollbar(4).OnLateUpdate.Unbind();
        this.zX0()
    }
    SetIsBigView(t)
    {
        this.QtE = t
    }
    OnBeforeDestroy()
    {
        this.Reset();
        this.dLc?.OnScrollViewDownUpCallback.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.nFf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.$LM);
        this.gUf();
        this.gZM?.Clear();
        this.gZM = void 0
    }
    SWf()
    {
        var t;
        i = this.GetScrollViewWithScrollbar(4);
        return !!(i && i.IsValid() && (t = this.GetVerticalLayout(5)?.RootUIComp) && t.IsValid()) && (i = i.RootUIComp.GetHeight(); t.GetHeight() < i)
    }
    vWf()
    {
        var t;
        i = this.GetVerticalLayout(5)?.RootUIComp;
        return !!(i && i.IsValid() && (t = this.nyf?.GetItemByDisplayIndex(this.jAf.length - 1)) && t.IsValid()) && (i = i.GetHeight(); t.GetRelativeTransform().GetLocation().Y + t.GetLocalSpaceBottom() < -i)
    }
    oaE()
    {
        var t;
        return !!this.HAf && !(!(t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(this.HAf.ShortMsgId)) || !(t = ModelManager_1.ModelManager.PhoneMsgModel.GetChatPartnerConfigNew(t.WhichChat)) || t.IsGroupChat || !t.Desc || "" === t.Desc)
    }
    gLM(t)
    {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(t);
        i = this.QtE ? t.BgTitle2 : t.BgTitleSmall2;
        s = this.QtE ? t.PrefabTitle2 : t.PrefabTitleSmall2;
        h = this.GetTexture(17);
        e = this.GetItem(21);
        i = (i && h ? (this.SetTextureByPath(i, h); this.HLM?.SetActive(!1)) : s && e && (this.jLM !== s && (this.HLM?.Destroy(); this.HLM = new UiPanelBase_1.UiPanelBase; this.fZM(s, e); this.jLM = s); this.HLM?.SetActive(!0), h) && this.SetTextureByPath(ModelManager_1.ModelManager.PhoneMsgModel.GetEmptyTexturePath(), h); this.GetText(0));
        e = (i && t.TxtTitle2 && i.SetColor(UE.Color.FromHex(t.TxtTitle2)); this.GetSprite(18));
        s = (e && t.BgName ? (this.SetSpriteByPath(t.BgName, e, !1); e.SetUIActive(!0)) : e?.SetUIActive(!1); this.GetSprite(19));
        h = (s && t.BgDescri ? (this.SetSpriteByPath(t.BgDescri, s, !1); s.SetUIActive(this.oaE())) : s?.SetUIActive(!1); this.GetText(1));
        i = (h && t.TxtDescri && h.SetColor(UE.Color.FromHex(t.TxtDescri)); this.GetText(3));
        e = (i && t.TxtGroup && i.SetColor(UE.Color.FromHex(t.TxtGroup)); this.GetSprite(20));
        e && t.BgGroupChat && this.SetSpriteByPath(t.BgGroupChat, e, !1)
    }
    async fZM(t, i)
    {
        await this.HLM.CreateThenShowByPathAsync(t, i);
        t = this.HLM.GetRootItem();
        t?.IsValid() && (this.gZM?.Clear(); this.gZM = new LevelSequencePlayer_1.LevelSequencePlayer(t); this.gZM.PlayLevelSequenceByName("Idle"))
    }
    gUf()
    {
        this.Rqe && (TickSystem_1.TickSystem.Remove(this.Rqe.Id); this.Rqe = void 0)
    }
    UpdateChatDialogData()
    {
        if (this.HAf)
            for (const t of this.HAf.ChatDataList) t.ChatDialogId = this.HAf.ChatDialogId
    }
    UpdateChatScrollViewData()
    {
        if (this.HAf)
        {
            var i = this.HAf.ChatDataList;
            t = (this.jAf.length = 0; this.HAf.ReadIndex);
            s = t < 0 ? t : i.length - 1;
            if (!(s < 0))
            {
                for (let t = 0; t <= s; t++)
                {
                    var h = i[t];
                    h = this.syf(h);
                    h && this.jAf.push(h)
                }
                this.HAf.ReadIndex = s;
                this.HAf.IsFinished() && (t = new PhoneSystemChatItem_1.EndLineChatGridData(!0); this.jAf.push(t))
            }
        }
    }
    RefreshChatShow()
    {
        this.UpdateChatDialogData();
        this.c1f();
        this.d1f()
    }
    c1f()
    {
        (this.HAf?.ChatDialogId ?? 0) <= 0 || this.v1f()
    }
    d1f()
    {
        var t = this.HAf?.ChatBgId ?? 0;
        t <= 0 || (t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatBgConfig(t)) && this.SetTextureByPath(t.ChatBgPathBig; this.GetTexture(6))
    }
    RefreshByData(t)
    {
        this.HAf && this.Gkf();
        this.Reset();
        this.HAf = t;
        this.y1f();
        this.UpdateChatScrollViewData();
        this.v1f();
        this.GetVerticalLayout(5)?.SetHeightFitToChildren(!0);
        this.hDf(this.HAf);
        t = this.HAf.IsAllChatRead();
        this.HAf.ReadIndex < 0 && !t ? (this.$Af(); this.QAf(); this.KAf()) : (this.HAf.ReadIndex = this.HAf.ChatDataList.length - 1; this.GAp())
    }
    GAp()
    {
        var t;
        this.HAf.ChatDataList.length <= 0 || this.HAf.ChatDataList[this.HAf.ChatDataList.length - 1] && (t = !this.HAf.IsLastFocusableItem(); this.GetItem(16)?.SetUIActive(t))
    }
    async Gkf()
    {
        this.HAf && await this.hDf(this.HAf)
    }
    Reset()
    {
        this.zX0();
        this.CancelAllAsyncTask();
        this.GetScrollViewWithScrollbar(4)?.SetCanScroll(!0);
        this.GetScrollViewWithScrollbar(4)?.SetRayCastTargetForScrollView(!0);
        this.sye = !1;
        this.aBv = !1;
        this.cUf = !1;
        this.uUf = !1;
        this.pWf = !1;
        this.lBv = !1
    }
    QAf()
    {
        for (let t = this.HAf.ReadIndex + 1; t < this.HAf.ChatDataList.length; t++) this.lDf(t);
        var t = !this.HAf.IsLastOption();
        t && this._Df();
        this.cDf(this.HAf), t && this.dDf()
    }
    lDf(t)
    {
        var i = this.HAf.ChatDataList[t];
        s = i.ChatContentType;
        switch (this.e1g(t); 2 === s && 4 === i.ContentType && this.cDf(this.HAf); this.JVf(t), s)
        {
            case 0:
                this.ZVf(t);
                this.e6f(t);
                break;
            case 1:
                this.e6f(t);
                break;
            case 2:
                switch (i.ContentType)
                {
                    case 7:
                        this.t6f(t);
                        break;
                    case 4:
                        this.i6f(t);
                        break;
                    case 5:
                        this.r6f(t);
                        break;
                    case 6:
                        this.o6f(t)
                }
        }
    }
    y1f()
    {
        var t;
        this.HAf && (t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(this.HAf.ShortMsgId).WhichChat; t = ModelManager_1.ModelManager.PhoneMsgModel.GetChatPartnerConfigNew(t)) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Name); this.GetText(1).SetUIActive(!t.IsGroupChat); this.GetSprite(19).SetUIActive(!t.IsGroupChat); this.GetItem(2).SetUIActive(t.IsGroupChat), t.IsGroupChat ? this.GetText(3).SetText(String(t.PeopleNum)) : t.Desc && "" !== t.Desc ? (this.GetText(1).SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Desc); this.GetSprite(19).SetUIActive(!0)) : (this.GetText(1).SetUIActive(!1); this.GetSprite(19).SetUIActive(!1)); this.d1f())
    }
    syf(t)
    {
        switch (t.ChatContentType)
        {
            case 0:
                var i = new PhoneMsgOtherChatItem_1.OtherChatGridData(t);
                return i.OnItemClickDelegate = this.ZMv, i;
            case 1:
                i = new PhoneMsgSelfChatItem_1.SelfChatGridData(t);
                return i.OnOptionItemClickDelegate = this.RWf;
                i.OnItemClickDelegate = this.ZMv, i;
            case 2:
                switch (t.ContentType)
                {
                    case 7:
                        return new PhoneSystemChatItem_1.TipsChatGridData(t);
                    case 4:
                        return new PhoneSystemChatItem_1.TaskChatGridData(t);
                    case 5:
                        return new PhoneSystemChatItem_1.BirthdayChatGridData(t);
                    case 6:
                        var s = new PhoneSystemChatItem_1.RewardChatGridData(t);
                        return s.OnRewardClick = this.zrf, s;
                    default:
                        return
                }
        }
    }
    v1f()
    {
        this.nyf.RefreshByData(this.jAf);
        this.lBv = !0
    }
    mUf(t; i = !0)
    {
        var s;
        this.nyf && (s = this.GetScrollViewWithScrollbar(4)) && (t = this.nyf.GetItemByDisplayIndex(t)) && s.ScrollTo(t, i)
    }
    e1g(t)
    {
        var i = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.Zlg(t));
        this.RunAsyncTask(i)
    }
    JVf(t)
    {
        var i = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.LVf(t));
        this.RunAsyncTask(i)
    }
    ZVf(i)
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.wVf(i); t =>
        {
            this.n6f(t, i)
        });
        this.RunAsyncTask(t)
    }
    n6f(t, i)
    {
        this.tc0 = !1;
        this.ic0 = -1;
        1 === t && 0 === this.nyf.GetTemplateIndexByDisplayIndex(i) && ((t = this.nyf.GetProxyByDisplayIndex(i)) && t.StopInputtingAnimation(); this.WVf())
    }
    e6f(i)
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.PVf(i); t =>
        {
            this.s6f(t, i)
        });
        this.RunAsyncTask(t)
    }
    s6f(t, i)
    {
        1 !== t || 0 !== (t = this.nyf.GetTemplateIndexByDisplayIndex(i)) && 1 !== t || ((t = this.nyf.GetProxyByDisplayIndex(i)) && t.StopChatContentAnimation(); this.WVf())
    }
    t6f(i)
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.AVf(i); t =>
        {
            this.a6f(t, i)
        });
        this.RunAsyncTask(t)
    }
    a6f(t, i)
    {
        1 === t && 2 === this.nyf.GetTemplateIndexByDisplayIndex(i) && ((t = this.nyf.GetProxyByDisplayIndex(i)) && t.StopTipsAnimation(); this.WVf())
    }
    o6f(i)
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.DVf(i); t =>
        {
            this.h6f(t, i)
        });
        this.RunAsyncTask(t)
    }
    h6f(t, i)
    {
        1 === t && 5 === this.nyf.GetTemplateIndexByDisplayIndex(i) && ((t = this.nyf.GetProxyByDisplayIndex(i)) && t.StopRewardAnimation(); this.WVf())
    }
    r6f(i)
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.UVf(i); t =>
        {
            this.l6f(t, i)
        });
        this.RunAsyncTask(t)
    }
    l6f(t, i)
    {
        1 === t && 4 === this.nyf.GetTemplateIndexByDisplayIndex(i) && ((t = this.nyf.GetProxyByDisplayIndex(i)) && t.StopBirthdayAnimation(); this.WVf())
    }
    i6f(i)
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.xVf(i); t =>
        {
            this._6f(t, i)
        });
        this.RunAsyncTask(t)
    }
    _6f(t, i)
    {
        1 === t && 3 === this.nyf.GetTemplateIndexByDisplayIndex(i) && ((t = this.nyf.GetProxyByDisplayIndex(i)) && t.StopTaskAnimation(); this.WVf())
    }
    _Df()
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance"; this.rDf; this.$Vf);
        this.RunAsyncTask(t)
    }
    $Af()
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance"; this.oDf; this.QVf);
        this.RunAsyncTask(t)
    }
    KAf()
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance"; this.nDf; this.KVf);
        this.RunAsyncTask(t)
    }
    cDf(t)
    {
        var i = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.aDf(t));
        this.RunAsyncTask(i)
    }
    async hDf(t)
    {
        var i = t.IsFinished();
        s = t.ShortMsgId;
        await ControllerHolder_1.ControllerHolder.PhoneMsgController.UpdateProgressOfOneMessageAsync(s, t.ReadIndex, i), i && await ControllerHolder_1.ControllerHolder.PhoneMsgController.SetOneMessageAsReadAsync(s)
    }
    dDf()
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance"; this.sDf);
        this.RunAsyncTask(t)
    }
    kkf(t, i)
    {
        var s = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () =>
        {
            await this.qkf(t, i)
        });
        this.RunAsyncTask(s)
    }
    TWf(i)
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.yWf(i); t =>
        {
            this.MWf(t, i)
        });
        this.RunAsyncTask(t)
    }
    bWf(i)
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.EWf(i); t =>
        {
            this.IWf(t, i)
        });
        this.RunAsyncTask(t)
    }
    zVf(i)
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.XVf(i); t =>
        {
            this.YVf(t, i)
        });
        this.RunAsyncTask(t)
    }
    xkf()
    {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance"; this.Okf);
        this.RunAsyncTask(t)
    }
    async zAf()
    {
        this.rc0 && this.sc0();
        this.cUf = !0;
        this.aBv = !0;
        this.hBv = this.jAf.length - 1;
        var t = 1e3 * this.GetScrollViewWithScrollbar(4).ScrollToDuration;
        this.oc0 = new CustomPromise_1.CustomPromise;
        this.rc0 = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.oc0.SetResult(!0);
            this.rc0 = void 0
        }, t), await this.oc0.Promise
    }
    sc0()
    {
        this.WVf();
        this.oc0 && this.oc0.SetResult(!0);
        this.rc0 && TimerSystem_1.GameplayTimerSystem.Remove(this.rc0);
        this.rc0 = void 0;
        this.oc0 = void 0;
        this.GetScrollViewWithScrollbar(4).ScrollToEnd()
    }
    WVf()
    {
        this.cUf = !1;
        this.aBv = !1;
        this.GetScrollViewWithScrollbar(4).StopMovement()
    }
    Pcd(t)
    {
        this.sye || (this.aBv = !0; this.hBv = t; this.cUf = !0);
        var i = this.HAf.ChatDataList[t];
        this.tEv?.StopAudio();
        this.tEv?.TryPlayPhoneMessageVoice(i.TalkItem);
        this.M_o(0);
        this.iEv = t
    }
    zX0()
    {
        this.tEv?.StopAudio();
        this.VGy()
    }
    VGy()
    {
        this.M_o(1);
        this.iEv = -1;
        this.N7v?.SkipVoicePlayingAnimation();
        this.N7v = void 0
    }
    M_o(t)
    {
        this.f_o = t
    }
    aEv(t)
    {
        return 0 === this.f_o && this.iEv === t ? 1 : 0
    }
    eEv(t)
    {
        var i = this.HAf.ChatDataList[t];
        s = (this._Bv = !i.IsVoicePlayed; this.nyf.GetProxyByDisplayIndex(t));
        let h = void 0;
        switch (i.ChatContentType)
        {
            case 1:
            case 0:
                h = s;
                break;
            default:
                return
        }
        switch (this.aEv(t))
        {
            case 0:
                0 <= this.iEv && this.zX0();
                this.N7v = h;
                this.N7v.ShowVoiceTextPanel(() =>
                {
                    this.sye || (this.aBv = !0; this.hBv = t; this.cUf = !0)
                });
                this.N7v.PlayVoicePlayingAnimationAsync(), ModelManager_1.ModelManager.PhoneMsgModel.AddVoiceRedDot(i.VoiceEventHash);
                this.Pcd(t);
                break;
            case 1:
                this.zX0()
        }
    }
    nEv()
    {
        if (this._Bv && 0 <= this.iEv && this.HAf)
        {
            var i = this.HAf.ChatDataList;
            for (let t = this.iEv + 1; t < i.length; t++)
            {
                var s = i[t];
                if (s && 10 === s.ContentType && !s.IsVoicePlayed) return this._Bv = !1;
                this.eEv(t), !0
            }
        }
        return !1
    }
}
exports.PhoneSystemChatPanel = PhoneSystemChatPanel;
//# sourceMappingURL=PhoneSystemChatPanel.js.map
