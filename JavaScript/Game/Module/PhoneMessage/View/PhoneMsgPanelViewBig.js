"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneMsgPanelViewBig = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    PhoneSystemDefine_1 = require("../PhoneSystemDefine"),
    PhoneMsgFilters_1 = require("./PhoneMsgFilters"),
    PhoneSystemChatPanel_1 = require("./PhoneSystemChatPanel"),
    PhoneSystemChatPartnerTabItem_1 = require("./PhoneSystemChatPartnerTabItem"),
    PhoneSystemChatProxy_1 = require("./PhoneSystemChatProxy");
class PhoneMsgPanelViewBig extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.zdg = 0, this.lqe = void 0, this.Mlf = void 0, this.kD0 = void 0, this.qNf =
            void 0, this.Elf = void 0, this.yEf = [], this.Hea = void 0, this.MSr = void 0, this.t70 = () => {
                ModelManager_1.ModelManager.PhoneMsgModel.SortChatPartnerAndMessages();
                var e, t = ModelManager_1.ModelManager.PhoneMsgModel.GetAllChatPartnerIds();
                this.yEf = [];
                for (const i of t) ModelManager_1.ModelManager.PhoneMsgModel.IsThisChatPartnerCanShow(i) && (e =
                    new PhoneSystemDefine_1.ChatPartnerTabItemData(i), this.yEf.push(e));
                0 !== ModelManager_1.ModelManager.PhoneMsgModel.SelectedFilterIdSet.size && (this.Mlf
                        ?.SetUiActive(!1), this.GetItem(1)
                        .SetUIActive(!0), this.qNf = void 0, this.zdg = 0, EventSystem_1.EventSystem.Emit(
                            EventDefine_1.EEventName.OnPhoneMsgChatTabClick, 0, 0)), this.Elf
                    ?.GetGenericLayout()
                    ?.DeselectCurrentGridProxy(), this.Elf?.RefreshByDataAsync(this.yEf), this.GetItem(10)
                    .SetUIActive(0 === this.yEf.length), 0 === ModelManager_1.ModelManager.PhoneMsgModel
                    .SelectedFilterIdSet.size && (t = ConfigManager_1.ConfigManager.PhoneMsgConfig
                        .GetPhoneMsgConfig(this.zdg)) && (t = t.WhichChat, this.xz0(t), EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgChatTabClick, this.zdg, t))
            }, this.Etl = () => {
                this.SetChatSelectPanelBlackMarkEnable(!1)
            }, this.BNe = () => {
                this.GetItem(8)
                    .SetUIActive(ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowHasRedDot())
            }, this.Ilf = () => {
                var e = new PhoneSystemChatPartnerTabItem_1.PhoneSystemChatPartnerTabItem;
                return e.SetClickCallBack(this.SEf), e.OnSetSelectCallBack = this.xjp, e
                    .SetRefreshMainPanelFunc(this.OnSelectUpdateChatPanel), e
            }, this.NOe = -1, this.SEf = e => {
                this.Elf.GetSelectedIndex() === e ? this.Elf.GetGenericLayout()
                    .DeselectCurrentGridProxy() : (this.NOe = e, this.Elf.SelectGridProxy(e))
            }, this.xjp = () => {
                this.Bjp(this.NOe)
            }, this.OnSelectUpdateChatPanel = (e, t) => {
                this.qNf = t, this.CheckAndCloseTips(e), this.zdg !== e && (this.zdg = e, this.UpdateChatPanel(
                    e))
            }, this.OnHandleMessagesToDelete = () => {
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "Message_ForceCloseTips"), this.CloseMe()
            }, this.RefreshCurSelectChatTabTextShow = e => {
                this.qNf && this.qNf.SetShowChatText(e)
            }, this.OnBeforeMsgChange = e => {
                var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(e)
                    ?.WhichChat;
                t && (t = this.Elf?.GetScrollItemByKey(t)) && t.RefreshShowChatText(e)
            }, this.UpdateChatPanel = e => {
                var t = ModelManager_1.ModelManager.PhoneMsgModel.CreateShortMessageDisplayDataByShortMsgId(e);
                t && (ControllerHolder_1.ControllerHolder.PhoneMsgController.TopPanelCheckAndPopHead(e), this
                    .Mlf?.RefreshByData(t), this.Mlf?.SetUiActive(!0), this.GetItem(1)
                    .IsUIActiveSelf() && this.GetItem(1)
                    .SetUIActive(!1), this.Hea?.StopSequenceByKey("Null_to_Talk"), this.Hea
                    ?.PlayLevelSequenceByName("Null_to_Talk"), this.Mlf?.LogReport(e, 1))
            }, this.Jvt = () => {
                this.CloseMe()
            }, this.blf = () => {
                this.Mlf.GetIsPlaying ? ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId("Message_ForbidSetting") : UiManager_1.UiManager.OpenView(
                        "PhoneMsgSettingView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.blf]
        ]
    }
    async OnBeforeStartAsync() {
        var e, t;
        ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowInitDone ? (EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.OnPhoneMsgPanelOpen), ModelManager_1.ModelManager.PhoneMsgModel
            .SetLastOpenBigPanelTime(TimeUtil_1.TimeUtil.GetServerTimeStamp()), this.lqe =
            new PopupCaptionItem_1.PopupCaptionItem, this.Mlf = new PhoneSystemChatPanel_1
            .PhoneSystemChatPanel, this.kD0 = new PhoneMsgFilters_1.PhoneViewFilterEntry, this.Hea =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), e = [this.lqe
                .CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), this.Mlf.CreateThenShowByActorAsync(this.GetItem(6)
                    .GetOwner()), this.kD0.CreateThenShowByActorAsync(this.GetItem(9)
                    .GetOwner())
            ], await Promise.all(e), this.lqe.SetCloseCallBack(this.Jvt), this.GetItem(1)
            .SetUIActive(!0), this.Mlf.SetUiActive(!1), this.Mlf.OnAfterOneMsgShow = this
            .RefreshCurSelectChatTabTextShow, this.Mlf.OnBeforeMsgChange = this.OnBeforeMsgChange, this
            .MSr = new PhoneSystemChatProxy_1.PhoneSystemChatProxy, this.MSr.RegisterView(this), this.O5f(),
            await this.G5f(), (e = this.OpenParam) ? (this.Jdg(e.OpenWay, e.ViewType), e.ShortMessage && (
                t = (e = e.ShortMessage)
                .WhichChat, this.xz0(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnPhoneMsgChatTabClick, e.Id, t), this.UpdateChatPanel(e.Id))) : Log_1.Log
        .CheckWarn() && Log_1.Log.Warn("PhoneSystem", 43,
                "打开手机界面PhoneMsgPanelViewBig时OpenParam未定义，埋点上报不生效！")) : (Log_1.Log.CheckError() && Log_1.Log
            .Error("PhoneSystem", 43, "聊天气泡&背景未初始化完成，不能打开手机通讯大界面。"), this.CloseMe())
    }
    OnBeforeShow() {
        this.BNe()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneHaveMsgToRemove, this
            .OnHandleMessagesToDelete), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .InputControllerMainTypeChange, this.Etl), EventSystem_1.EventSystem.Add(EventDefine_1
            .EEventName.PhoneMsgDialogAndBgRedDotUpdate, this.BNe), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.OnPhoneMsgFilterChanged, this.t70)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneHaveMsgToRemove, this
            .OnHandleMessagesToDelete), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .InputControllerMainTypeChange, this.Etl), EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.PhoneMsgDialogAndBgRedDotUpdate, this.BNe), EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.OnPhoneMsgFilterChanged, this.t70)
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0
    }
    O5f() {
        ModelManager_1.ModelManager.PhoneMsgModel.SortChatPartnerAndMessages();
        var e = ModelManager_1.ModelManager.PhoneMsgModel.GetAllChatPartnerIds();
        this.yEf = [];
        for (const i of e) {
            var t = new PhoneSystemDefine_1.ChatPartnerTabItemData(i);
            this.yEf.push(t)
        }
    }
    async G5f() {
        this.Elf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this.Ilf,
            void 0, !0), await this.Elf.RefreshByDataAsync(this.yEf)
    }
    Bjp(t) {
        const i = this.Elf.GetItemByIndex(t);
        i && this.Elf.BindLateUpdate(e => {
            TimerSystem_1.GameplayTimerSystem.Next(() => {
                0 !== this.Elf.IsItemInViewport(i, 1) && this.Elf.ScrollToTopByIndex(t)
            }), this.Elf.UnBindLateUpdate()
        })
    }
    CheckAndCloseTips(e) {}
    Jdg(e, t) {
        var i = new LogReportDefine_1.OnOpenPhoneViewLogEvent;
        i.i_open_way = e, i.i_reason = t, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i)
    }
    GetProxy() {
        return this.MSr
    }
    SetChatSelectPanelBlackMarkEnable(e) {
        for (const t of this.Elf.GetScrollItemList()) t.SetChangeAlpha(e)
    }
    xz0(t) {
        for (let e = 0; e < this.yEf.length; e++) {
            var i;
            this.yEf[e].ChatPartnerId === t && (this.Elf.SelectGridProxy(e), i = this.Elf.GetItemByIndex(e),
                this.Elf.LateScrollTo(i))
        }
    }
}
exports.PhoneMsgPanelViewBig = PhoneMsgPanelViewBig;
//# sourceMappingURL=PhoneMsgPanelViewBig.js.map
