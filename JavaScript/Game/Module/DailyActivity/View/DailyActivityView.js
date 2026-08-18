"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DailyActivityView = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask");
UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase");
UiLayerType_1 = require("../../../Ui/Define/UiLayerType");
UiLayer_1 = require("../../../Ui/UiLayer");
UiModel_1 = require("../../../Ui/UiModel");
CommonRewardPopup_1 = require("../../Common/CommonRewardPopup");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
HotKeyComponentUtil_1 = require("../../UiNavigation/UIComponent/HotKeyComponentUtil");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView");
WeeklyChallengeItem_1 = require("../../WeeklyChallenge/View/WeeklyChallengeItem");
WeeklyChallengeController_1 = require("../../WeeklyChallenge/WeeklyChallengeController");
WeeklyChallengeDefine_1 = require("../../WeeklyChallenge/WeeklyChallengeDefine");
DailyActivityController_1 = require("../DailyActivityController");
DailyActivityDefine_1 = require("../DailyActivityDefine");
DailyActivityTaskItem_1 = require("../DailyActivityTask/DailyActivityTaskItem");
RewardPanelAdapter_1 = require("../RewardPanelAdapter");
DailyActivityMainTabItem_1 = require("./DailyActivityMainTabItem");
DailyActivityRewardPanel_1 = require("./DailyActivityRewardPanel");
class DailyActivityView extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.M2t = void 0;
        this.qkt = void 0;
        this.lWp = void 0;
        this._Wp = void 0;
        this.S2t = void 0;
        this.y2t = void 0;
        this.l8e = void 0;
        this.I2t = 0;
        this.uWp = void 0;
        this.cWp = void 0;
        this.dWp = void 0;
        this.mWp = 1;
        this.gWp = new RewardPanelAdapter_1.DailyActivityRewardAdapter;
        this.fWp = new RewardPanelAdapter_1.WeeklyActivityRewardAdapter;
        this.x2t = e =>
        {
            this.S2t.Refresh(e)
        };
        this.T2t = () =>
        {
            var e;
            "AdventureGuideView" === UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Normal)?.Info?.Name && (e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(122), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
        };
        this.CWp = e =>
        {
            e !== this.mWp && (this.uWp?.SelectGridProxyByKey(e); this.pWp(e))
        };
        this.vWp = () =>
        {
            var e = new DailyActivityMainTabItem_1.DailyActivityMainTabItem;
            return e.OnToggleCallBack = this.CWp, e
        };
        this.L2t = () =>
        {
            this.yWp();
            this.SWp();
            this.lWp.Init();
            1 === this.mWp && this.FH0(1);
            this.MWp()
        };
        this.EWp = () =>
        {
            this.yWp()
        };
        this.IWp = e =>
        {
            this.TWp();
            this.MWp()
        };
        this.OH0 = () =>
        {
            this.MWp()
        };
        this.RWp = () =>
        {
            var e = new DailyActivityTaskItem_1.DailyActivityTaskItem;
            return e.SetClickReceiveCb(() =>
            {
                this.LWp()
            }), e
        };
        this.wWp = () => new WeeklyChallengeItem_1.WeeklyChallengeItem;
        this.bWp = () =>
        {
            this.PWp();
            2 === this.mWp && this._Wp.Init();
            this.MWp()
        };
        this.UWp = () =>
        {
            var e;
            2 === this.mWp && (e = ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyCurrentScore; this.GetText(9).SetText(e.toString()); this._Wp.RefreshProgressBarDynamic(e))
        };
        this.AWp = () =>
        {
            this.MWp();
            2 === this.mWp && this._Wp.Init()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UILoopScrollViewComponent], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIText], [4, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [5, UE.UIHorizontalLayout], [6, UE.UIItem], [7, UE.UILoopScrollViewComponent], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIText], [11, UE.UIItem], [14, UE.UIItem], [15, UE.UIText], [16, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.lWp = new DailyActivityRewardPanel_1.DailyActivityRewardPanel;
        this.lWp.DataAdapter = this.gWp, await this.lWp.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this._Wp = new DailyActivityRewardPanel_1.DailyActivityRewardPanel;
        this._Wp.DataAdapter = this.fWp, await this._Wp.CreateThenShowByActorAsync(this.GetItem(11).GetOwner())
    }
    OnStart()
    {
        this.M2t = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0); this.GetItem(1).GetOwner(); this.RWp);
        this.uWp = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5); this.vWp; this.GetItem(6).GetOwner());
        this.cWp = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(7); this.GetItem(8).GetOwner(); this.wWp, !0);
        this.l8e = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.S2t = new CommonRewardPopup_1.CommonRewardPopup(this.RootItem)
    }
    OnBeforeDestroy()
    {
        this.lWp.Destroy();
        this.lWp = void 0;
        this._Wp.Destroy();
        this._Wp = void 0;
        this.l8e?.Clear();
        this.l8e = void 0;
        this.S2t && (this.S2t = void 0);
        this.qkt = [];
        this.dWp = []
    }
    AddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DailyActivityRefresh; this.L2t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DailyActivityTaskUpdate; this.EWp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DailyActivityValueChange; this.IWp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DailyActivityRewardTake; this.OH0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DailyUpdateNotify; this.T2t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeeklyChallengeRefresh; this.bWp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeeklyChallengeScoreChanged; this.UWp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeeklyChallengeRewardStateChanged; this.AWp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshActivityRewardPopUp; this.x2t)
    }
    RemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DailyActivityRefresh; this.L2t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DailyActivityTaskUpdate; this.EWp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DailyActivityValueChange; this.IWp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DailyActivityRewardTake; this.OH0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DailyUpdateNotify; this.T2t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyChallengeRefresh; this.bWp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyChallengeScoreChanged; this.UWp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyChallengeRewardStateChanged; this.AWp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshActivityRewardPopUp; this.x2t)
    }
    OnBeforeShow()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AdventureHelpBtn, DailyActivityDefine_1.DAILY_ACTIVITY_HELP);
        this.DWp();
        this.rrv();
        this.xWp(!0);
        this.l8e?.PlayLevelSequenceByName("Start"), HotKeyComponentUtil_1.HotKeyComponentUtil.SetupComponents(this.RootItem, "RewardTakeDataCallback", () => (2 === this.mWp ? ModelManager_1.ModelManager.WeeklyChallengeModel : ModelManager_1.ModelManager.DailyActivityModel).GetLastNotTaken())
    }
    async OnBeforeShowAsyncImplement()
    {
        await DailyActivityController_1.DailyActivityController.RequestDailyActivityData(), await WeeklyChallengeController_1.WeeklyChallengeController.RequestWeeklyFrameworkInfo(), await this.BWp(), await this.kWp(), await this.NWp();
        this.ng0()
    }
    OnBeforeHide()
    {
        this.S2t.SetActive(!1)
    }
    OnTickUiTabViewBase(e)
    {
        this.lWp.OnTickRefresh(e);
        this._Wp.OnTickRefresh(e);
        this.xWp();
        this.rrv()
    }
    rrv()
    {
        this.GetItem(16)?.SetUIActive(1 === this.mWp && ModelManager_1.ModelManager.DailyActivityModel.IsUnionExpDoubleBonusActive())
    }
    xWp(t = !1)
    {
        var a = 2 === this.mWp ? ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyEndTime : ModelManager_1.ModelManager.DailyActivityModel.DayEndTime;
        if (0 === a && "" !== this.y2t) this.y2t = "";
        else
        {
            var s;
            n = TimeUtil_1.TimeUtil.GetServerTime();
            a = Math.max(a - n, 0);
            let e = "";
            i = "";
            a = (i = a <= TimeUtil_1.TimeUtil.Minute ? "Text_RefreshText_Text01" : (n = a >= CommonDefine_1.SECOND_PER_DAY ? 3 : a >= CommonDefine_1.SECOND_PER_HOUR ? 2 : 1; s = a >= CommonDefine_1.SECOND_PER_DAY ? 2 : a >= CommonDefine_1.SECOND_PER_HOUR ? 1 : 0; e = TimeUtil_1.TimeUtil.GetCountDownDataFormat2(a, n, s).CountDownText ?? "", "Text_RefreshText_Text")) + "_" + e;
            this.y2t === a && !t || (this.y2t = a), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), i, e)
        }
    }
    qWp()
    {
        var e;
        i = [];
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10023005) && (e = 0 < (e = ModelManager_1.ModelManager.DailyActivityModel.DailyActivityGoalMap).size && [...e.values()].every(e => 3 === e.State), i.push(
        {
            TabType: 1,
            IsFinished: e
        })), ModelManager_1.ModelManager.FunctionModel.IsOpen(10155) && 0 !== ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyConfigId && (e = 0 < (e = ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyGoalMap).size && [...e.values()].every(e => 3 === e.State), i.push(
        {
            TabType: 2,
            IsFinished: e
        })), i
    }
    MWp()
    {
        this.uWp?.RefreshByDataDirectlySync(this.qWp())
    }
    async BWp()
    {
        var e = this.qWp();
        i = (await this.uWp.RefreshByDataAsync(e, !1); this.ExtraParams);
        i = (void 0 !== i?.OpenParam && (this.mWp = i.OpenParam; i.OpenParam = void 0), e.map(e => e.TabType));
        e = i.includes(this.mWp) ? this.mWp : i[0] ?? 1;
        this.uWp.SelectGridProxyByKey(e);
        this.pWp(e)
    }
    pWp(e)
    {
        1 === (this.mWp = e) && this.FH0(e);
        e = 1 === e;
        this.GetItem(12)?.SetUIActive(e);
        this.GetItem(13)?.SetUIActive(!e), e ? void 0 !== this.qkt && this.ng0() : (this.GWp(); this.PWp());
        this.xWp(!0);
        this.rrv()
    }
    FH0(e)
    {
        var i = 1 === e ? ModelManager_1.ModelManager.DailyActivityModel.DayEndTime : ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyEndTime;
        i <= 0 || (ModelManager_1.ModelManager.DailyActivityModel.GetFirstOpenTabTime(e) ?? 0) !== i && (ModelManager_1.ModelManager.DailyActivityModel.SetFirstOpenTabTime(e, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DailyActivityMainTabOpened, e))
    }
    ng0()
    {
        this.GetLoopScrollViewComponent(0).Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass())?.Play()
    }
    yWp()
    {
        var e = new UiAsyncTask_1.UiAsyncTask("Refresh", async () =>
        {
            await this.kWp()
        });
        this.RunAsyncTask(e)
    }
    async kWp()
    {
        this.qkt = ModelManager_1.ModelManager.DailyActivityModel.DailyActivityTaskList, await this.M2t.RefreshByDataAsync(this.qkt, !1, !0)
    }
    LWp()
    {
        var e = new UiAsyncTask_1.UiAsyncTask("Refresh", async () =>
        {
            await this.OWp()
        });
        this.RunAsyncTask(e)
    }
    async OWp()
    {
        var i = [];
        t = [];
        for (let e = 0; e < this.qkt.length; e++)
        {
            var a = this.qkt[e];
            1 === a.TaskState && (i.push(e), t.push(a.TaskId))
        }
        if (void 0 !== t && 0 !== t.length)
        {
            UiLayer_1.UiLayer.SetShowMaskLayer("DailyActivityView.TaskReward", !0);
            try
            {
                if (await DailyActivityController_1.DailyActivityController.RequestDailyActivityTaskRewardAsync(t))
                {
                    var e = [];
                    for (const h of i)
                    {
                        var s = this.M2t.UnsafeGetGridProxy(h);
                        s && e.push(s.PlayRewardAnimAsync())
                    }
                    await Promise.all(e);
                    var n = [];
                    for (const o of i)
                    {
                        var r = this.qkt[o];
                        n.push(r)
                    }
                    await this.kWp()
                }
            }
            finally
            {
                UiLayer_1.UiLayer.SetShowMaskLayer("DailyActivityView.TaskReward", !1)
            }
        }
    }
    DWp()
    {
        this.GetText(3).SetText("0");
        this.I2t = ModelManager_1.ModelManager.DailyActivityModel.ActivityValue;
        this.GetText(2).SetText(this.I2t.toString());
        this.lWp.Init()
    }
    SWp()
    {
        var e = ModelManager_1.ModelManager.DailyActivityModel.ActivityValue;
        return this.GetText(2).SetText(e.toString()), e > this.I2t && (this.UiViewSequence.HasSequenceNameInPlaying("Refresh") ? this.UiViewSequence.ReplaySequence("Refresh") : this.UiViewSequence.PlaySequence("Refresh"));
        this.I2t = e
    }
    TWp()
    {
        var e = this.SWp();
        this.lWp.RefreshProgressBarDynamic(e)
    }
    GWp()
    {
        this.GetText(10).SetText("0");
        var e = ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyCurrentScore;
        this.GetText(9).SetText(e.toString());
        this._Wp.Init()
    }
    FWp()
    {
        var i = [];
        for (const t of ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyPlayIds ?? [])
        {
            var e = ConfigManager_1.ConfigManager.WeeklyChallengeConfig.GetPlayConfigById(t);
            e && (e = (e = e.UnlockCondition) <= 0 || ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(e.toString(), void 0), i.push(
            {
                ConfigId: t,
                IsUnlocked: e
            }))
        }
        if (i.sort((e, i) =>
            {
                var t = ConfigManager_1.ConfigManager.WeeklyChallengeConfig.GetPlayConfigById(e.ConfigId);
                t = (ConfigManager_1.ConfigManager.WeeklyChallengeConfig.GetPlayConfigById(i.ConfigId)?.Sort ?? 0) - (t?.Sort ?? 0);
                return 0 != t ? t : i.ConfigId - e.ConfigId
            }), i.length < WeeklyChallengeDefine_1.MIN_SHOW_ITEM_COUNT)
            for (let e = i.length; e < WeeklyChallengeDefine_1.MIN_SHOW_ITEM_COUNT; e++) i.push(
            {
                ConfigId: 0,
                IsUnlocked: !1
            });
        return i
    }
    PWp()
    {
        var e = new UiAsyncTask_1.UiAsyncTask("RefreshWeekly", async () =>
        {
            await this.NWp()
        });
        this.RunAsyncTask(e)
    }
    async NWp()
    {
        this.cWp && (this.dWp = this.FWp(), await this.cWp.RefreshByDataAsync(this.dWp, !1, !0))
    }
    M40(e)
    {
        if (this.uWp)
        {
            e = this.uWp.GetLayoutItemByIndex(e);
            if (e) return e.GetRootItem()
        }
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        if (2 <= e.length)
        {
            var i = String(e[0]);
            t = Number(e[1]);
            if ("Task" === i)
            {
                var a = this.M2t.GetGridByDisplayIndex(t);
                if (a) return [a, a]
            }
            else if ("Gift" === i)
            {
                var a = this.lWp.GetRewardItemByIndex(t);
                if (a) return [a, a]
            }
            else if ("ActivityMainTab" === i) return (a = this.M40(t)) ? [a, a] : void 0
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 54, "聚焦引导extraParam项配置有误", ["configParams", e])
    }
}
exports.DailyActivityView = DailyActivityView;
//# sourceMappingURL=DailyActivityView.js.map
