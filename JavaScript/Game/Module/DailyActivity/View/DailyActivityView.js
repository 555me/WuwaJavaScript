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
        this.G5p = void 0;
        this.O5p = void 0;
        this.S2t = void 0;
        this.y2t = void 0;
        this.l8e = void 0;
        this.I2t = 0;
        this.F5p = void 0;
        this.N5p = void 0;
        this.V5p = void 0;
        this.H5p = 1;
        this.j5p = new RewardPanelAdapter_1.DailyActivityRewardAdapter;
        this.$5p = new RewardPanelAdapter_1.WeeklyActivityRewardAdapter;
        this.x2t = e =>
        {

            this.S2t.Refresh(e)
        };
        this.T2t = () =>
        {

            var e;
            "AdventureGuideView" === UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Normal)?.Info?.Name && (e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(122), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
        };
        this.W5p = e =>
        {

            e !== this.H5p && (this.F5p?.SelectGridProxyByKey(e); this.K5p(e))
        };
        this.Q5p = () =>
        {

            var e = new DailyActivityMainTabItem_1.DailyActivityMainTabItem;
            return e.OnToggleCallBack = this.W5p, e
        };
        this.L2t = () =>
        {

            this.X5p();
            this.Y5p();
            this.G5p.Init();
            1 === this.H5p && this.Ph0(1);
            this.z5p()
        };
        this.J5p = () =>
        {

            this.X5p()
        };
        this.Z5p = e =>
        {

            this.e6p();
            this.z5p()
        };
        this.bh0 = () =>
        {

            this.z5p()
        };
        this.t6p = () =>
        {

            var e = new DailyActivityTaskItem_1.DailyActivityTaskItem;
            return e.SetClickReceiveCb(() =>
            {

                this.i6p()
            }), e
        };
        this.r6p = () => new WeeklyChallengeItem_1.WeeklyChallengeItem;
        this.o6p = () =>
        {

            this.n6p();
            2 === this.H5p && (this.O5p.Init(); this.Ph0(2));
            this.z5p()
        };
        this.s6p = () =>
        {

            var e;
            2 === this.H5p && (e = ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyCurrentScore; this.GetText(9).SetText(e.toString()); this.O5p.RefreshProgressBarDynamic(e))
        };
        this.a6p = () =>
        {

            this.z5p();
            2 === this.H5p && this.O5p.Init()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UILoopScrollViewComponent], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIText], [4, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [5, UE.UIHorizontalLayout], [6, UE.UIItem], [7, UE.UILoopScrollViewComponent], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIText], [11, UE.UIItem], [14, UE.UIItem], [15, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {

        this.G5p = new DailyActivityRewardPanel_1.DailyActivityRewardPanel;
        this.G5p.DataAdapter = this.j5p, await this.G5p.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.O5p = new DailyActivityRewardPanel_1.DailyActivityRewardPanel;
        this.O5p.DataAdapter = this.$5p, await this.O5p.CreateThenShowByActorAsync(this.GetItem(11).GetOwner())
    }
    OnStart()
    {

        this.M2t = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0); this.GetItem(1).GetOwner(); this.t6p);
        this.F5p = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5); this.Q5p; this.GetItem(6).GetOwner());
        this.N5p = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(7); this.GetItem(8).GetOwner(); this.r6p, !0);
        this.l8e = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.S2t = new CommonRewardPopup_1.CommonRewardPopup(this.RootItem)
    }
    OnBeforeDestroy()
    {

        this.G5p.Destroy();
        this.G5p = void 0;
        this.O5p.Destroy();
        this.O5p = void 0;
        this.l8e?.Clear();
        this.l8e = void 0;
        this.S2t && (this.S2t = void 0);
        this.qkt = [];
        this.V5p = []
    }
    AddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DailyActivityRefresh; this.L2t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DailyActivityTaskUpdate; this.J5p), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DailyActivityValueChange; this.Z5p), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DailyActivityRewardTake; this.bh0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DailyUpdateNotify; this.T2t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeeklyChallengeRefresh; this.o6p), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeeklyChallengeScoreChanged; this.s6p), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeeklyChallengeRewardStateChanged; this.a6p), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshActivityRewardPopUp; this.x2t)
    }
    RemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DailyActivityRefresh; this.L2t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DailyActivityTaskUpdate; this.J5p), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DailyActivityValueChange; this.Z5p), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DailyActivityRewardTake; this.bh0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DailyUpdateNotify; this.T2t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyChallengeRefresh; this.o6p), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyChallengeScoreChanged; this.s6p), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyChallengeRewardStateChanged; this.a6p), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshActivityRewardPopUp; this.x2t)
    }
    OnBeforeShow()
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AdventureHelpBtn, DailyActivityDefine_1.DAILY_ACTIVITY_HELP);
        this.h6p();
        this.l6p(!0);
        this.l8e?.PlayLevelSequenceByName("Start"), HotKeyComponentUtil_1.HotKeyComponentUtil.SetupComponents(this.RootItem, "RewardTakeDataCallback", () => (2 === this.H5p ? ModelManager_1.ModelManager.WeeklyChallengeModel : ModelManager_1.ModelManager.DailyActivityModel).GetLastNotTaken())
    }
    async OnBeforeShowAsyncImplement()
    {

        await DailyActivityController_1.DailyActivityController.RequestDailyActivityData(), await WeeklyChallengeController_1.WeeklyChallengeController.RequestWeeklyFrameworkInfo(), await this._6p(), await this.u6p(), await this.f6p();
        this.JJp()
    }
    OnBeforeHide()
    {

        this.S2t.SetActive(!1)
    }
    OnTickUiTabViewBase(e)
    {

        this.G5p.OnTickRefresh(e);
        this.O5p.OnTickRefresh(e);
        this.l6p()
    }
    l6p(t = !1)
    {

        var a = 2 === this.H5p ? ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyEndTime : ModelManager_1.ModelManager.DailyActivityModel.DayEndTime;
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
    c6p()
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
    z5p()
    {

        this.F5p?.RefreshByDataDirectlySync(this.c6p())
    }
    async _6p()
    {

        var e = this.c6p();
        i = (await this.F5p.RefreshByDataAsync(e, !1); this.ExtraParams);
        i = (void 0 !== i?.OpenParam && (this.H5p = i.OpenParam; i.OpenParam = void 0), e.map(e => e.TabType));
        e = i.includes(this.H5p) ? this.H5p : i[0] ?? 1;
        this.F5p.SelectGridProxyByKey(e);
        this.K5p(e)
    }
    K5p(e)
    {

        this.H5p = e;
        this.Ph0(e);
        e = 1 === e;
        this.GetItem(12)?.SetUIActive(e);
        this.GetItem(13)?.SetUIActive(!e), e ? void 0 !== this.qkt && this.JJp() : (this.d6p(); this.n6p());
        this.l6p(!0)
    }
    Ph0(e)
    {

        var i = 1 === e ? ModelManager_1.ModelManager.DailyActivityModel.DayEndTime : ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyEndTime;
        i <= 0 || (ModelManager_1.ModelManager.DailyActivityModel.GetFirstOpenTabTime(e) ?? 0) !== i && (ModelManager_1.ModelManager.DailyActivityModel.SetFirstOpenTabTime(e, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DailyActivityMainTabOpened, e))
    }
    JJp()
    {

        this.GetLoopScrollViewComponent(0).Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass())?.Play()
    }
    X5p()
    {

        var e = new UiAsyncTask_1.UiAsyncTask("Refresh", async () =>
        {

            await this.u6p()
        });
        this.RunAsyncTask(e)
    }
    async u6p()
    {

        this.qkt = ModelManager_1.ModelManager.DailyActivityModel.DailyActivityTaskList, await this.M2t.RefreshByDataAsync(this.qkt, !1, !0)
    }
    i6p()
    {

        var e = new UiAsyncTask_1.UiAsyncTask("Refresh", async () =>
        {

            await this.m6p()
        });
        this.RunAsyncTask(e)
    }
    async m6p()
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
                    await this.u6p()
                }
            }
            finally
            {

                UiLayer_1.UiLayer.SetShowMaskLayer("DailyActivityView.TaskReward", !1)
            }
        }
    }
    h6p()
    {

        this.GetText(3).SetText("0");
        this.I2t = ModelManager_1.ModelManager.DailyActivityModel.ActivityValue;
        this.GetText(2).SetText(this.I2t.toString());
        this.G5p.Init()
    }
    Y5p()
    {

        var e = ModelManager_1.ModelManager.DailyActivityModel.ActivityValue;
        return this.GetText(2).SetText(e.toString()), e > this.I2t && (this.UiViewSequence.HasSequenceNameInPlaying("Refresh") ? this.UiViewSequence.ReplaySequence("Refresh") : this.UiViewSequence.PlaySequence("Refresh"));
        this.I2t = e
    }
    e6p()
    {

        var e = this.Y5p();
        this.G5p.RefreshProgressBarDynamic(e)
    }
    d6p()
    {

        this.GetText(10).SetText("0");
        var e = ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyCurrentScore;
        this.GetText(9).SetText(e.toString());
        this.O5p.Init()
    }
    g6p()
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
    n6p()
    {

        var e = new UiAsyncTask_1.UiAsyncTask("RefreshWeekly", async () =>
        {

            await this.f6p()
        });
        this.RunAsyncTask(e)
    }
    async f6p()
    {

        this.N5p && (this.V5p = this.g6p(), await this.N5p.RefreshByDataAsync(this.V5p, !1, !0))
    }
    Ea0(e)
    {

        if (this.F5p)
        {

            e = this.F5p.GetLayoutItemByIndex(e);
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

                var a = this.G5p.GetRewardItemByIndex(t);
                if (a) return [a, a]
            }
            else if ("ActivityMainTab" === i) return (a = this.Ea0(t)) ? [a, a] : void 0
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 53, "聚焦引导extraParam项配置有误", ["configParams", e])
    }
}
exports.DailyActivityView = DailyActivityView;
//# sourceMappingURL=DailyActivityView.js.map
