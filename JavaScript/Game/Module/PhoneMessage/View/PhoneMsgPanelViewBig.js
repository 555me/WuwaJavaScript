"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneMsgPanelViewBig = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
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
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
PhoneSystemDefine_1 = require("../PhoneSystemDefine");
PhoneMsgFilters_1 = require("./PhoneMsgFilters");
PhoneSystemChatPanel_1 = require("./PhoneSystemChatPanel");
PhoneSystemChatPartnerTabItem_1 = require("./PhoneSystemChatPartnerTabItem");
PhoneSystemChatProxy_1 = require("./PhoneSystemChatProxy");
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
        this.wYS = void 0;
        this.LYS = !1;
        this.PYS = 0;
        this.bYS = void 0;
        this.DYS = void 0;
        this.UYS = void 0;
        this.BYS = "";
        this.xYS = "";
        this.GYS = "";
        this.u1f = () =>
        {
            this.OYS(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId);
            this.SetSpineByCharmId(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatCharmId)
        };
        this.T3S = e =>
        {
            this.LYS && this.qYS(this.PYS)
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
            this.Elf?.RefreshByDataAsync(this.yEf);
            0 === ModelManager_1.ModelManager.PhoneMsgModel.SelectedFilterIdSet.size && 0 !== this.zdg && (t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(this.zdg)) && (t = t.WhichChat; this.Wev(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgChatTabClick; this.zdg, t))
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
        };
        this.FYS = () =>
        {
            var e;
            t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(this.PYS);
            i = this.GetSpine(12);
            t && i && 0 !== t.SpineAnimTouch.length && (e = Math.floor(MathUtils_1.MathUtils.GetRandomRange(0, t.SpineAnimTouch.length)); t = t.SpineAnimTouch[e]) && (this.NYS(); this.LYS = !0; i.SetAnimation(0, t, !1))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UITexture], [12, UE.SpineSkeletonAnimationComponent], [13, UE.UITexture], [14, UE.UITexture], [15, UE.UISprite], [16, UE.UIButtonComponent], [17, UE.UIText], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem]];
        this.BtnBindInfo = [[5;
this.blf], [16;
this.FYS]]
    }
    async OnBeforeStartAsync()
    {
        var e, t;
        ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowInitDone ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgPanelOpen), ModelManager_1.ModelManager.PhoneMsgModel.SetLastOpenBigPanelTime(TimeUtil_1.TimeUtil.GetServerTimeStamp()); this.lqe = new PopupCaptionItem_1.PopupCaptionItem; this.Mlf = new PhoneSystemChatPanel_1.PhoneSystemChatPanel; this.fx0 = new PhoneMsgFilters_1.PhoneViewFilterEntry; this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem); e = [this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.Mlf.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
this.fx0.CreateThenShowByActorAsync(this.GetItem(9).GetOwner())], await Promise.all(e); this.lqe.SetCloseCallBack(this.Jvt); this.GetItem(1).SetUIActive(!0); this.Mlf.SetUiActive(!1); this.Mlf.OnAfterOneMsgShow = this.RefreshCurSelectChatTabTextShow; this.MSr = new PhoneSystemChatProxy_1.PhoneSystemChatProxy; this.MSr.RegisterView(this); this.O5f(), await this.G5f(); this.GetItem(10).SetUIActive(0 === this.yEf.length), (e = this.OpenParam) ? (this.Jdg(e.OpenWay, e.ViewType), e.ShortMessage && (t = (e = e.ShortMessage).WhichChat; this.Wev(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgChatTabClick, e.Id, t), await this.UpdateChatPanel(e.Id))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhoneSystem", 44, "打开手机界面PhoneMsgPanelViewBig时OpenParam未定义，埋点上报不生效！")) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "聊天气泡&背景未初始化完成，不能打开手机通讯大界面。"); this.CloseMe())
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
        this.PYS = e;
        var t;
        i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(e);
        i && ((t = this.GetSpine(12)) && i.SpineAtlas && i.SpineSkeleton ? this.VYS(e, i.SpineAtlas, i.SpineSkeleton, t) : (this.NYS(), (t?.GetOwner()?.GetComponentByClass(UE.UISpineRenderable.StaticClass()))?.SetUIActive(!1)))
    }
    async VYS(e, t, i, s)
    {
        await this.SetSpineAssetByPath(t, i, s), s.IsValid() && ((s.GetOwner()?.GetComponentByClass(UE.UISpineRenderable.StaticClass()))?.SetUIActive(!0), s.AnimationComplete.Clear(), s.AnimationComplete.Add(this.T3S); this.qYS(e))
    }
    qYS(e)
    {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(e);
        i = this.GetSpine(12);
        t && i?.IsValid() && (this.LYS = !1, t.SpineAnimIdle && i.SetAnimation(0, t.SpineAnimIdle, !0); this.HYS(e))
    }
    HYS(e)
    {
        this.NYS();
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(e);
        !t || t.SpineStandbyTime.length < 2 || (t = 1e3 * MathUtils_1.MathUtils.GetRandomRange(t.SpineStandbyTime[0], t.SpineStandbyTime[1]); this.wYS = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.jYS(e)
        }, t, void 0, "PhoneMsgPanelViewBigStandby"))
    }
    NYS()
    {
        this.wYS && (TimerSystem_1.GameplayTimerSystem.Remove(this.wYS); this.wYS = void 0)
    }
    jYS(e)
    {
        this.wYS = void 0;
        var t;
        e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(e);
        i = this.GetSpine(12);
        e && i?.IsValid() && 0 !== e.SpineAnimStandby.length && (t = Math.floor(MathUtils_1.MathUtils.GetRandomRange(0, e.SpineAnimStandby.length)); e = e.SpineAnimStandby[t]) && (this.LYS = !0; i.SetAnimation(0, e, !1))
    }
    OYS(e)
    {
        var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(e);
        t = this.GetTexture(14);
        i = this.GetItem(20);
        i = (t && e.BgBlankChat ? (this.SetTextureByPath(e.BgBlankChat, t); this.UYS?.SetActive(!1)) : i && e.PrefabBlankChat && (this.GYS !== e.PrefabBlankChat && (this.UYS?.Destroy(); this.UYS = new UiPanelBase_1.UiPanelBase; this.UYS.CreateThenShowByPathAsync(e.PrefabBlankChat, i); this.GYS = e.PrefabBlankChat); this.UYS?.SetActive(!0), t) && this.SetTextureByPath(ModelManager_1.ModelManager.PhoneMsgModel.GetEmptyTexturePath(), t); this.GetTexture(13));
        t = this.GetItem(19);
        t = (e.BgTitle1 && i ? (this.SetTextureByPath(e.BgTitle1, i); this.bYS?.SetActive(!1)) : e.PrefabTitle1 && t && (this.BYS !== e.PrefabTitle1 && (this.bYS?.Destroy(); this.bYS = new UiPanelBase_1.UiPanelBase; this.bYS.CreateThenShowByPathAsync(e.PrefabTitle1, t); this.BYS = e.PrefabTitle1); this.bYS?.SetActive(!0), i) && this.SetTextureByPath(ModelManager_1.ModelManager.PhoneMsgModel.GetEmptyTexturePath(), i), e.TxtTitle1 && this.GetText(17)?.SetColor(UE.Color.FromHex(e.TxtTitle1)); this.GetTexture(11));
        i = this.GetItem(18);
        e.BgLeftChat && t ? (this.SetTextureByPath(e.BgLeftChat, t); this.DYS?.SetActive(!1)) : e.PrefabLeftChat && i && (this.xYS !== e.PrefabLeftChat && (this.DYS?.Destroy(); this.DYS = new UiPanelBase_1.UiPanelBase; this.DYS.CreateThenShowByPathAsync(e.PrefabLeftChat, i); this.xYS = e.PrefabLeftChat); this.DYS?.SetActive(!0), t) && this.SetTextureByPath(ModelManager_1.ModelManager.PhoneMsgModel.GetEmptyTexturePath(), t);
        i = (this.GetSprite(15)?.GetOwner())?.GetComponentByClass(UE.UISpriteTransition.StaticClass());
        i && e.BgFilterNml && e.BgFilterHold && e.BgFilterPress && (this.SetSpriteTransitionByPath(e.BgFilterNml, i, 0); this.SetSpriteTransitionByPath(e.BgFilterHold, i, 1); this.SetSpriteTransitionByPath(e.BgFilterPress, i, 2))
    }
    OnBeforeDestroy()
    {
        this.NYS();
        this.GetSpine(12)?.AnimationComplete.Clear();
        this.Hea?.Clear();
        this.Hea = void 0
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
