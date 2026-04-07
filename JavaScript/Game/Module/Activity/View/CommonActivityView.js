"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonActivityView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../Core/Common/Info"),
    Lru_1 = require("../../../../Core/Container/Lru"),
    Macro_1 = require("../../../../Core/Preprocessor/Macro"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    GameSettingsDeviceRender_1 = require("../../../GameSettings/GameSettingsDeviceRender"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    CommonDropDown_1 = require("../../Common/DropDown/CommonDropDown"),
    OneTextDropDownItem_1 = require("../../Common/DropDown/Item/OneText/OneTextDropDownItem"),
    OneTextTitleItem_1 = require("../../Common/DropDown/Item/OneText/OneTextTitleItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    HelpController_1 = require("../../Help/HelpController"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    DynScrollView_1 = require("../../Util/ScrollView/DynScrollView"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    ActivityCommonDefine_1 = require("../ActivityCommonDefine"),
    ActivityDefine_1 = require("../ActivityDefine"),
    ActivityManager_1 = require("../ActivityManager"),
    ActivityPageSelectContent_1 = require("./SubView/ActivityPageSelectContent"),
    ActivitySwitchToggle_1 = require("./SubView/ActivitySwitchToggle"),
    ActivityTipsButton_1 = require("./SubView/ActivityTipsButton");
class CommonActivityView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Dvt = !0, this.e5e = !0, this.lqe = void 0, this.t5e = 0, this.H41 = void 0, this.bel = void 0, this.i5e = void 0, this.XPd = void 0, this.qel = new Map, this.YPd = void 0, this.zPd = void 0, this.yvt = void 0, this.JPd = void 0, this.ZPd = ActivityCommonDefine_1.ACTIVITY_FILTER_ALL_ID, this.wLm = !1, this.s5e = void 0, this.xpm = void 0, this.SPe = void 0, this.h5e = [], this.Nel = new Map, this.PRn = [], this.FY_ = [void 0, void 0], this.XY_ = [void 0, void 0], this.eAd = (i, t, e) => {
            var s = new ActivitySwitchToggle_1.ActivitySwitchToggle;
            return s.InitData(i), s.SetOnToggleClicked(this.c5e), s
        }, this.tym = i => {
            return ActivityManager_1.ActivityManager.GetActivityController(i.Type).CreateSubPageComponent(i)
        }, this.Bpm = i => {
            i.IsShowOrShowing && i.Hide(), i.Destroy()
        }, this.NY_ = () => {
            this.FY_[0] && this.i5e.ScrollTo(this.FY_[0])
        }, this.VY_ = () => {
            this.FY_[1] && this.i5e.ScrollTo(this.FY_[1])
        }, this._5e = () => {
            this.u5e(!0)
        }, this.XOe = () => {
            HelpController_1.HelpController.OpenHelpById(this.t5e)
        }, this.$Oe = () => {
            this.CloseMe()
        }, this.c5e = (i, t, e) => {
            i.Id === this.XPd ? this.zPd?.SetToggleStateForce(1, !1) : 1 === e && (i.TextId && this.lqe?.SetTitleLocalText(i.TextId), this.zPd?.SetToggleStateForce(0, !1), this.zPd = t, this.tAd(i.Id))
        }, this.C5e = () => {
            var i = new ActivityPageSelectContent_1.ActivityPageSelectContent;
            return i.BindCanToggleExecuteChange(this.A5e), i.BindToggleClick(this.Bke), i
        }, this.A5e = (i, t) => !0, this.Bke = (i, t) => {
            t && this.Gel(i, !0)
        }, this.jY_ = i => {
            this.BNe(i), this.HY_(), this.mrg(i)
        }, this.$Y_ = () => {
            var i, t = this.FY_;
            t[0] && t[1] ? (i = this.i5e.IsItemInViewport(t[0], ActivityCommonDefine_1.REDDOT_TOLERANCE), t = this.i5e.IsItemInViewport(t[1], ActivityCommonDefine_1.REDDOT_TOLERANCE), this.XY_[0].SetUIActive(1 === i), this.XY_[1].SetUIActive(2 === t)) : (this.XY_[0].SetUIActive(!1), this.XY_[1].SetUIActive(!1))
        }, this.CLn = i => {
            i.length <= 0 || (this.lqe.SetCurrencyItemVisible(!0), this.lqe.SetCurrencyItemList(i).catch(() => {}))
        }, this.cMl = i => {
            this.UiBlurBehaviour?.ChangeNeedBlurState(i)
        }, this.p5e = t => {
            if (t) {
                t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(t);
                if (t && t.CheckIfInShowTime()) {
                    let i = void 0;
                    i = 0 === t.TimeType ? t.LocalConfig.FilterTabType : ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID, this.qel.set(i, t.Id), i !== this.XPd ? this.iAd(i, !0) : this.v5e(this.XPd, !0)
                }
            }
        }, this.M5e = i => {
            this.k4e === i && this.s5e?.RefreshView()
        }, this.OnActivityUpdate = () => {
            var i = () => {
                    UiManager_1.UiManager.ResetToBattleView()
                },
                t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(115);
            t.FunctionMap.set(1, i), t.FunctionMap.set(0, i), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        }, this.E5e = i => {
            this.s5e?.PlaySubViewSequence(i)
        }, this.u5e = (i, t = 0, e) => {
            this.PRn = ActivityCommonDefine_1.activityViewStateSequence[t], i !== this.e5e && (this.e5e = i, this.UiViewSequence.PlaySequence(i ? this.PRn[0] : this.PRn[1], e), this.s5e?.OnCommonViewStateChange(i)), this.RefreshTabIcon()
        }
    }
    get k4e() {
        var i = this.XPd ?? this.yvt?.at(0)?.Id;
        return void 0 === i ? 0 : this.qel.get(i) ?? 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIButtonComponent],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIDynScrollViewComponent],
            [16, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this._5e],
            [11, this.NY_],
            [12, this.VY_]
        ]
    }
    OnAddEventListener() {
        this.S5e(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityViewChange, this.p5e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityViewRefreshCurrent, this.M5e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.OnActivityUpdate), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityOpen, this.OnActivityUpdate), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlaySequenceEventByStringParam, this.E5e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SetActivityViewState, this.u5e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SetActivityViewCurrency, this.CLn), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeActivityViewNeedBlurState, this.cMl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.jY_)
    }
    OnRemoveEventListener() {
        this.y5e(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityViewChange, this.p5e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityViewRefreshCurrent, this.M5e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.OnActivityUpdate), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityOpen, this.OnActivityUpdate), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlaySequenceEventByStringParam, this.E5e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SetActivityViewState, this.u5e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SetActivityViewCurrency, this.CLn), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeActivityViewNeedBlurState, this.cMl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.jY_)
    }
    async OnBeforeStartAsync() {
        ControllerHolder_1.ControllerHolder.ActivityController.EnableRefreshTimer(TimeUtil_1.TimeUtil.InverseMillisecond), this.I5e();
        var i = Info_1.Info.IsLowMemoryDevice ? ActivityDefine_1.LOW_MEMORY_CACHE_VIEW_COUNT : ActivityDefine_1.NORMAL_MEMORY_CACHE_VIEW_COUNT;
        this.xpm = new Lru_1.Lru(i, this.tym, this.Bpm), await this.T5e()
    }
    bvt() {
        var i = [],
            t = this._NC();
        if (t) {
            var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentShowingActivities();
            for (const r of t) {
                var s, n = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityFilter(r);
                n && 0 !== (s = this.FilterActivitiesByTabId(e, n.Id)).length && (0 < i.length && n.Id === ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID && i.push({
                    IsLineType: !0
                }), i.push({
                    Id: n.Id,
                    TextId: n.FilterName,
                    IsLineType: !1,
                    IconPath: n.FilterIcon,
                    Activities: s
                }))
            }
            this.yvt = i, this.YPd.RefreshByData(this.yvt)
        }
    }
    _NC() {
        var i = ConfigManager_1.ConfigManager.ActivityConfig.GetAllActivityFilter();
        if (i) {
            var t = [];
            for (const s of i) {
                var e = {
                    Id: s.Id,
                    SortId: s.SortId
                };
                t.push(e)
            }
            return t.sort((i, t) => i.SortId - t.SortId), t.map(i => i.Id)
        }
    }
    I5e() {
        var i = this.GetScrollViewWithScrollbar(1);
        this.i5e = new GenericScrollViewNew_1.GenericScrollViewNew(i, this.C5e)
    }
    async T5e() {
        var i = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetHelpCallBack(this.XOe), this.lqe.SetCloseCallBack(this.$Oe), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.bel = new ActivityTipsButton_1.ActivityTipsButton, i.push(this.bel.CreateByActorAsync(this.GetItem(7).GetOwner())), this.YPd = new DynScrollView_1.DynamicScrollView(this.GetUIDynScrollViewComponent(15), this.GetItem(16), new ActivitySwitchToggle_1.ActivitySwitchToggleDynamicItem, this.eAd), i.push(this.YPd.Init()), this.JPd = new CommonDropDown_1.CommonDropDown(this.GetItem(14), i => new OneTextDropDownItem_1.OneTextDropDownItem(i), i => new OneTextTitleItem_1.OneTextTitleItem(i)), this.JPd.SetOnSelectCall(this.rAd.bind(this)), this.JPd.SetShowType(0), i.push(this.JPd.Init()), await Promise.all(i)
    }
    OnStart() {
        var [i, , t] = this.OpenParam ?? [4, 0, void 0];
        this.H41 = t, ModelManager_1.ModelManager.ActivityModel.SendActivityViewOpenLogData(i), this.PRn = ActivityCommonDefine_1.activityViewStateSequence[0], this.lqe.SetTitleLocalText("Activity_Title"), this.uxt(), this.bvt()
    }
    OnBeforeShow() {
        if (void 0 === this.XPd) {
            var [, t] = this.OpenParam ?? [4, 0, void 0];
            let i = void 0;
            var e = [];
            for (const s of this.yvt)
                if (!s.IsLineType)
                    for (const n of s.Activities) e.push(n.Id), n.Id === t && (i = s.Id);
            if (void 0 === (i = i ?? this.yvt?.at(0)?.Id)) return;
            ModelManager_1.ModelManager.ActivityModel.GetDebugPermanentFilterVisible() && (i !== ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID && (this.ZPd = ModelManager_1.ModelManager.ActivityModel.GetActivityPermanentFilterId()), this.oAd()), this.BindRedDotIds(e), this.XY_[0] = this.GetButton(11).RootUIComp, this.XY_[1] = this.GetButton(12).RootUIComp, this.qel.set(i, t), this.iAd(i, !0)
        }
        for (const i of this.h5e)
            if (!i.CheckIfInShowTime()) return void ControllerHolder_1.ControllerHolder.ActivityController.RequestActivityData().finally(() => {
                this.OnActivityUpdate()
            });
        this.BNe(), this.HY_(), this.Dvt || this.Uog(), this.i5e.BindScrollValueChange(this.$Y_), this.s5e?.RefreshView(), GameSettingsDeviceRender_1.GameSettingsDeviceRender.TemporaryDisableFrameGeneration("CommonActivityView"), this.Dvt = !1
    }
    async OnBeforeHideAsync() {
        await this.s5e?.BeforeHideSelfAsync(), GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelTemporaryDisableFrameGeneration("CommonActivityView")
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.ActivityController.DisableRefreshTimer(), this.i5e.UnBindScrollValueChange(), this.YPd && (this.YPd.ClearChildren(), this.YPd = void 0)
    }
    OnAfterDestroy() {
        this.s5e?.Destroy(), this.xpm.Clear()
    }
    tAd(i, t = !0) {
        this.XPd = i, ModelManager_1.ModelManager.ActivityModel.GetDebugPermanentFilterVisible() ? this.GetItem(13)?.SetUIActive(i === ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID) : this.GetItem(13)?.SetUIActive(!1), this.GetItem(8).SetUIActive(!1), this.GetItem(9).SetUIActive(!1), this.XY_[0]?.SetUIActive(!1), this.XY_[1]?.SetUIActive(!1), this.wLm = !0, this.v5e(i, !1).finally(() => {
            this.SPe.PlayLevelSequenceByName(t ? "SwitchModel" : "SwitchList", !0), this.GetItem(8).SetUIActive(!0), this.GetItem(9).SetUIActive(!0), this.HY_(), TimerSystem_1.GameplayTimerSystem.Delay(() => {
                this.wLm = !1, this.HY_(), this.$Y_()
            }, 100)
        })
    }
    iAd(t, i) {
        var e = this.yvt?.findIndex(i => i.Id === t);
        void 0 !== e && -1 !== e && (e = this.YPd?.GetScrollItemFromIndex(e)) && e.OnSelected(i)
    }
    async Gel(i, t) {
        i.Id !== this.k4e && this.i5e.GetScrollItemByKey(this.k4e)?.SetToggleState(!1, !1), this.qel.set(this.XPd, i.Id), i.NeedSelfControlFirstRedPoint() || ControllerHolder_1.ControllerHolder.ActivityController.RequestReadActivity(i), await this.f5e(t)
    }
    S5e() {}
    y5e() {}
    BindRedDotIds(i) {
        for (const t of i) this.BNe(t)
    }
    BNe(i) {
        if (i) {
            var t = ModelManager_1.ModelManager.ActivityModel.GetActivityRedDotState(i);
            this.Nel.set(i, t)
        } else
            for (const s of this.h5e) {
                var e = ModelManager_1.ModelManager.ActivityModel.GetActivityRedDotState(s.Id);
                this.Nel.set(s.Id, e)
            }
    }
    HY_() {
        if (this.wLm) this.FY_ = [void 0, void 0];
        else {
            var t = [];
            for (let i = 0; i < this.h5e.length; i++) {
                var e = this.h5e[i].Id;
                this.Nel.get(e) && t.push(i)
            }
            this.FY_ = t.length <= 0 ? [void 0, void 0] : [this.i5e.GetItemByIndex(t[0]), this.i5e.GetItemByIndex(t[t.length - 1])]
        }
    }
    mrg(i) {
        i = this.i5e.GetGenericLayout()?.GetLayoutItemByKey(i);
        i && i.RefreshBubbleAndCheckTimer()
    }
    Uog() {
        var i = this.i5e.GetGenericLayout()?.GetLayoutItemList();
        if (i)
            for (const t of i) t.RefreshBubbleAndCheckTimer()
    }
    async v5e(i, t) {
        var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentShowingActivities(),
            s = (this.h5e = this.FilterActivitiesByTabId(e, i), this.IsPermanentTab(i) && this.ZPd !== ActivityCommonDefine_1.ACTIVITY_FILTER_ALL_ID && (this.h5e = this.h5e.filter(i => i.LocalConfig.PermanentFilterType === this.ZPd)), new LogReportDefine_1.OnClickActivityCategorytab);
        1 === i ? s.i_type = 1 : 3 === i ? s.i_type = 2 : i === ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID && (s.i_type = 3), s.o_content = [];
        for (const r of this.h5e) s.o_content.push(new ActivityDefine_1.ActivityLogReportInfo(r.Id, Number(r.Type)));
        ControllerHolder_1.ControllerHolder.LogReportController.LogReport(s), await this.i5e.RefreshByDataAsync(this.h5e);
        let n = 0;
        for (let i = 0; i < this.h5e.length; i++)
            if (this.k4e === this.h5e[i].Id) {
                n = i;
                break
            } e = this.i5e.GetScrollItemByIndex(n);
        e && (this.i5e.LateScrollTo(e.GetRootItem()), e.SetToggleState(!0, !1), await this.Gel(this.h5e[n], t))
    }
    async f5e(i) {
        var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.k4e);
        this.D5e(t), await this.R5e(t, i)
    }
    D5e(i) {
        this.t5e = i.GetHelpId(), this.lqe.SetHelpBtnActive(0 !== this.t5e), this.bel.SetActive(i.LocalConfig.ShowPermanentTips);
        i = i.LocalConfig.HideTabSidebar;
        this.GetScrollViewWithScrollbar(1).RootUIComp?.SetUIActive(!i), this.RefreshTabIcon()
    }
    async WNe(i) {
        const t = new CustomPromise_1.CustomPromise;
        var e = this.GetTexture(5),
            i = (e.SetUIActive(!1), i.BgTexturePath);
        this.SetTextureByPath(i, e, void 0, () => {
            t.SetResult()
        }), await t.Promise
    }
    async R5e(i, t) {
        let e = this.xpm.Get(i);
        if (!e) {
            if (!(e = this.xpm.Create(i))) return;
            var s = ActivityManager_1.ActivityManager.GetActivityController(i.Type),
                n = this.GetItem(3),
                s = s.GetActivityResource(i);
            this.H41 && (e.SetOpenParam(this.H41), this.H41 = void 0), e.SetData(i), await e.CreateByPathAsync(s, n)
        }
        this.k4e === i.Id && (await this.WNe(i), this.s5e && (this.s5e.SetActive(!1), this.xpm.Put(this.s5e)), this.lqe.SetCurrencyItemVisible(!1), this.s5e = e, await this.s5e.BeforeShowSelfAsync(), this.s5e.RefreshView(), this.GetTexture(5).SetUIActive(!0), this.s5e.SetActive(!0), t && (this.UiViewSequence.HasSequenceNameInPlaying("Switch") ? this.UiViewSequence.ReplaySequence("Switch") : this.UiViewSequence.PlaySequence("Switch")), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSelectActivityAndSubViewReady, this.k4e))
    }
    RefreshTabIcon() {
        var i = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.k4e).LocalConfig,
            i = this.e5e ? i.TabResource : i.TabResource2;
        i && this.lqe.SetTitleIcon(i)
    }
    uxt() {
        var i = this.GetText(10);
        GlobalData_1.GlobalData.IsPlayInEditor ? i.SetUIActive(!0) : i.SetUIActive(!1)
    }
    W6l(i) {
        this.GetText(10).SetText("DebugId: " + i)
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        if (!(i.length <= 0)) {
            var t, e = i[0];
            if ("BackToBattleViewBtn" === e) return (t = UE.LGUIBPLibrary.GetComponentInChildren(this.GetRootActor(), UE.TsUiHomeHelper_C.StaticClass(), !1)?.GetOwner()) && (t = UE.LGUIBPLibrary.GetComponentInChildren(t, UE.UIButtonComponent.StaticClass(), !1)?.GetRootComponent()) ? [t, t] : void 0;
            if ("FirstRecommendActivityTog" !== e) return void 0 !== this.s5e ? this.s5e.GetGuideUiItemAndUiItemForShowEx(i) : void 0;
            {
                let t = void 0;
                for (let i = 0; i < this.h5e.length; i++)
                    if (this.h5e[i].LocalConfig?.IsTabEffectNotice) {
                        t = this.i5e.GetItemByIndex(i), this.i5e.ScrollTo(t);
                        break
                    } return t ? [t, t] : void 0
            }
        }
    }
    IsPermanentTab(i) {
        return i === ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID
    }
    FilterActivitiesByTabId(i, t) {
        const e = this.IsPermanentTab(t);
        return i.filter(i => !(i.Type && ActivityDefine_1.hideActivityTypeList.includes(i.Type) || (e ? 1 !== i.TimeType : 0 !== i.TimeType || i.LocalConfig?.FilterTabType !== t)))
    }
    rAd(i, t) {
        this.ZPd = t.Id, this.IsPermanentTab(this.XPd) && (this.tAd(this.XPd, !1), ModelManager_1.ModelManager.ActivityModel?.SetActivityPermanentFilterId(this.ZPd))
    }
    oAd() {
        var t = ConfigManager_1.ConfigManager.ActivityConfig.GetAllActivityPermanentFilter();
        if (t) {
            var e = this.yvt?.find(i => i.Id === ActivityCommonDefine_1.ACTIVITY_PERMANENT_TAB_ID),
                s = [t.find(i => i.Id === ActivityCommonDefine_1.ACTIVITY_FILTER_ALL_ID)];
            if (e) {
                var n = new Set(e.Activities?.map(i => i.LocalConfig.PermanentFilterType) ?? []);
                for (const r of t) r.Id !== ActivityCommonDefine_1.ACTIVITY_FILTER_ALL_ID && n.has(r.Id) && s.push(r)
            }
            let i = s.findIndex(i => i.Id === this.ZPd); - 1 === i && (i = 0), this.JPd.InitScroll(s, i => {
                return new LguiUtil_1.TableTextArgNew(i.FilterName)
            }, i)
        }
    }
}
exports.CommonActivityView = CommonActivityView;
//# sourceMappingURL=CommonActivityView.js.map