"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneSystemChatPanel = void 0;
const UE = require("ue"),
    TickSystem_1 = require("../../../../Core/Tick/TickSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    MultiTemplateComponent_1 = require("../../Util/ScrollView/MultiTemplateComponent"),
    PhoneMsgController_1 = require("../PhoneMsgController"),
    PhoneSystemChatItem_1 = require("./PhoneSystemChatItem");
class PhoneSystemChatPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ubf = void 0, this.cbf = [], this.Rqe = void 0, this.Owf = !1, this.Gwf = !1, this.Fwf = !1, this.j4f = !1, this.s6f = !1, this.sye = !1, this.hCf = void 0, this.OnAfterOneMsgShow = void 0, this.OnMsgReadFinished = void 0, this.OnBeforeMsgChange = void 0, this.J_ = t => {
            this.Gwf && (this.Vwf(this.cbf.length - 1, this.Fwf), this.Gwf = !1)
        }, this.Hwf = () => {
            this.s6f && (this.GetScrollViewWithScrollbar(4).ScrollToEnd(), this.s6f = !1, this.Owf = !1, this.Gwf = !1), this.Owf && (this.Gwf = !0, this.Owf = !1), this.j4f && this.$4f() && (this.GetVerticalLayout(5)?.SetHeightFitToChildren(!0), this.j4f = !1)
        }, this.Mxf = () => {
            var t = ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatBgId,
                t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatBgConfig(t).BgPath;
            this.SetTextureByPath(t, this.GetTexture(6))
        }, this.jtf = () => {
            this.yPf()
        }, this.HKf = async t => {
            var i = this.ubf;
            return i.ReadIndex >= i.ChatDataList.length - 1 ? i.ReadIndex = i.ChatDataList.length - 1 : i.ReadIndex = t, Promise.resolve()
        }, this.pOf = async t => {
            var i = this.ubf;
            return t > i.ChatDataList.length - 1 || (i = this.lCf(i.ChatDataList[t])) && (this.cbf.push(i), this.hCf.RefreshByData(this.cbf)), Promise.resolve()
        }, this.vOf = async t => {
            0 === this.hCf.GetTemplateIndexByDisplayIndex(t) && (t = this.hCf.GetProxyByDisplayIndex(t), await Promise.all([t.PlayInputtingAnimationAsync(), this.vbf()]))
        }, this.yOf = async t => {
            var i = this.hCf.GetTemplateIndexByDisplayIndex(t);
            if (0 === i || 1 === i) {
                var s = this.hCf.GetProxyByDisplayIndex(t);
                switch (this.OnAfterOneMsgShow && (t = ModelManager_1.ModelManager.PhoneMsgModel.GetLastChatTextByDisplayData(this.ubf), this.OnAfterOneMsgShow(t)), i) {
                    case 0:
                        var e = s;
                        e.RefreshDisplayItem(), await Promise.all([this.vbf(), e.PlayChatContentAnimationAsync()]);
                        break;
                    case 1:
                        await Promise.all([this.vbf(), s.PlayChatContentAnimationAsync()])
                }
            }
        }, this.SOf = async t => {
            2 === this.hCf.GetTemplateIndexByDisplayIndex(t) && (t = this.hCf.GetProxyByDisplayIndex(t), await Promise.all([t.PlayTipsAnimationAsync(), this.vbf()]))
        }, this.MOf = async t => {
            5 === this.hCf.GetTemplateIndexByDisplayIndex(t) && (t = this.hCf.GetProxyByDisplayIndex(t), await Promise.all([t.PlayRewardAnimationAsync(), this.vbf()]))
        }, this.EOf = async t => {
            4 === this.hCf.GetTemplateIndexByDisplayIndex(t) && (t = this.hCf.GetProxyByDisplayIndex(t), await Promise.all([t.PlayBirthdayAnimationAsync(), this.vbf()]))
        }, this.IOf = async t => {
            3 === this.hCf.GetTemplateIndexByDisplayIndex(t) && (t = this.hCf.GetProxyByDisplayIndex(t), await Promise.all([t.PlayTaskAnimationAsync(), this.vbf()]))
        }, this.Tbf = async () => {
            var t = new PhoneSystemChatItem_1.EndLineChatGridData(!0);
            this.cbf.push(t), this.hCf.RefreshByData(this.cbf), await this.vbf()
        }, this.BOf = t => {
            1 === t && this.kOf()
        }, this.bbf = async () => (this.GetItem(14)?.SetUIActive(!0), this.sye = !0, Promise.resolve()), this.qOf = t => {
            this.GetItem(14)?.SetUIActive(!1), this.sye = !1
        }, this.wbf = async () => (this.GetItem(14)?.SetUIActive(!1), this.sye = !1, Promise.resolve()), this.OOf = t => {
            1 === t && (this.GetItem(14)?.SetUIActive(!1), this.sye = !1)
        }, this.Lbf = async t => {
            await this.Pbf(t)
        }, this.Rbf = async () => (this.OnMsgReadFinished?.(this.ubf.ShortMsgId), Promise.resolve()), this.EPf = async (t, i) => {
            this.ubf && void 0 !== (t = this.ubf.ChatDataList[t]) && void 0 !== (t = t.TalkItem?.Id) && void 0 !== (t = this.ubf.IdToIndexMap.get(t)) && (await ControllerHolder_1.ControllerHolder.PhoneMsgController.ShortMessageReplyAsync(this.ubf.ShortMsgId, t, i), this.ubf.OptionSelectedMap.set(t, i), ModelManager_1.ModelManager.PhoneMsgModel.ProcessAfterAnswer(this.ubf, t))
        }, this.W4f = async t => {
            t = this.hCf.GetProxyByDisplayIndex(t);
            t && (this.Q4f() || (this.j4f = !0, this.GetVerticalLayout(5)?.SetHeightFitToChildren(!1)), await t?.PlayOptionHideAnimationAsync())
        }, this.K4f = (t, i) => {
            1 === t && (this.hCf.GetProxyByDisplayIndex(i)?.StopOptionHideAnimation(), this.j4f = !1, this.GetVerticalLayout(5)?.SetHeightFitToChildren(!0))
        }, this.X4f = async t => {
            var i, s = this.hCf.GetProxyByDisplayIndex(t);
            s && void 0 !== (i = this.ubf.ChatDataList[t]) && (s = s, this.cbf[t].Data = i, s.Refresh(i), this.OnAfterOneMsgShow && (t = ModelManager_1.ModelManager.PhoneMsgModel.GetLastChatTextByDisplayData(this.ubf), this.OnAfterOneMsgShow(t)), await s.PlayChatContentAnimationAsync(!0))
        }, this.Y4f = (t, i) => {
            1 === t && (t = this.hCf.GetProxyByDisplayIndex(i)) && t?.StopChatContentAnimation(!0)
        }, this.GOf = async t => (this.z4f(t), this.J4f(t), this.fbf(), this.gbf(), Promise.resolve()), this.FOf = (t, i) => {
            1 === t && this.CancelAllAsyncTask()
        }, this.IPf = async () => {
            var t, i;
            await ControllerHolder_1.ControllerHolder.PhoneMsgController.ShortMessageReceiveAsync(this.ubf.ShortMsgId) && (i = this.ubf?.ChatDataList) && (t = i[i.length - 1]) && 2 === t.ChatContentType && 6 === t.ContentType && (t.IsFinish = !0, i = this.hCf.GetProxyByDisplayIndex(i.length - 1)) && i.Refresh(t)
        }, this.Z4f = (t, i) => {
            void 0 !== this.ubf.ChatDataList[t] && (this.dbf(), this.MPf(t, i), this.NOf(t))
        }, this.LogReport = (t, i) => {
            var s = ConfigManager_1.ConfigManager.PhoneMsgConfig,
                e = ModelManager_1.ModelManager.PhoneMsgModel,
                h = s.GetPhoneMsgConfig(t),
                s = s.GetChatPartnerConfig(h.WhichChat),
                e = e.GetPhoneMsgShortMsgDataByShortMsgId(t),
                a = new LogReportDefine_1.OnSelectShortMessageLogEvent;
            a.i_id = t, a.i_type = s?.IsGroupChat ? 1 : 2, a.i_reason = i, a.l_received_time = e.UnLockTime.low ?? 0, a.i_role_id = h.WhichChat, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(a)
        }
    }
    get GetIsPlaying() {
        return this.sye
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIVerticalLayout],
            [6, UE.UITexture],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem]
        ]
    }
    OnStart() {
        var t = new Map([
                [0, this.GetItem(7)],
                [1, this.GetItem(8)],
                [2, this.GetItem(9)],
                [3, this.GetItem(10)],
                [4, this.GetItem(11)],
                [5, this.GetItem(12)],
                [6, this.GetItem(13)]
            ]),
            t = (this.hCf = new MultiTemplateComponent_1.MultiTemplateComponent(this.GetVerticalLayout(5).RootUIComp, t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange, this.Mxf), this.GetText(0));
        t.bGameRichText = !0, t.richText = !0
    }
    OnBeforeShow() {
        this.Rqe = TickSystem_1.TickSystem.Add(this.J_, "PhoneSystemChatPanel", 0, !0, void 0, !0), this.GetScrollViewWithScrollbar(4).OnLateUpdate.Bind(this.Hwf), this.Mxf()
    }
    OnBeforeHide() {
        this.TPf(), this.jwf(), this.GetScrollViewWithScrollbar(4).OnLateUpdate.Unbind()
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatShowChange, this.Mxf), this.jwf()
    }
    Q4f() {
        var t, i = this.GetScrollViewWithScrollbar(4);
        return !!(i && i.IsValid() && (t = this.GetVerticalLayout(5)?.RootUIComp) && t.IsValid()) && (i = i.RootUIComp.GetHeight(), t.GetHeight() < i)
    }
    $4f() {
        var t, i = this.GetVerticalLayout(5)?.RootUIComp;
        return !!(i && i.IsValid() && (t = this.hCf?.GetItemByDisplayIndex(this.cbf.length - 1)) && t.IsValid()) && (i = i.GetHeight(), t.GetRelativeTransform().GetLocation().Y + t.GetLocalSpaceBottom() < -i)
    }
    jwf() {
        this.Rqe && (TickSystem_1.TickSystem.Remove(this.Rqe.Id), this.Rqe = void 0)
    }
    UpdateChatDialogData() {
        if (this.ubf)
            for (const t of this.ubf.ChatDataList) t.ChatDialogId = this.ubf.ChatDialogId
    }
    UpdateChatScrollViewData() {
        if (this.ubf) {
            var t, i = this.ubf.ChatDataList,
                s = (this.cbf.length = 0, this.ubf.ReadIndex);
            if (!(s < 0)) {
                for (let t = 0; t <= s; t++) {
                    var e = i[t],
                        e = this.lCf(e);
                    e && this.cbf.push(e)
                }
                this.ubf.IsFinished() && (t = new PhoneSystemChatItem_1.EndLineChatGridData(!0), this.cbf.push(t))
            }
        }
    }
    RefreshChatShow() {
        this.UpdateChatDialogData(), this.Iaf(), this.Taf()
    }
    Iaf() {
        (this.ubf?.ChatDialogId ?? 0) <= 0 || this.Aaf()
    }
    Taf() {
        var t = this.ubf?.ChatBgId ?? 0;
        t <= 0 || (t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatBgConfig(t)) && this.SetTextureByPath(t.BgPath, this.GetTexture(6))
    }
    RefreshByData(t) {
        this.ubf && this.EWf(), this.Reset(), this.ubf = t, this.Daf(), this.UpdateChatScrollViewData(), this.Aaf(), this.GetVerticalLayout(5)?.SetHeightFitToChildren(!0), this.Pbf(this.ubf), this.ubf.IsAllChatRead() || (this.dbf(), this.fbf(), this.gbf())
    }
    async TPf() {
        this.ubf && await this.Pbf(this.ubf)
    }
    async EWf() {
        var t = this.ubf;
        t && (await this.TPf(), this.OnBeforeMsgChange?.(t.ShortMsgId))
    }
    Reset() {
        this.CancelAllAsyncTask(), this.GetItem(14)?.SetUIActive(!1), this.sye = !1, this.Owf = !1, this.Fwf = !1, this.Gwf = !1, this.j4f = !1, this.s6f = !1
    }
    fbf() {
        for (let t = this.ubf.ReadIndex + 1; t < this.ubf.ChatDataList.length; t++) this.Abf(t);
        var t = !this.ubf.IsLastOption();
        t && this.Dbf(), this.xbf(this.ubf), t && this.Bbf()
    }
    Abf(t) {
        var i = this.ubf.ChatDataList[t],
            s = i.ChatContentType;
        switch (this.jKf(t), 2 === s && 4 === i.ContentType && this.xbf(this.ubf), this.VOf(t), s) {
            case 0:
                this.HOf(t), this.jOf(t);
                break;
            case 1:
                this.jOf(t);
                break;
            case 2:
                switch (i.ContentType) {
                    case 7:
                        this.$Of(t);
                        break;
                    case 4:
                        this.WOf(t);
                        break;
                    case 5:
                        this.QOf(t);
                        break;
                    case 6:
                        this.KOf(t)
                }
        }
    }
    Daf() {
        var t;
        this.ubf && (t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(this.ubf.ShortMsgId).WhichChat, t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerConfig(t)) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Name), this.GetText(1).SetUIActive(!t.IsGroupChat), this.GetItem(2).SetUIActive(t.IsGroupChat), t.IsGroupChat ? this.GetText(3).SetText(String(t.PeopleNum)) : t.Desc && "" !== t.Desc ? (this.GetText(1).SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Desc)) : this.GetText(1).SetUIActive(!1), this.Taf())
    }
    lCf(t) {
        switch (t.ChatContentType) {
            case 0:
                return new PhoneSystemChatItem_1.OtherChatGridData(t);
            case 1:
                var i = new PhoneSystemChatItem_1.SelfChatGridData(t);
                return i.OnOptionItemClickDelegate = this.Z4f, i;
            case 2:
                switch (t.ContentType) {
                    case 7:
                        return new PhoneSystemChatItem_1.TipsChatGridData(t);
                    case 4:
                        return new PhoneSystemChatItem_1.TaskChatGridData(t);
                    case 5:
                        return new PhoneSystemChatItem_1.BirthdayChatGridData(t);
                    case 6:
                        var s = new PhoneSystemChatItem_1.RewardChatGridData(t);
                        return s.OnRewardClick = this.jtf, s;
                    default:
                        return
                }
        }
    }
    Aaf() {
        this.hCf.RefreshByData(this.cbf), this.s6f = !0
    }
    Vwf(t, i = !0) {
        var s;
        this.hCf && (s = this.GetScrollViewWithScrollbar(4)) && (t = this.hCf.GetItemByDisplayIndex(t)) && s.ScrollTo(t, i)
    }
    jKf(t) {
        var i = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.HKf(t));
        this.RunAsyncTask(i)
    }
    VOf(t) {
        var i = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.pOf(t));
        this.RunAsyncTask(i)
    }
    HOf(i) {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.vOf(i), t => {
            this.XOf(t, i)
        });
        this.RunAsyncTask(t)
    }
    XOf(t, i) {
        1 === t && 0 === this.hCf.GetTemplateIndexByDisplayIndex(i) && ((t = this.hCf.GetProxyByDisplayIndex(i)) && t.StopInputtingAnimation(), this.kOf())
    }
    jOf(i) {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.yOf(i), t => {
            this.YOf(t, i)
        });
        this.RunAsyncTask(t)
    }
    YOf(t, i) {
        1 !== t || 0 !== (t = this.hCf.GetTemplateIndexByDisplayIndex(i)) && 1 !== t || ((t = this.hCf.GetProxyByDisplayIndex(i)) && t.StopChatContentAnimation(), this.kOf())
    }
    $Of(i) {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.SOf(i), t => {
            this.zOf(t, i)
        });
        this.RunAsyncTask(t)
    }
    zOf(t, i) {
        1 === t && 2 === this.hCf.GetTemplateIndexByDisplayIndex(i) && ((t = this.hCf.GetProxyByDisplayIndex(i)) && t.StopTipsAnimation(), this.kOf())
    }
    KOf(i) {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.MOf(i), t => {
            this.JOf(t, i)
        });
        this.RunAsyncTask(t)
    }
    JOf(t, i) {
        1 === t && 5 === this.hCf.GetTemplateIndexByDisplayIndex(i) && ((t = this.hCf.GetProxyByDisplayIndex(i)) && t.StopRewardAnimation(), this.kOf())
    }
    QOf(i) {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.EOf(i), t => {
            this.ZOf(t, i)
        });
        this.RunAsyncTask(t)
    }
    ZOf(t, i) {
        1 === t && 4 === this.hCf.GetTemplateIndexByDisplayIndex(i) && ((t = this.hCf.GetProxyByDisplayIndex(i)) && t.StopBirthdayAnimation(), this.kOf())
    }
    WOf(i) {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.IOf(i), t => {
            this.eGf(t, i)
        });
        this.RunAsyncTask(t)
    }
    eGf(t, i) {
        1 === t && 3 === this.hCf.GetTemplateIndexByDisplayIndex(i) && ((t = this.hCf.GetProxyByDisplayIndex(i)) && t.StopTaskAnimation(), this.kOf())
    }
    Dbf() {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", this.Tbf, this.BOf);
        this.RunAsyncTask(t)
    }
    dbf() {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", this.bbf, this.qOf);
        this.RunAsyncTask(t)
    }
    gbf() {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", this.wbf, this.OOf);
        this.RunAsyncTask(t)
    }
    xbf(t) {
        var i = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.Lbf(t));
        this.RunAsyncTask(i)
    }
    async Pbf(t) {
        var i = t.IsFinished(),
            s = t.ShortMsgId;
        await PhoneMsgController_1.PhoneMsgController.UpdateProgressOfOneMessageAsync(s, t.ReadIndex, i), i && await ControllerHolder_1.ControllerHolder.PhoneMsgController.SetOneMessageAsReadAsync(s)
    }
    Bbf() {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", this.Rbf);
        this.RunAsyncTask(t)
    }
    MPf(t, i) {
        var s = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.EPf(t, i));
        this.RunAsyncTask(s)
    }
    z4f(i) {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.W4f(i), t => {
            this.K4f(t, i)
        });
        this.RunAsyncTask(t)
    }
    J4f(i) {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.X4f(i), t => {
            this.Y4f(t, i)
        });
        this.RunAsyncTask(t)
    }
    NOf(i) {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", async () => this.GOf(i), t => {
            this.FOf(t, i)
        });
        this.RunAsyncTask(t)
    }
    yPf() {
        var t = new UiAsyncTask_1.UiAsyncTask("ChatPerformance", this.IPf);
        this.RunAsyncTask(t)
    }
    async vbf() {
        this.Fwf = !0, this.Owf = !0;
        var t = 1e3 * this.GetScrollViewWithScrollbar(4).ScrollToDuration;
        await TimerSystem_1.GameplayTimerSystem.Wait(t)
    }
    kOf() {
        this.Fwf = !1, this.Owf = !1, this.GetScrollViewWithScrollbar(4).StopMovement()
    }
}
exports.PhoneSystemChatPanel = PhoneSystemChatPanel;
//# sourceMappingURL=PhoneSystemChatPanel.js.map