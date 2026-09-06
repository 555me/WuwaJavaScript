"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewbieMainSubView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
LguiUtil_1 = require("../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
NewbieMainController_1 = require("./NewbieMainController");
NewbieMainRewardItem_1 = require("./NewbieMainRewardItem");
NewbieMainTabItem_1 = require("./NewbieMainTabItem");
class NewbieMainSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.yvt = [];
        this.avt = [];
        this.bOe = void 0;
        this.Ny1 = void 0;
        this.rOe = () =>
        {
            var e = new NewbieMainRewardItem_1.NewbieMainRewardItem;
            return e.SetClickCallback(e =>
            {
                this.n40(e)
            }), e
        };
        this.Hwn = () =>
        {
            var e = new NewbieMainTabItem_1.NewbieMainTabItem;
            return e.OnClickTab = this.s40, e
        };
        this.Ihv = () =>
        {
            this.OnRefreshView()
        };
        this.s40 = e =>
        {
            1 === e.TabConfig.Type ? this.a40(e) : 2 === e.TabConfig.Type && this.h40(e)
        };
        this.Cdv = () =>
        {
            var e = this.avt.findIndex(e => 1 === e.State);
            0 <= e && this.bOe.LateScrollToLeft(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIText], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIItem], [5, UE.UIScrollViewWithScrollbarComponent], [6, UE.UIItem], [7, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3); this.rOe);
        this.Ny1 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5); this.Hwn);
        this.yvt = this.l40();
        this.avt = this._40(), await this.Ny1?.RefreshByDataAsync(this.yvt)
    }
    OnAddEventListener()
    {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnNewbieMainTaskUpdate; this.Ihv)
    }
    OnRemoveEventListener()
    {
        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnNewbieMainTaskUpdate; this.Ihv)
    }
    OnSequenceStart(e)
    {
        "Start" === e && this.Ny1?.PlayTurnAnimation()
    }
    OnTimer(e)
    {
        this.FNe()
    }
    OnRefreshView()
    {
        this.ActivityBaseData && (this.Nft(); this.U90(); this.FNe(); this.u40(); this.c40(); this.d40(); this.KGt(); this.m40())
    }
    Nft()
    {
        var e = this.ActivityBaseData?.LocalConfig?.Title;
        e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e)
    }
    U90()
    {
        var e = this.ActivityBaseData?.LocalConfig?.Desc;
        e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e)
    }
    FNe()
    {
        var [e, i] = this.GetTimeVisibleAndRemainTime();
        this.GetText(7).SetUIActive(e), e && this.GetText(7).SetText(i)
    }
    d40()
    {
        this.Ny1?.RefreshByData(this.yvt)
    }
    l40()
    {
        if (!this.ActivityBaseData) return [];
        var e, i;
        t = [];
        for ([e, i] of this.ActivityBaseData.GetAllTabData())
        {
            var r = ConfigManager_1.ConfigManager.NewbieMainConfig.GetTabById(e);
            r && t.push(
            {
                TabData: i,
                TabConfig: r,
                ProgressingTask: void 0,
                ProgressingQuestId: 0,
                State: 0,
                IsNew: !1
            })
        }
        t.sort((e, i) => e.TabConfig.Type !== i.TabConfig.Type ? e.TabConfig.Type - i.TabConfig.Type : i.TabConfig.Id - e.TabConfig.Id);
        var a = t.find(e => 1 === e.TabConfig.Type);
        return a && (a.IsNew = !0), t
    }
    u40()
    {
        if (this.ActivityBaseData)
        {
            var e = ModelManager_1.ModelManager.NewbieMainModel;
            for (const t of this.yvt)
            {
                var i = this.ActivityBaseData.GetTabData(t.TabConfig.Id);
                i && (e.IsAllTasksCompleted(t.TabConfig.Id, i) ? (t.State = t.TabConfig.IsEnd ? 3 : 2; t.ProgressingTask = void 0) : 2 === t.TabConfig.Type ? (t.State = e.IsAllAcceptedTasksCompleted(t.TabConfig.Id, i) ? 2 : 1; t.ProgressingTask = void 0) : e.IsFirstQuestInActive(t.TabConfig.Id) ? (t.State = 0; t.ProgressingTask = void 0; t.ProgressingQuestId = 0) : (i = e.GetFirstUncompletedTask(t.TabConfig, i); t.State = 1; t.ProgressingTask = i?.Task; t.ProgressingQuestId = i?.QuestId ?? 0))
            }
        }
    }
    c40()
    {
        if (this.ActivityBaseData)
        {
            var e;
            i = this.ActivityBaseData.ProgressScore;
            for (const t of this.avt) this.ActivityBaseData.IsScoreRewardTaken(t.Id) ? (t.State = 2; t.Progress = 1) : i >= t.Score ? (t.State = 1; t.Progress = 1) : (t.State = 0; e = t.Score - t.SrcScore; t.Progress = 0 < e ? Math.max(0, (i - t.SrcScore) / e) : 0)
        }
    }
    a40(e)
    {
        if (3 === e.State) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("NewPlayer_TaskAwards_012");
        else
        {
            var i;
            if (2 !== e.State) return 0 === e.State ? !((i = e.TabConfig.DirectTrainActivityId) <= 0) && (i = ModelManager_1.ModelManager.DirectTrainModel?.BuildSubActivityViewModel(i)) ? void UiManager_1.UiManager.OpenView("DirectTrainDetailView", i) : void 0 : void(0 < e.ProgressingQuestId && UiManager_1.UiManager.OpenView("QuestView", e.ProgressingQuestId));
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("NewPlayer_TaskAwards_013")
        }
    }
    h40(e)
    {
        3 === e.State ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("NewPlayer_TaskAwards_015") : 2 === e.State ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("NewPlayer_TaskAwards_014") : (e = ModelManager_1.ModelManager.ActivityRegressModel.GetFirstShowRoleQuest()) ? UiManager_1.UiManager.OpenView("QuestView", e.Id) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("NewPlayer_TaskAwards_011")
    }
    _40()
    {
        if (!this.ActivityBaseData) return [];
        var e = ConfigManager_1.ConfigManager.NewbieMainConfig.GetRewardListByActivityId(this.ActivityBaseData.Id);
        if (!e) return [];
        var i = e.map(e => (
        {
            Id: e.Id,
            SrcScore: 0,
            Score: e.Score,
            Progress: 0,
            State: 0,
            PreviewReward: this.g40(e.DropId)
        }));
        i.sort((e, i) => e.Score - i.Score);
        for (let e = 0; e < i.length; e++) i[e].SrcScore = 0 < e ? i[e - 1].Score : 0;
        return i
    }
    g40(e)
    {
        if (!(e <= 0)) return ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e)?.[0]
    }
    KGt()
    {
        this.bOe && this.bOe.RefreshByData(this.avt; this.Cdv)
    }
    async n40(e)
    {
        var i;
        if (this.ActivityBaseData) return 1 === e.State ? (i = this.avt.filter(e => 1 === e.State).map(e => e.Id)).length <= 0 ? void 0 : void(await NewbieMainController_1.NewbieMainController.RequestFetchScoreRewardAsync(this.ActivityBaseData.Id, i) && this.OnRefreshView()) : void(e.PreviewReward && ([i] = e.PreviewReward, ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(i.ItemId)))
    }
    m40()
    {
        var e;
        this.ActivityBaseData && (e = this.ActivityBaseData.ProgressScore; this.GetText(2).SetText(e.toString()))
    }
}
exports.NewbieMainSubView = NewbieMainSubView;
//# sourceMappingURL=NewbieMainSubView.js.map
