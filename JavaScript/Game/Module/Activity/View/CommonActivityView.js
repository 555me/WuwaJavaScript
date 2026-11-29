"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonActivityView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Info_1 = require("../../../../Core/Common/Info");
Lru_1 = require("../../../../Core/Container/Lru");
Macro_1 = require("../../../../Core/Preprocessor/Macro");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
GameSettingsDeviceRender_1 = require("../../../GameSettings/GameSettingsDeviceRender");
GlobalData_1 = require("../../../GlobalData");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../Ui/UiManager");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
CommonDropDown_1 = require("../../Common/DropDown/CommonDropDown");
OneTextDropDownItem_1 = require("../../Common/DropDown/Item/OneText/OneTextDropDownItem");
OneTextTitleItem_1 = require("../../Common/DropDown/Item/OneText/OneTextTitleItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
HelpController_1 = require("../../Help/HelpController");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
LguiUtil_1 = require("../../Util/LguiUtil");
DynScrollView_1 = require("../../Util/ScrollView/DynScrollView");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
ActivityCommonDefine_1 = require("../ActivityCommonDefine");
ActivityNewPlayerSupportActivityV2Controller_1 = require("../ActivityContent/NewPlayerSupportActivityV2/ActivityNewPlayerSupportActivityV2Controller");
ActivityDefine_1 = require("../ActivityDefine");
ActivityManager_1 = require("../ActivityManager");
ActivityPageSelectContent_1 = require("./SubView/ActivityPageSelectContent");
ActivitySwitchToggle_1 = require("./SubView/ActivitySwitchToggle");
ActivityTipsButton_1 = require("./SubView/ActivityTipsButton");
class CommonActivityView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Dvt = !0;
        this.e5e = !0;
        this.lqe = void 0;
        this.t5e = 0;
        this.H41 = void 0;
        this.bel = void 0;
        this.ddv = void 0;
        this.i5e = void 0;
        this.XPd = void 0;
        this.qel = new Map;
        this.YPd = void 0;
        this.zPd = void 0;
        this.yvt = void 0;
        this.JPd = void 0;
        this.ZPd = ActivityCommonDefine_1.ACTIVITY_FILTER_ALL_ID;
        this.wLm = !1;
        this.uup = !1;
        this.gFp = 0;
        this.fFp = new Map;
        this.s5e = void 0;
        this.xpm = void 0;
        this.SPe = void 0;
        this.h5e = [];
        this.Nel = new Map;
        this.PRn = [];
        this.FY_ = [void 0, void 0];
        this.XY_ = [void 0, void 0];
        this.eAd = (t, i, e) =>
        {
            var s = new ActivitySwitchToggle_1.ActivitySwitchToggle;
            return s.InitData(t);
            s.SetOnToggleClicked(this.c5e), s
        };
        this.tym = t =>
        {
            return ActivityManager_1.ActivityManager.GetActivityController(t.Type).CreateSubPageComponent(t)
        };
        this.Bpm = t =>
        {
            t.IsShowOrShowing && t.Hide(), t.Destroy()
        };
        this.NY_ = () =>
        {
            this.FY_[0] && this.i5e.ScrollTo(this.FY_[0])
        };
        this.VY_ = () =>
        {
            this.FY_[1] && this.i5e.ScrollTo(this.FY_[1])
        };
        this._5e = () =>
        {
            this.u5e(!0)
        };
        this.c50 = () =>
        {
            ActivityNewPlayerSupportActivityV2Controller_1.ActivityNewPlayerSupportActivityV2Controller.ReportEntranceClick(1), ModelManager_1.ModelManager.ActivityRecommendModel.MarkEntryFirstClickRead();
            this.ddv?.SetRedDotVisible(!1), ControllerHolder_1.ControllerHolder.ActivityRecommendController.OpenView()
        };
        this.mdv = () =>
        {
            var t = ModelManager_1.ModelManager.ActivityRecommendModel.IsEntryFirstClickRedDotShow();
            this.ddv?.SetRedDotVisible(t)
        };
        this.XOe = () =>
        {
            HelpController_1.HelpController.OpenHelpById(this.t5e)
        };
        this.$Oe = () =>
        {
            this.CloseMe()
        };
        this.c5e = (t, i, e) =>
        {
            t.Id === this.XPd ? this.zPd?.SetToggleStateForce(1, !1) : 1 === e && (t.TextId && this.lqe?.SetTitleLocalText(t.TextId); this.zPd?.SetToggleStateForce(0, !1); this.zPd = i; this.tAd(t.Id))
        };
        this.C5e = () =>
        {
            var t = new ActivityPageSelectContent_1.ActivityPageSelectContent;
            return t.BindCanToggleExecuteChange(this.A5e), t.BindToggleClick(this.Bke), t
        };
        this.A5e = (t, i) => !0;
        this.Bke = (t, i) =>
        {
            i && this.Gel(t, !0)
        };
        this.jY_ = t =>
        {
            this.BNe(t);
            this.HY_();
            this.mrg(t)
        };
        this.$Y_ = () =>
        {
            var t;
            i = this.FY_;
            i[0] && i[1] ? (t = this.i5e.IsItemInViewport(i[0], ActivityCommonDefine_1.REDDOT_TOLERANCE); i = this.i5e.IsItemInViewport(i[1], ActivityCommonDefine_1.REDDOT_TOLERANCE); this.XY_[0].SetUIActive(1 === t); this.XY_[1].SetUIActive(2 === i)) : (this.XY_[0].SetUIActive(!1); this.XY_[1].SetUIActive(!1))
        };
        this.CLn = t =>
        {
            t.length <= 0 || (this.lqe.SetCurrencyItemVisible(!0); this.lqe.SetCurrencyItemList(t).catch(() =>
            {}))
        };
        this.cMl = t =>
        {
            this.UiBlurBehaviour?.ChangeNeedBlurState(t)
        };
        this.p5e = i =>
        {
            if (i)
            {
                i = ModelManager_1.ModelManager.ActivityModel.GetActivityById(i);
                if (i && i.CheckIfInShowTime())
                {
                    let t = void 0;
                    t = 0 === i.TimeType ? i.LocalConfig.FilterTabType : ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID;
                    this.qel.set(t, i.Id), t !== this.XPd ? this.iAd(t, !0) : this.v5e(this.XPd, !0)
                }
            }
        };
        this.M5e = t =>
        {
            this.k4e === t && this.s5e?.RefreshView()
        };
        this.OnActivityUpdate = () =>
        {
            var t = () =>
            {
                UiManager_1.UiManager.ResetToBattleView()
            };
            i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(115);
            i.FunctionMap.set(1, t), i.FunctionMap.set(0, t), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
        };
        this.E5e = t =>
        {
            this.s5e?.PlaySubViewSequence(t)
        };
        this.u5e = (t; i = 0, e) =>
        {
            this.PRn = ActivityCommonDefine_1.activityViewStateSequence[i], t !== this.e5e && (this.e5e = t; this.UiViewSequence.PlaySequence(t ? this.PRn[0] : this.PRn[1], e); this.s5e?.OnCommonViewStateChange(t));
            this.RefreshTabIcon()
        }
    }
    get k4e()
    {
        var t = this.XPd ?? this.yvt?.at(0)?.Id;
        return void 0 === t ? 0 : this.qel.get(t) ?? 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UITexture], [6, UE.UIButtonComponent], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIButtonComponent], [12, UE.UIButtonComponent], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIDynScrollViewComponent], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem]];
        this.BtnBindInfo = [[6;
this._5e], [11;
this.NY_], [12;
this.VY_]]
    }
    OnAddEventListener()
    {
        this.S5e(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityViewChange; this.p5e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityViewRefreshCurrent; this.M5e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose; this.OnActivityUpdate), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityOpen; this.OnActivityUpdate), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlaySequenceEventByStringParam; this.E5e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SetActivityViewState; this.u5e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SetActivityViewCurrency; this.CLn), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeActivityViewNeedBlurState; this.cMl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.jY_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshActivityRecommendRedDot; this.mdv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnServerStorageInfoInited; this.mdv)
    }
    OnRemoveEventListener()
    {
        this.y5e(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityViewChange; this.p5e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityViewRefreshCurrent; this.M5e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose; this.OnActivityUpdate), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityOpen; this.OnActivityUpdate), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlaySequenceEventByStringParam; this.E5e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SetActivityViewState; this.u5e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SetActivityViewCurrency; this.CLn), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeActivityViewNeedBlurState; this.cMl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.jY_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshActivityRecommendRedDot; this.mdv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnServerStorageInfoInited; this.mdv)
    }
    async OnBeforeStartAsync()
    {
        ControllerHolder_1.ControllerHolder.ActivityController.EnableRefreshTimer(TimeUtil_1.TimeUtil.InverseMillisecond);
        this.I5e();
        var t = Info_1.Info.IsLowMemoryDevice ? ActivityDefine_1.LOW_MEMORY_CACHE_VIEW_COUNT : ActivityDefine_1.NORMAL_MEMORY_CACHE_VIEW_COUNT;
        this.xpm = new Lru_1.Lru(t; this.tym; this.Bpm), await this.T5e()
    }
    bvt()
    {
        var t = [];
        i = this.F8C();
        if (i)
        {
            var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentShowingActivities();
            for (const r of i)
            {
                var s;
                n = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityFilter(r);
                n && 0 !== (s = this.FilterActivitiesByTabId(e, n.Id)).length && (0 < t.length && n.Id === ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID && t.push(
                {
                    IsLineType: !0
                }), t.push(
                {
                    Id: n.Id,
                    TextId: n.FilterName,
                    IsLineType: !1,
                    IconPath: n.FilterIcon,
                    Activities: s
                }))
            }
            this.yvt = t;
            this.YPd.RefreshByData(this.yvt)
        }
    }
    F8C()
    {
        var t = ConfigManager_1.ConfigManager.ActivityConfig.GetAllActivityFilter();
        if (t)
        {
            var i = [];
            for (const s of t)
            {
                var e = {
                    Id: s.Id,
                    SortId: s.SortId
                };
                i.push(e)
            }
            return i.sort((t, i) => t.SortId - i.SortId), i.map(t => t.Id)
        }
    }
    I5e()
    {
        var t = this.GetScrollViewWithScrollbar(1);
        this.i5e = new GenericScrollViewNew_1.GenericScrollViewNew(t; this.C5e)
    }
    async T5e()
    {
        var t = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetHelpCallBack(this.XOe);
        this.lqe.SetCloseCallBack(this.$Oe);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.bel = new ActivityTipsButton_1.ActivityTipsButton, t.push(this.bel.CreateByActorAsync(this.GetItem(7).GetOwner()));
        this.YPd = new DynScrollView_1.DynamicScrollView(this.GetUIDynScrollViewComponent(15); this.GetItem(16), new ActivitySwitchToggle_1.ActivitySwitchToggleDynamicItem; this.eAd), t.push(this.YPd.Init());
        this.JPd = new CommonDropDown_1.CommonDropDown(this.GetItem(14); t => new OneTextDropDownItem_1.OneTextDropDownItem(t); t => new OneTextTitleItem_1.OneTextTitleItem(t));
        this.JPd.SetOnSelectCall(this.rAd.bind(this));
        this.JPd.SetShowType(0), t.push(this.JPd.Init());
        this.ddv = new ButtonItem_1.ButtonItem(this.GetItem(18));
        this.ddv.SetFunction(this.c50), await Promise.all(t)
    }
    OnStart()
    {
        var [t, , i] = this.OpenParam ?? [4, 0, void 0];
        this.H41 = i, ModelManager_1.ModelManager.ActivityModel.SendActivityViewOpenLogData(t);
        this.PRn = ActivityCommonDefine_1.activityViewStateSequence[0];
        this.lqe.SetTitleLocalText("Activity_Title");
        this.uxt();
        this.bvt()
    }
    OnBeforeShow()
    {
        if (void 0 === this.XPd)
        {
            var [, i] = this.OpenParam ?? [4, 0, void 0];
            let t = void 0;
            var e = [];
            for (const s of this.yvt)
                if (!s.IsLineType)
                    for (const n of s.Activities) e.push(n.Id);
            n.Id === i && (t = s.Id);
            if (void 0 === (t = (t = void 0 === t && 0 === i ? ModelManager_1.ModelManager.ActivityModel.GetDefaultOpenTabId(this.yvt) : t) ?? this.yvt?.at(0)?.Id)) return;
            ModelManager_1.ModelManager.ActivityModel.GetDebugPermanentFilterVisible() && (t !== ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID && (this.ZPd = ModelManager_1.ModelManager.ActivityModel.GetActivityPermanentFilterId()); this.oAd());
            this.BindRedDotIds(e);
            this.XY_[0] = this.GetButton(11).RootUIComp;
            this.XY_[1] = this.GetButton(12).RootUIComp;
            this.qel.set(t, i);
            this.iAd(t, !0)
        }
        for (const t of this.h5e)
            if (!t.CheckIfInShowTime()) return void ControllerHolder_1.ControllerHolder.ActivityController.RequestActivityData().finally(() =>
            {
                this.OnActivityUpdate()
            });
        this.BNe();
        this.HY_();
        this.mdv();
        this.Dvt || this.Uog();
        this.i5e.BindScrollValueChange(this.$Y_);
        this.s5e?.RefreshView(), GameSettingsDeviceRender_1.GameSettingsDeviceRender.TemporaryDisableFrameGeneration("CommonActivityView");
        this.Dvt = !1
    }
    async OnBeforeHideAsync()
    {
        await this.s5e?.BeforeHideSelfAsync(), GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelTemporaryDisableFrameGeneration("CommonActivityView")
    }
    OnBeforeDestroy()
    {
        ControllerHolder_1.ControllerHolder.ActivityController.DisableRefreshTimer();
        this.i5e.UnBindScrollValueChange();
        this.YPd && (this.YPd.ClearChildren(); this.YPd = void 0);
        for (const t of this.fFp.values()) t.Destroy();
        this.fFp.clear()
    }
    OnAfterDestroy()
    {
        this.s5e?.Destroy();
        this.xpm.Enable = !1;
        this.xpm.Clear()
    }
    tAd(t; i = !0)
    {
        this.XPd = t, ModelManager_1.ModelManager.ActivityModel.GetDebugPermanentFilterVisible() ? this.GetItem(13)?.SetUIActive(t === ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID) : this.GetItem(13)?.SetUIActive(!1);
        this.GetItem(8).SetUIActive(!1);
        this.GetItem(9).SetUIActive(!1);
        this.XY_[0]?.SetUIActive(!1);
        this.XY_[1]?.SetUIActive(!1);
        this.wLm = !0;
        this.v5e(t, !1).finally(() =>
        {
            this.SPe.PlayLevelSequenceByName(i ? "SwitchModel" : "SwitchList", !0);
            this.GetItem(8).SetUIActive(!0);
            this.GetItem(9).SetUIActive(!0);
            this.HY_(), TimerSystem_1.GameplayTimerSystem.Delay(() =>
            {
                this.wLm = !1;
                this.HY_();
                this.$Y_()
            }, 100)
        })
    }
    iAd(i, t)
    {
        var e = this.yvt?.findIndex(t => t.Id === i);
        void 0 !== e && -1 !== e && (e = this.YPd?.GetScrollItemFromIndex(e)) && e.OnSelected(t)
    }
    async Gel(t, i)
    {
        t.Id !== this.k4e && this.i5e.GetScrollItemByKey(this.k4e)?.SetToggleState(!1, !1);
        this.qel.set(this.XPd, t.Id), t.NeedSelfControlFirstRedPoint() || ControllerHolder_1.ControllerHolder.ActivityController.RequestReadActivity(t), await this.f5e(i)
    }
    S5e()
    {}
    y5e()
    {}
    BindRedDotIds(t)
    {
        for (const i of t) this.BNe(i)
    }
    BNe(t)
    {
        if (t)
        {
            var i = ModelManager_1.ModelManager.ActivityModel.GetActivityRedDotState(t);
            this.Nel.set(t, i)
        }
        else
            for (const s of this.h5e)
            {
                var e = ModelManager_1.ModelManager.ActivityModel.GetActivityRedDotState(s.Id);
                this.Nel.set(s.Id, e)
            }
    }
    HY_()
    {
        if (this.wLm || this.uup) this.FY_ = [void 0, void 0];
        else
        {
            var i = [];
            for (let t = 0; t < this.h5e.length; t++)
            {
                var e = this.h5e[t].Id;
                this.Nel.get(e) && i.push(t)
            }
            this.FY_ = i.length <= 0 ? [void 0, void 0] : [this.i5e.GetItemByIndex(i[0]);
this.i5e.GetItemByIndex(i[i.length - 1])]
        }
    }
    mrg(t)
    {
        t = this.i5e.GetGenericLayout()?.GetLayoutItemByKey(t);
        t && t.RefreshBubbleAndCheckTimer()
    }
    Uog()
    {
        var t = this.i5e.GetGenericLayout()?.GetLayoutItemList();
        if (t)
            for (const i of t) i.RefreshBubbleAndCheckTimer()
    }
    GetCaptionItemToggleRootItem()
    {
        return this.lqe?.GetToggleRootItem()
    }
    GetCaptionItemTitleIconRootItem()
    {
        return this.lqe?.GetTitleIconRootItem()
    }
    async v5e(t, i)
    {
        var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentShowingActivities();
        s = (this.h5e = this.FilterActivitiesByTabId(e, t); this.IsPermanentTab(t) && this.ZPd !== ActivityCommonDefine_1.ACTIVITY_FILTER_ALL_ID && (this.h5e = this.h5e.filter(t => t.LocalConfig.PermanentFilterType === this.ZPd)), new LogReportDefine_1.OnClickActivityCategorytab);
        1 === t ? s.i_type = 1 : 3 === t ? s.i_type = 2 : t === ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID && (s.i_type = 3);
        s.o_content = [];
        for (const r of this.h5e) s.o_content.push(new ActivityDefine_1.ActivityLogReportInfo(r.Id, Number(r.Type)));
        ControllerHolder_1.ControllerHolder.LogReportController.LogReport(s), await this.i5e.RefreshByDataAsync(this.h5e);
        let n = 0;
        for (let t = 0; t < this.h5e.length; t++)
            if (this.k4e === this.h5e[t].Id)
            {
                n = t;
                break
            } e = this.i5e.GetScrollItemByIndex(n);
        e && (this.i5e.LateScrollTo(e.GetRootItem()); e.SetToggleState(!0, !1), await this.Gel(this.h5e[n], i))
    }
    async f5e(t)
    {
        var i = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.k4e);
        this.D5e(i), await this.R5e(i, t)
    }
    D5e(t)
    {
        this.t5e = t.GetHelpId();
        this.lqe.SetHelpBtnActive(0 !== this.t5e);
        this.bel.SetActive(t.LocalConfig.ShowPermanentTips), Macro_1.NOT_SHIPPING_ENVIRONMENT && this.W6l(t.Id);
        t = t.LocalConfig.HideTabSidebar;
        this.GetScrollViewWithScrollbar(1).RootUIComp?.SetUIActive(!t);
        this.uup = t;
        this.GetItem(17).SetUIActive(!t);
        this.RefreshTabIcon()
    }
    async CFp(i)
    {
        var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(i).LocalConfig.CaptionDecoFunc;
        e = ActivityDefine_1.captionDecorationFuncMap.has(e) ? e : 0;
        if (0 !== this.gFp && this.gFp !== e && this.fFp.get(this.gFp)?.SetUiActive(!1), 0 !== (this.gFp = e))
        {
            let t = this.fFp.get(e);
            if (t) t.SetUiActive(!0);
            else
            {
                var s = ActivityDefine_1.captionDecorationFuncMap.get(e);
                n = this.GetCaptionItemTitleIconRootItem();
                r = ActivityDefine_1.captionDecorationResourceIdMap.get(e);
                if (!s || !n || !r) return;
                t = s();
                this.fFp.set(e, t), await t.CreateThenShowByResourceIdAsync(r, n)
            }
            await t.OnCaptionTagRefresh(i)
        }
    }
    async WNe(t)
    {
        const i = new CustomPromise_1.CustomPromise;
        var e = this.GetTexture(5);
        t = (e.SetUIActive(!1), t.BgTexturePath);
        this.SetTextureByPath(t, e, void 0, () =>
        {
            i.SetResult()
        }), await i.Promise
    }
    async R5e(t, i)
    {
        let e = this.xpm.Get(t);
        if (!e)
        {
            if (!(e = this.xpm.Create(t))) return;
            var s = ActivityManager_1.ActivityManager.GetActivityController(t.Type);
            n = this.GetItem(3);
            s = s.GetActivityResource(t);
            this.H41 && (e.SetOpenParam(this.H41); this.H41 = void 0);
            e.SetData(t), await e.CreateByPathAsync(s, n)
        }
        this.k4e === t.Id && (await this.WNe(t); this.s5e && (this.s5e.SetActive(!1); this.xpm.Put(this.s5e)); this.lqe.SetCurrencyItemVisible(!1); this.s5e = e, await Promise.all([this.s5e.BeforeShowSelfAsync();
this.CFp(t.Id)]); this.s5e.RefreshView(); this.GetTexture(5).SetUIActive(!0); this.s5e.SetActive(!0), i && (this.UiViewSequence.HasSequenceNameInPlaying("Switch") ? this.UiViewSequence.ReplaySequence("Switch") : this.UiViewSequence.PlaySequence("Switch")); this.GetItem(8).SetUIActive(!0); this.GetItem(9).SetUIActive(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSelectActivityAndSubViewReady; this.k4e))
    }
    RefreshTabIcon()
    {
        var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.k4e).LocalConfig;
        t = this.e5e ? t.TabResource : t.TabResource2;
        t && this.lqe.SetTitleIcon(t)
    }
    uxt()
    {
        var t = this.GetText(10);
        GlobalData_1.GlobalData.IsPlayInEditor ? t.SetUIActive(!0) : t.SetUIActive(!1)
    }
    W6l(t)
    {
        this.GetText(10).SetText("DebugId: " + t)
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {
        if (!(t.length <= 0))
        {
            var i;
            e = t[0];
            if ("BackToBattleViewBtn" === e) return (i = UE.LGUIBPLibrary.GetComponentInChildren(this.GetRootActor(), UE.TsUiHomeHelper_C.StaticClass(), !1)?.GetOwner()) && (i = UE.LGUIBPLibrary.GetComponentInChildren(i, UE.UIButtonComponent.StaticClass(), !1)?.GetRootComponent()) ? [i, i] : void 0;
            if ("FirstRecommendActivityTog" !== e) return void 0 !== this.s5e ? this.s5e.GetGuideUiItemAndUiItemForShowEx(t) : void 0;
            {
                let i = void 0;
                for (let t = 0; t < this.h5e.length; t++)
                    if (this.h5e[t].LocalConfig?.IsTabEffectNotice)
                    {
                        i = this.i5e.GetItemByIndex(t);
                        this.i5e.ScrollTo(i);
                        break
                    } return i ? [i, i] : void 0
            }
        }
    }
    IsPermanentTab(t)
    {
        return t === ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID
    }
    FilterActivitiesByTabId(t, i)
    {
        const e = this.IsPermanentTab(i);
        return t.filter(t => e ? 1 === t.TimeType : 0 === t.TimeType && t.LocalConfig?.FilterTabType === i)
    }
    rAd(t, i)
    {
        this.ZPd = i.Id;
        this.IsPermanentTab(this.XPd) && (this.tAd(this.XPd, !1), ModelManager_1.ModelManager.ActivityModel?.SetActivityPermanentFilterId(this.ZPd))
    }
    oAd()
    {
        var i = ConfigManager_1.ConfigManager.ActivityConfig.GetAllActivityPermanentFilter();
        if (i)
        {
            var e = this.yvt?.find(t => t.Id === ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID);
            s = [i.find(t => t.Id === ActivityCommonDefine_1.ACTIVITY_FILTER_ALL_ID)];
            if (e)
            {
                var n = new Set(e.Activities?.map(t => t.LocalConfig.PermanentFilterType) ?? []);
                for (const r of i) r.Id !== ActivityCommonDefine_1.ACTIVITY_FILTER_ALL_ID && n.has(r.Id) && s.push(r)
            }
            let t = s.findIndex(t => t.Id === this.ZPd); -
            1 === t && (t = 0);
            this.JPd.InitScroll(s; t =>
            {
                return new LguiUtil_1.TableTextArgNew(t.FilterName)
            }, t)
        }
    }
}
exports.CommonActivityView = CommonActivityView;
//# sourceMappingURL=CommonActivityView.js.map
