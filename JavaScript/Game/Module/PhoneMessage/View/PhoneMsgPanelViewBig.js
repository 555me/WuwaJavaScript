"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneMsgPanelViewBig = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../Ui/UiManager");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
HotKeyComponentUtil_1 = require("../../UiNavigation/UIComponent/HotKeyComponentUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
PhoneSystemDefine_1 = require("../PhoneSystemDefine");
PhoneMsgFilters_1 = require("./PhoneMsgFilters");
PhoneSystemChatPanel_1 = require("./PhoneSystemChatPanel");
PhoneSystemChatPartnerTabItem_1 = require("./PhoneSystemChatPartnerTabItem");
PhoneSystemChatProxy_1 = require("./PhoneSystemChatProxy");
PhoneSystemCharm_1 = require("./PhoneSystemCharm");
class PhoneMsgPanelViewBig extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.zdg = 0;
        this.lqe = void 0;
        this.Mlf = void 0;
        this.fx0 = void 0;
        this.qNf = void 0;
        this.Elf = void 0;
        this.yEf = [];
        this.Hea = void 0;
        this.MSr = void 0;
        this.eZM = void 0;
        this.tZM = "";
        this.aLM = void 0;
        this.hLM = void 0;
        this._LM = void 0;
        this.uLM = "";
        this.cLM = "";
        this.mLM = "";
        this.uZM = void 0;
        this.cZM = void 0;
        this.u1f = () =>
        {
            this.gLM(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId);
            this.SetSpineByCharmId(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatCharmId)
        };
        this.n90 = () =>
        {
            ModelManager_1.ModelManager.PhoneMsgModel.SortChatPartnerAndMessages();
            var e;
            t = ModelManager_1.ModelManager.PhoneMsgModel.GetAllChatPartnerIds();
            this.yEf = [];
            for (const i of t) ModelManager_1.ModelManager.PhoneMsgModel.IsThisChatPartnerCanShow(i) && (e = new PhoneSystemDefine_1.ChatPartnerTabItemData(i); this.yEf.push(e));
            0 !== ModelManager_1.ModelManager.PhoneMsgModel.SelectedFilterIdSet.size && (this.Mlf?.SetUiActive(!1); this.GetItem(1).SetUIActive(!0); this.qNf = void 0; this.zdg = 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgChatTabClick, 0, 0));
            this.Elf?.GetGenericLayout()?.DeselectCurrentGridProxy();
            this.iZM()
        };
        this.Etl = () =>
        {
            this.SetChatSelectPanelBlackMarkEnable(!1)
        };
        this.BNe = () =>
        {
            this.GetItem(8).SetUIActive(ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowHasRedDot())
        };
        this.Ilf = () =>
        {
            var e = new PhoneSystemChatPartnerTabItem_1.PhoneSystemChatPartnerTabItem;
            return e.SetClickCallBack(this.SEf);
            e.OnSetSelectCallBack = this.Ojp;
            e.SetRefreshMainPanelFunc(this.OnSelectUpdateChatPanel), e
        };
        this.NOe = -1;
        this.SEf = e =>
        {
            this.Elf.GetSelectedIndex() === e ? this.Elf.GetGenericLayout().DeselectCurrentGridProxy() : (this.NOe = e; this.Elf.SelectGridProxy(e))
        };
        this.Ojp = () =>
        {
            this.Fjp(this.NOe)
        };
        this.OnSelectUpdateChatPanel = (e, t) =>
        {
            this.qNf = t;
            this.CheckAndCloseTips(e);
            this.zdg !== e && this.UpdateChatPanel(e)
        };
        this.OnHandleMessagesToDelete = () =>
        {
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Message_ForceCloseTips");
            this.CloseMe()
        };
        this.RefreshCurSelectChatTabTextShow = e =>
        {
            this.qNf && this.qNf.SetShowChatText(e)
        };
        this.Jvt = () =>
        {
            this.CloseMe()
        };
        this.blf = () =>
        {
            this.Mlf.GetIsPlaying ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Message_ForbidSetting") : UiManager_1.UiManager.OpenView("PhoneMsgSettingView")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UITexture], [12, UE.UITexture], [13, UE.UITexture], [14, UE.UISprite], [15, UE.UIText], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UITexture], [20, UE.UITexture], [21, UE.UIItem]];
        this.BtnBindInfo = [[5;
this.blf]]
    }
    async OnBeforeStartAsync()
    {
        var e, t, i;
        ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowInitDone ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgPanelOpen), ModelManager_1.ModelManager.PhoneMsgModel.SetLastOpenBigPanelTime(TimeUtil_1.TimeUtil.GetServerTimeStamp()); this.lqe = new PopupCaptionItem_1.PopupCaptionItem; this.Mlf = new PhoneSystemChatPanel_1.PhoneSystemChatPanel; this.fx0 = new PhoneMsgFilters_1.PhoneViewFilterEntry; this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem); e = [this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.Mlf.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
this.fx0.CreateThenShowByActorAsync(this.GetItem(9).GetOwner())]; this.Mlf.SetIsBigView(!0), await Promise.all(e); this.lqe.SetCloseCallBack(this.Jvt); this.GetItem(1).SetUIActive(!0); this.Mlf.SetUiActive(!1); this.Mlf.OnAfterOneMsgShow = this.RefreshCurSelectChatTabTextShow; this.MSr = new PhoneSystemChatProxy_1.PhoneSystemChatProxy; this.MSr.RegisterView(this); this.O5f(), await this.G5f(); this.GetItem(10).SetUIActive(0 === this.yEf.length), (e = this.OpenParam) ? (this.Jdg(e.OpenWay, e.ViewType), e.ShortMessage && (t = (e = e.ShortMessage).WhichChat; this.Wev(t), (i = this.Elf?.GetScrollItemByKey(t)) && await i.EnsureChildBuiltAsync(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgChatTabClick, e.Id, t), await this.UpdateChatPanel(e.Id))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhoneSystem", 44, "打开手机界面PhoneMsgPanelViewBig时OpenParam未定义，埋点上报不生效！")) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "聊天气泡&背景未初始化完成，不能打开手机通讯大界面。"); this.CloseMe())
    }
    OnBeforeShow()
    {
        this.BNe();
        this.u1f()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneHaveMsgToRemove; this.OnHandleMessagesToDelete), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmRedDotUpdate; this.BNe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgFilterChanged; this.n90), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.u1f)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneHaveMsgToRemove; this.OnHandleMessagesToDelete), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmRedDotUpdate; this.BNe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgFilterChanged; this.n90), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.u1f)
    }
    SetSpineByCharmId(e)
    {
        var t;
        i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(e);
        i && (t = this.GetItem(21)) && ((i = i.Spinepre) ? (t.SetUIActive(!0); this.tZM !== i ? (this.eZM?.Destroy(); this.eZM = new PhoneSystemCharm_1.PhoneSystemCharm; this.tZM = i; this.oZM(i, t, e)) : (this.eZM?.SetActive(!0); this.eZM?.Play(e))) : (t.SetUIActive(!1); this.eZM?.SetActive(!1)))
    }
    async oZM(e, t, i)
    {
        await this.eZM.CreateThenShowByPathAsync(e, t);
        this.eZM.Play(i), HotKeyComponentUtil_1.HotKeyComponentUtil.SetupComponents(this.RootItem, "PhonePetInteractCallback", () => this.eZM.TriggerInteract())
    }
    gLM(e)
    {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(e);
        i = this.GetTexture(13);
        s = this.GetItem(18);
        s = (i && t.BgBlankChat ? (this.SetTextureByPath(t.BgBlankChat, i); this._LM?.SetActive(!1)) : s && t.PrefabBlankChat && (this.mLM !== t.PrefabBlankChat && (this._LM?.Destroy(); this._LM = new UiPanelBase_1.UiPanelBase; this.dZM(t.PrefabBlankChat, s); this.mLM = t.PrefabBlankChat); this._LM?.SetActive(!0), i) && this.SetTextureByPath(ModelManager_1.ModelManager.PhoneMsgModel.GetEmptyTexturePath(), i); this.GetTexture(12));
        i = this.GetItem(17);
        i = (t.BgTitle1 && s ? (this.SetTextureByPath(t.BgTitle1, s); this.aLM?.SetActive(!1)) : t.PrefabTitle1 && i && (this.uLM !== t.PrefabTitle1 && (this.aLM?.Destroy(); this.aLM = new UiPanelBase_1.UiPanelBase; this.mZM(t.PrefabTitle1, i); this.uLM = t.PrefabTitle1); this.aLM?.SetActive(!0), s) && this.SetTextureByPath(ModelManager_1.ModelManager.PhoneMsgModel.GetEmptyTexturePath(), s), t.TxtTitle1 && this.GetText(15)?.SetColor(UE.Color.FromHex(t.TxtTitle1)); this.GetTexture(11));
        s = this.GetItem(16);
        t.BgLeftChat && i ? (this.SetTextureByPath(t.BgLeftChat, i); this.hLM?.SetActive(!1)) : t.PrefabLeftChat && s && (this.cLM !== t.PrefabLeftChat && (this.hLM?.Destroy(); this.hLM = new UiPanelBase_1.UiPanelBase; this.hLM.CreateThenShowByPathAsync(t.PrefabLeftChat, s); this.cLM = t.PrefabLeftChat); this.hLM?.SetActive(!0), i) && this.SetTextureByPath(ModelManager_1.ModelManager.PhoneMsgModel.GetEmptyTexturePath(), i);
        s = (this.GetSprite(14)?.GetOwner())?.GetComponentByClass(UE.UISpriteTransition.StaticClass()), s && t.BgFilterNml && t.BgFilterHold && t.BgFilterPress && (this.SetSpriteTransitionByPath(t.BgFilterNml, s, 0); this.SetSpriteTransitionByPath(t.BgFilterHold, s, 1); this.SetSpriteTransitionByPath(t.BgFilterPress, s, 2));
        i = ModelManager_1.ModelManager.PhoneMsgModel.IsDefaultTheme(e);
        this.GetTexture(19)?.SetUIActive(i);
        this.GetTexture(20)?.SetUIActive(!i)
    }
    async mZM(e, t)
    {
        await this.aLM.CreateThenShowByPathAsync(e, t);
        e = this.aLM.GetRootItem();
        e?.IsValid() && (this.uZM?.Clear(); this.uZM = new LevelSequencePlayer_1.LevelSequencePlayer(e); this.uZM.PlayLevelSequenceByName("Idle"))
    }
    async dZM(e, t)
    {
        await this._LM.CreateThenShowByPathAsync(e, t);
        e = this._LM.GetRootItem();
        e?.IsValid() && (this.cZM?.Clear(); this.cZM = new LevelSequencePlayer_1.LevelSequencePlayer(e); this.cZM.PlayLevelSequenceByName("Idle"))
    }
    async iZM()
    {
        var e, t;
        await this.Elf?.RefreshByDataAsync(this.yEf);
        this.RootItem && this.RootItem.IsValid() && 0 === ModelManager_1.ModelManager.PhoneMsgModel.SelectedFilterIdSet.size && 0 !== this.zdg && (e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(this.zdg)) && (e = e.WhichChat; this.Wev(e), (t = this.Elf?.GetScrollItemByKey(e)) && await t.EnsureChildBuiltAsync(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgChatTabClick; this.zdg, e))
    }
    OnBeforeDestroy()
    {
        this.eZM?.Destroy();
        this.eZM = void 0;
        this.Hea?.Clear();
        this.Hea = void 0;
        this.uZM?.Clear();
        this.uZM = void 0;
        this.cZM?.Clear();
        this.cZM = void 0
    }
    O5f()
    {
        ModelManager_1.ModelManager.PhoneMsgModel.SortChatPartnerAndMessages();
        var e = ModelManager_1.ModelManager.PhoneMsgModel.GetAllChatPartnerIds();
        this.yEf = [];
        for (const i of e)
        {
            var t = new PhoneSystemDefine_1.ChatPartnerTabItemData(i);
            this.yEf.push(t)
        }
    }
    async G5f()
    {
        this.Elf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.Ilf, void 0, !0), await this.Elf.RefreshByDataAsync(this.yEf)
    }
    Fjp(t)
    {
        const i = this.Elf.GetItemByIndex(t);
        i && this.Elf.BindLateUpdate(e =>
        {
            TimerSystem_1.GameplayTimerSystem.Next(() =>
            {
                0 !== this.Elf.IsItemInViewport(i, 1) && this.Elf.ScrollToTopByIndex(t)
            });
            this.Elf.UnBindLateUpdate()
        })
    }
    CheckAndCloseTips(e)
    {}
    RefreshTargetChatItemText(e)
    {
        var t, i;
        this.zdg !== e && (t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(e)?.WhichChat) && (i = this.Elf?.GetScrollItemByKey(t)) && (i.RefreshShowChatText(e, 1); this.zdg = e)
    }
    async UpdateChatPanel(e)
    {
        var t = await ModelManager_1.ModelManager.PhoneMsgModel.CreateShortMessageDisplayDataByShortMsgId(e);
        t && (ControllerHolder_1.ControllerHolder.PhoneMsgController.TopPanelCheckAndPopHead(e); this.Mlf?.RefreshByData(t); this.Mlf?.SetUiActive(!0); this.GetItem(1).IsUIActiveSelf() && this.GetItem(1).SetUIActive(!1); this.Hea?.StopSequenceByKey("Null_to_Talk"); this.Hea?.PlayLevelSequenceByName("Null_to_Talk"); this.RefreshTargetChatItemText(e); this.Mlf?.LogReport(e, 1))
    }
    Jdg(e, t)
    {
        var i = new LogReportDefine_1.OnOpenPhoneViewLogEvent;
        i.i_open_way = e;
        i.i_reason = t, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i)
    }
    GetProxy()
    {
        return this.MSr
    }
    SetChatSelectPanelBlackMarkEnable(e)
    {
        for (const t of this.Elf.GetScrollItemList()) t.SetChangeAlpha(e)
    }
    Wev(t)
    {
        for (let e = 0; e < this.yEf.length; e++) this.yEf[e].ChatPartnerId === t && (this.Elf.SelectGridProxy(e); this.Fjp(e))
    }
}
exports.PhoneMsgPanelViewBig = PhoneMsgPanelViewBig;
//# sourceMappingURL=PhoneMsgPanelViewBig.js.map
