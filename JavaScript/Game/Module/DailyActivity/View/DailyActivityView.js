"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DailyActivityView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    UiLayerType_1 = require("../../../Ui/Define/UiLayerType"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiModel_1 = require("../../../Ui/UiModel"),
    CommonRewardPopup_1 = require("../../Common/CommonRewardPopup"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    HotKeyComponentUtil_1 = require("../../UiNavigation/UIComponent/HotKeyComponentUtil"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    WeeklyChallengeItem_1 = require("../../WeeklyChallenge/View/WeeklyChallengeItem"),
    WeeklyChallengeController_1 = require("../../WeeklyChallenge/WeeklyChallengeController"),
    WeeklyChallengeDefine_1 = require("../../WeeklyChallenge/WeeklyChallengeDefine"),
    DailyActivityController_1 = require("../DailyActivityController"),
    DailyActivityDefine_1 = require("../DailyActivityDefine"),
    DailyActivityTaskItem_1 = require("../DailyActivityTask/DailyActivityTaskItem"),
    RewardPanelAdapter_1 = require("../RewardPanelAdapter"),
    DailyActivityMainTabItem_1 = require("./DailyActivityMainTabItem"),
    DailyActivityRewardPanel_1 = require("./DailyActivityRewardPanel");
class DailyActivityView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.M2t = void 0, this.qkt = void 0, this.oWp = void 0, this.nWp = void 0, this
            .S2t = void 0, this.y2t = void 0, this.l8e = void 0, this.I2t = 0, this.sWp = void 0, this.aWp =
            void 0, this.hWp = void 0, this.lWp = 1, this._Wp = new RewardPanelAdapter_1
            .DailyActivityRewardAdapter, this.uWp = new RewardPanelAdapter_1.WeeklyActivityRewardAdapter, this
            .x2t = e => {
                this.S2t.Refresh(e)
            }, this.T2t = () => {
                var e;
                "AdventureGuideView" === UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Normal)
                    ?.Info?.Name && (e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(122), ControllerHolder_1
                        .ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
            }, this.cWp = e => {
                e !== this.lWp && (this.sWp?.SelectGridProxyByKey(e), this.dWp(e))
            }, this.mWp = () => {
                var e = new DailyActivityMainTabItem_1.DailyActivityMainTabItem;
                return e.OnToggleCallBack = this.cWp, e
            }, this.L2t = () => {
                this.gWp(), this.fWp(), this.oWp.Init(), 1 === this.lWp && this.J90(1), this.CWp()
            }, this.pWp = () => {
                this.gWp()
            }, this.vWp = e => {
                this.yWp(), this.CWp()
            }, this.z90 = () => {
                this.CWp()
            }, this.SWp = () => {
                var e = new DailyActivityTaskItem_1.DailyActivityTaskItem;
                return e.SetClickReceiveCb(() => {
                    this.MWp()
                }), e
            }, this.EWp = () => new WeeklyChallengeItem_1.WeeklyChallengeItem, this.IWp = () => {
                this.TWp(), 2 === this.lWp && (this.nWp.Init(), this.J90(2)), this.CWp()
            }, this.RWp = () => {
                var e;
                2 === this.lWp && (e = ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyCurrentScore, this
                    .GetText(9)
                    .SetText(e.toString()), this.nWp.RefreshProgressBarDynamic(e))
            }, this.LWp = () => {
                this.CWp(), 2 === this.lWp && this.nWp.Init()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIItem],
            [7, UE.UILoopScrollViewComponent],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIText],
            [11, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIText],
            [16, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.oWp = new DailyActivityRewardPanel_1.DailyActivityRewardPanel, this.oWp.DataAdapter = this._Wp,
            await this.oWp.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner()), this.nWp = new DailyActivityRewardPanel_1.DailyActivityRewardPanel, this.nWp
            .DataAdapter = this.uWp, await this.nWp.CreateThenShowByActorAsync(this.GetItem(11)
                .GetOwner())
    }
    OnStart() {
        this.M2t = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(1)
            .GetOwner(), this.SWp), this.sWp = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(
            5), this.mWp, this.GetItem(6)
            .GetOwner()), this.aWp = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(7),
            this.GetItem(8)
            .GetOwner(), this.EWp, !0), this.l8e = new LevelSequencePlayer_1.LevelSequencePlayer(this
            .RootItem), this.S2t = new CommonRewardPopup_1.CommonRewardPopup(this.RootItem)
    }
    OnBeforeDestroy() {
        this.oWp.Destroy(), this.oWp = void 0, this.nWp.Destroy(), this.nWp = void 0, this.l8e?.Clear(), this
            .l8e = void 0, this.S2t && (this.S2t = void 0), this.qkt = [], this.hWp = []
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DailyActivityRefresh, this.L2t), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.DailyActivityTaskUpdate, this.pWp), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.DailyActivityValueChange, this.vWp), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.DailyActivityRewardTake, this.z90), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.DailyUpdateNotify, this.T2t), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.WeeklyChallengeRefresh, this.IWp), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WeeklyChallengeScoreChanged, this.RWp), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WeeklyChallengeRewardStateChanged, this.LWp), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.RefreshActivityRewardPopUp, this.x2t)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DailyActivityRefresh, this.L2t), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.DailyActivityTaskUpdate, this.pWp), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.DailyActivityValueChange, this.vWp), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.DailyActivityRewardTake, this.z90), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.DailyUpdateNotify, this.T2t), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.WeeklyChallengeRefresh, this.IWp), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.WeeklyChallengeScoreChanged, this.RWp), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.WeeklyChallengeRewardStateChanged, this.LWp), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.RefreshActivityRewardPopUp, this.x2t)
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AdventureHelpBtn, DailyActivityDefine_1
            .DAILY_ACTIVITY_HELP), this.wWp(), this.yiv(), this.bWp(!0), this.l8e?.PlayLevelSequenceByName(
            "Start"), HotKeyComponentUtil_1.HotKeyComponentUtil.SetupComponents(this.RootItem,
            "RewardTakeDataCallback", () => (2 === this.lWp ? ModelManager_1.ModelManager
                .WeeklyChallengeModel : ModelManager_1.ModelManager.DailyActivityModel)
            .GetLastNotTaken())
    }
    async OnBeforeShowAsyncImplement() {
        await DailyActivityController_1.DailyActivityController.RequestDailyActivityData(),
            await WeeklyChallengeController_1.WeeklyChallengeController.RequestWeeklyFrameworkInfo(), await this
            .PWp(), await this.UWp(), await this.kWp(), this.Jm0()
    }
    OnBeforeHide() {
        this.S2t.SetActive(!1)
    }
    OnTickUiTabViewBase(e) {
        this.oWp.OnTickRefresh(e), this.nWp.OnTickRefresh(e), this.bWp(), this.yiv()
    }
    yiv() {
        this.GetItem(16)
            ?.SetUIActive(1 === this.lWp && ModelManager_1.ModelManager.DailyActivityModel
                .IsUnionExpDoubleBonusActive())
    }
    bWp(t = !1) {
        var a = 2 === this.lWp ? ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyEndTime : ModelManager_1
            .ModelManager.DailyActivityModel.DayEndTime;
        if (0 === a && "" !== this.y2t) this.y2t = "";
        else {
            var s, n = TimeUtil_1.TimeUtil.GetServerTime(),
                a = Math.max(a - n, 0);
            let e = "",
                i = "";
            a = (i = a <= TimeUtil_1.TimeUtil.Minute ? "Text_RefreshText_Text01" : (n = a >= CommonDefine_1
                .SECOND_PER_DAY ? 3 : a >= CommonDefine_1.SECOND_PER_HOUR ? 2 : 1, s = a >=
                CommonDefine_1.SECOND_PER_DAY ? 2 : a >= CommonDefine_1.SECOND_PER_HOUR ? 1 : 0, e =
                TimeUtil_1.TimeUtil.GetCountDownDataFormat2(a, n, s)
                .CountDownText ?? "", "Text_RefreshText_Text")) + "_" + e;
            this.y2t === a && !t || (this.y2t = a), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), i, e)
        }
    }
    AWp() {
        var e, i = [];
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10023005) && (e = 0 < (e = ModelManager_1
                    .ModelManager.DailyActivityModel.DailyActivityGoalMap)
                .size && [...e.values()].every(e => 3 === e.State), i.push({
                    TabType: 1,
                    IsFinished: e
                })), ModelManager_1.ModelManager.FunctionModel.IsOpen(10155) && 0 !== ModelManager_1
            .ModelManager.WeeklyChallengeModel.WeeklyConfigId && (e = 0 < (e = ModelManager_1.ModelManager
                    .WeeklyChallengeModel.WeeklyGoalMap)
                .size && [...e.values()].every(e => 3 === e.State), i.push({
                    TabType: 2,
                    IsFinished: e
                })), i
    }
    CWp() {
        this.sWp?.RefreshByDataDirectlySync(this.AWp())
    }
    async PWp() {
        var e = this.AWp(),
            i = (await this.sWp.RefreshByDataAsync(e, !1), this.ExtraParams),
            i = (void 0 !== i?.OpenParam && (this.lWp = i.OpenParam, i.OpenParam = void 0), e.map(e => e
                .TabType)),
            e = i.includes(this.lWp) ? this.lWp : i[0] ?? 1;
        this.sWp.SelectGridProxyByKey(e), this.dWp(e)
    }
    dWp(e) {
        this.lWp = e, this.J90(e);
        e = 1 === e;
        this.GetItem(12)
            ?.SetUIActive(e), this.GetItem(13)
            ?.SetUIActive(!e), e ? void 0 !== this.qkt && this.Jm0() : (this.DWp(), this.TWp()), this.bWp(!0),
            this.yiv()
    }
    J90(e) {
        var i = 1 === e ? ModelManager_1.ModelManager.DailyActivityModel.DayEndTime : ModelManager_1
            .ModelManager.WeeklyChallengeModel.WeeklyEndTime;
        i <= 0 || (ModelManager_1.ModelManager.DailyActivityModel.GetFirstOpenTabTime(e) ?? 0) !== i && (
            ModelManager_1.ModelManager.DailyActivityModel.SetFirstOpenTabTime(e, i), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.DailyActivityMainTabOpened, e))
    }
    Jm0() {
        this.GetLoopScrollViewComponent(0)
            .Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass())
            ?.Play()
    }
    gWp() {
        var e = new UiAsyncTask_1.UiAsyncTask("Refresh", async () => {
            await this.UWp()
        });
        this.RunAsyncTask(e)
    }
    async UWp() {
        this.qkt = ModelManager_1.ModelManager.DailyActivityModel.DailyActivityTaskList, await this.M2t
            .RefreshByDataAsync(this.qkt, !1, !0)
    }
    MWp() {
        var e = new UiAsyncTask_1.UiAsyncTask("Refresh", async () => {
            await this.xWp()
        });
        this.RunAsyncTask(e)
    }
    async xWp() {
        var i = [],
            t = [];
        for (let e = 0; e < this.qkt.length; e++) {
            var a = this.qkt[e];
            1 === a.TaskState && (i.push(e), t.push(a.TaskId))
        }
        if (void 0 !== t && 0 !== t.length) {
            UiLayer_1.UiLayer.SetShowMaskLayer("DailyActivityView.TaskReward", !0);
            try {
                if (await DailyActivityController_1.DailyActivityController.RequestDailyActivityTaskRewardAsync(
                        t)) {
                    var e = [];
                    for (const h of i) {
                        var s = this.M2t.UnsafeGetGridProxy(h);
                        s && e.push(s.PlayRewardAnimAsync())
                    }
                    await Promise.all(e);
                    var n = [];
                    for (const o of i) {
                        var r = this.qkt[o];
                        n.push(r)
                    }
                    await this.UWp()
                }
            } finally {
                UiLayer_1.UiLayer.SetShowMaskLayer("DailyActivityView.TaskReward", !1)
            }
        }
    }
    wWp() {
        this.GetText(3)
            .SetText("0"), this.I2t = ModelManager_1.ModelManager.DailyActivityModel.ActivityValue, this
            .GetText(2)
            .SetText(this.I2t.toString()), this.oWp.Init()
    }
    fWp() {
        var e = ModelManager_1.ModelManager.DailyActivityModel.ActivityValue;
        return this.GetText(2)
            .SetText(e.toString()), e > this.I2t && (this.UiViewSequence.HasSequenceNameInPlaying("Refresh") ?
                this.UiViewSequence.ReplaySequence("Refresh") : this.UiViewSequence.PlaySequence("Refresh")),
            this.I2t = e
    }
    yWp() {
        var e = this.fWp();
        this.oWp.RefreshProgressBarDynamic(e)
    }
    DWp() {
        this.GetText(10)
            .SetText("0");
        var e = ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyCurrentScore;
        this.GetText(9)
            .SetText(e.toString()), this.nWp.Init()
    }
    BWp() {
        var i = [];
        for (const t of ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyPlayIds ?? []) {
            var e = ConfigManager_1.ConfigManager.WeeklyChallengeConfig.GetPlayConfigById(t);
            e && (e = (e = e.UnlockCondition) <= 0 || ControllerHolder_1.ControllerHolder.LevelGeneralController
                .CheckCondition(e.toString(), void 0), i.push({
                    ConfigId: t,
                    IsUnlocked: e
                }))
        }
        if (i.sort((e, i) => {
                var t = ConfigManager_1.ConfigManager.WeeklyChallengeConfig.GetPlayConfigById(e.ConfigId),
                    t = (ConfigManager_1.ConfigManager.WeeklyChallengeConfig.GetPlayConfigById(i.ConfigId)
                        ?.Sort ?? 0) - (t?.Sort ?? 0);
                return 0 != t ? t : i.ConfigId - e.ConfigId
            }), i.length < WeeklyChallengeDefine_1.MIN_SHOW_ITEM_COUNT)
            for (let e = i.length; e < WeeklyChallengeDefine_1.MIN_SHOW_ITEM_COUNT; e++) i.push({
                ConfigId: 0,
                IsUnlocked: !1
            });
        return i
    }
    TWp() {
        var e = new UiAsyncTask_1.UiAsyncTask("RefreshWeekly", async () => {
            await this.kWp()
        });
        this.RunAsyncTask(e)
    }
    async kWp() {
        this.aWp && (this.hWp = this.BWp(), await this.aWp.RefreshByDataAsync(this.hWp, !1, !0))
    }
    j30(e) {
        if (this.sWp) {
            e = this.sWp.GetLayoutItemByIndex(e);
            if (e) return e.GetRootItem()
        }
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (2 <= e.length) {
            var i = String(e[0]),
                t = Number(e[1]);
            if ("Task" === i) {
                var a = this.M2t.GetGridByDisplayIndex(t);
                if (a) return [a, a]
            } else if ("Gift" === i) {
                var a = this.oWp.GetRewardItemByIndex(t);
                if (a) return [a, a]
            } else if ("ActivityMainTab" === i) return (a = this.j30(t)) ? [a, a] : void 0
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 53, "聚焦引导extraParam项配置有误", ["configParams", e])
    }
}
exports.DailyActivityView = DailyActivityView;
//# sourceMappingURL=DailyActivityView.js.map
