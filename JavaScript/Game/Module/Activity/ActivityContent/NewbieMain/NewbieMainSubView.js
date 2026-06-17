"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewbieMainSubView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    NewbieMainController_1 = require("./NewbieMainController"),
    NewbieMainRewardItem_1 = require("./NewbieMainRewardItem"),
    NewbieMainTabItem_1 = require("./NewbieMainTabItem");
class NewbieMainSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.yvt = [], this.avt = [], this.bOe = void 0,
            this.Ny1 = void 0, this.rOe = () => {
                var e = new NewbieMainRewardItem_1.NewbieMainRewardItem;
                return e.SetClickCallback(e => {
                    this.I30(e)
                }), e
            }, this.Hwn = () => {
                var e = new NewbieMainTabItem_1.NewbieMainTabItem;
                return e.OnClickTab = this.T30, e
            }, this.Iov = () => {
                this.OnRefreshView()
            }, this.T30 = e => {
                3 === e.State ? 1 === e.TabConfig.Type ? ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("NewPlayer_TaskAwards_012") : 2 === e.TabConfig
                    .Type && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "NewPlayer_TaskAwards_015") : 2 === e.State ? ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("NewPlayer_TaskAwards_013") : 1 === e.TabConfig
                    .Type ? this.R30(e) : 2 === e.TabConfig.Type && this.L30()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIScrollViewWithScrollbarComponent],
            [6, UE.UIItem]
        ]
    }
    OnStart() {
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), this
            .rOe), this.Ny1 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(
                5), this.Hwn), this.yvt = this.w30(), this.avt = this.b30()
    }
    OnAddEventListener() {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnNewbieMainTaskUpdate, this.Iov)
    }
    OnRemoveEventListener() {
        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnNewbieMainTaskUpdate, this.Iov)
    }
    OnRefreshView() {
        this.ActivityBaseData && (this.Nft(), this.w70(), this.P30(), this.A30(), this.U30(), this.KGt(), this
            .D30())
    }
    Nft() {
        var e = this.ActivityBaseData?.LocalConfig?.Title;
        e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e)
    }
    w70() {
        var e = this.ActivityBaseData?.LocalConfig?.Desc;
        e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e)
    }
    U30() {
        this.Ny1?.RefreshByData(this.yvt)
    }
    w30() {
        if (!this.ActivityBaseData) return [];
        var e, i, r = [];
        for ([e, i] of this.ActivityBaseData.GetAllTabData()) {
            var t = ConfigManager_1.ConfigManager.NewbieMainConfig.GetTabById(e);
            t && r.push({
                TabData: i,
                TabConfig: t,
                ProgressingTask: void 0,
                ProgressingQuestId: 0,
                State: 0,
                IsNew: !1
            })
        }
        r.sort((e, i) => e.TabConfig.Type !== i.TabConfig.Type ? e.TabConfig.Type - i.TabConfig.Type : i
            .TabConfig.Id - e.TabConfig.Id);
        var a = r.find(e => 1 === e.TabConfig.Type);
        return a && (a.IsNew = !0), r
    }
    P30() {
        if (this.ActivityBaseData) {
            var e = ModelManager_1.ModelManager.NewbieMainModel;
            for (const r of this.yvt) {
                var i = this.ActivityBaseData.GetTabData(r.TabConfig.Id);
                i && (e.IsAllTasksCompleted(r.TabConfig.Id, i) ? (r.State = r.TabConfig.IsEnd ? 3 : 2, r
                        .ProgressingTask = void 0) : 2 === r.TabConfig.Type ? (r.State = e
                        .IsAllAcceptedTasksCompleted(r.TabConfig.Id, i) ? 2 : 1, r.ProgressingTask = void 0
                        ) : e.IsFirstQuestInActive(r.TabConfig.Id) ? (r.State = 0, r.ProgressingTask =
                        void 0, r.ProgressingQuestId = 0) : (i = e.GetFirstUncompletedTask(r.TabConfig, i),
                        r.State = 1, r.ProgressingTask = i?.Task, r.ProgressingQuestId = i?.QuestId ?? 0))
            }
        }
    }
    A30() {
        if (this.ActivityBaseData) {
            var e, i = this.ActivityBaseData.ProgressScore;
            for (const r of this.avt) this.ActivityBaseData.IsScoreRewardTaken(r.Id) ? (r.State = 2, r
                .Progress = 1) : i >= r.Score ? (r.State = 1, r.Progress = 1) : (r.State = 0, e = r.Score -
                r.SrcScore, r.Progress = 0 < e ? Math.max(0, (i - r.SrcScore) / e) : 0)
        }
    }
    R30(e) {
        var i;
        if (0 === e.State) return !(i = ModelManager_1.ModelManager.ActivityModel.GetActivitiesByType(Protocol_1
            .Aki.Protocol.uks.Proto_ThroughTrainSummary)) || i.length <= 0 ? void 0 : void(0 < (i = i[0]
            .Id) && ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(i));
        0 < e.ProgressingQuestId && UiManager_1.UiManager.OpenView("QuestView", e.ProgressingQuestId)
    }
    L30() {
        var e = ModelManager_1.ModelManager.ActivityRegressModel.GetFirstShowRoleQuest();
        e ? UiManager_1.UiManager.OpenView("QuestView", e.Id) : ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("NewPlayer_TaskAwards_011")
    }
    b30() {
        if (!this.ActivityBaseData) return [];
        var e = ConfigManager_1.ConfigManager.NewbieMainConfig.GetRewardListByActivityId(this.ActivityBaseData
            .Id);
        if (!e) return [];
        var i = e.map(e => ({
            Id: e.Id,
            SrcScore: 0,
            Score: e.Score,
            Progress: 0,
            State: 0,
            PreviewReward: this.x30(e.DropId)
        }));
        i.sort((e, i) => e.Score - i.Score);
        for (let e = 0; e < i.length; e++) i[e].SrcScore = 0 < e ? i[e - 1].Score : 0;
        return i
    }
    x30(e) {
        if (!(e <= 0)) return ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e)
            ?.[0]
    }
    KGt() {
        this.bOe && this.bOe.RefreshByData(this.avt)
    }
    async I30(e) {
        var i;
        if (this.ActivityBaseData) return 1 === e.State ? (i = this.avt.filter(e => 1 === e.State)
                .map(e => e.Id))
            .length <= 0 ? void 0 : void(await NewbieMainController_1.NewbieMainController
                .RequestFetchScoreRewardAsync(this.ActivityBaseData.Id, i) && this.OnRefreshView()) : void(e
                .PreviewReward && ([i] = e.PreviewReward, ControllerHolder_1.ControllerHolder.ItemController
                    .OpenItemTipsByItemId(i.ItemId)))
    }
    D30() {
        var e;
        this.ActivityBaseData && (e = this.ActivityBaseData.ProgressScore, this.GetText(2)
            .SetText(e.toString()))
    }
}
exports.NewbieMainSubView = NewbieMainSubView;
//# sourceMappingURL=NewbieMainSubView.js.map
