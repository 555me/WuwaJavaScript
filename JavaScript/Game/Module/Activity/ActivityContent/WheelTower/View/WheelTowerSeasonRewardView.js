"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSeasonRewardView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    SyncGridProxyAbstract_1 = require("../../../../Util/Grid/SyncGridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    MultiTemplateScrollView_1 = require("../../../../Util/ScrollView/MultiTemplateScrollView"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    WheelTowerSeasonRewardInfoPanel_1 = require("../Component/SeasonReward/WheelTowerSeasonRewardInfoPanel"),
    WheelTowerSeasonScoreProgressItem_1 = require("../Component/SeasonReward/WheelTowerSeasonScoreProgressItem"),
    WheelTowerSeasonTaskItem_1 = require("../Component/SeasonReward/WheelTowerSeasonTaskItem"),
    WheelTowerSeasonMedalEntryItem_1 = require("./Season/WheelTowerSeasonMedalEntryItem");
class WheelTowerSeasonRewardView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.lqe = void 0, this.UfC = void 0, this.Xmf = void 0, this
            .QhC = void 0, this.Msv = void 0, this.Y5c = 0, this.Esv = 0, this.QMC = () => {
                this.UiViewSequence.StopSequenceByKey("Switch"), this.UiViewSequence.PlaySequence("Switch")
            }, this.qim = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController
                    .RequestSeasonTaskReceive()
                    .then(() => {
                        this.Oim(), this.dx_()
                    })
            }, this.mx_ = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController
                    .RequestSeasonScoreReceive()
                    .then(() => {
                        this.A3d(), this.dx_()
                    })
            }, this.I5t = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIMultiTemplateScrollViewComponent],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UITexture],
            [7, UE.UITexture],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.CNe = ModelManager_1.ModelManager.WheelTowerModel.ActivityData, this.Y5c = this.CNe
            .GetCurrentSeasonId(), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.UfC =
            new WheelTowerSeasonRewardInfoPanel_1.WheelTowerSeasonRewardInfoPanel, this.Xmf =
            new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(3)),
            this.QhC = new WheelTowerSeasonScoreProgressItem_1.WheelTowerSeasonScoreProgressItem, this.Msv =
            new WheelTowerSeasonMedalEntryItem_1.WheelTowerSeasonMedalEntryItem, await Promise.all([this.lqe
                .CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), this.UfC.CreateThenShowByActorAsync(this.GetItem(2)
                    .GetOwner()), this.QhC.CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner()), this.Msv.CreateThenShowByActorAsync(this.GetItem(10)
                    .GetOwner())
            ]), this.lqe.SetCloseCallBack(this.I5t), this.UfC.PlaySwitchTween = this.QMC, this.QhC
            .OnClickToGet = this.mx_, ModelManager_1.ModelManager.WheelTowerModel?.ActivityData
            .RecordReadSeasonReward(), await ActivityControllerHolder_1.ActivityControllerHolder
            .WheelTowerController.RequestSeasonTaskProgress(), this.nOe()
    }
    OnTick(e) {
        if (!(this.Esv <= 0)) {
            var t = this.Xmf;
            for (let e = 0; e < this.Esv; e++) {
                var r = t.GetProxyByGridIndex(e);
                (r instanceof WheelTowerSeasonTaskItem_1.WheelTowerSeasonTaskItem ||
                    r instanceof WheelTowerSeasonTaskCategoryItem) && r.OnTick()
            }
        }
    }
    xfC() {
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("NewTowerScoreItem") ?? 0,
            t = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e),
            e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonScoreRewardConfigList(this.Y5c),
            r = [],
            i = e[e.length - 1]?.Score ?? 0;
        let o = 0;
        for (const a of e) {
            var s = {
                Score: a.Score,
                PrevScore: o,
                TotalScore: i,
                CurScore: t,
                IsReceived: this.CNe.IsSeasonScoreRewardReceived(a.Id),
                DropId: a.DropId,
                MotorPreviewId: a.MotorPreviewId,
                WeaponPreviewId: a.WeaponPreviewId
            };
            r.push(s), o = a.Score
        }
        return r
    }
    nOe() {
        this.mGe(), this.Pqe(), this.A3d(), this.Oim(), this.dx_(), this.Isv()
    }
    mGe() {
        var e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonConfig(this.Y5c);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this
            .GetText(1), "WheelTower_SeasonReward_EndVersion", e.EndVersionId), this.SetTextureByPath(e
            .SmallIcon, this.GetTexture(6)), this.SetTextureByPath(e.VersionIconMain, this.GetTexture(7))
    }
    Pqe() {
        this.GetItem(11)
            ?.SetUIActive(!1)
    }
    A3d() {
        var e = this.xfC();
        this.UfC.RefreshDataList(e)
    }
    Oim() {
        var e = [],
            t = [];
        for (const o of this.CNe.GetSeasonTaskList()
                .slice()
                .sort((e, t) => {
                    return e.Status !== t.Status ? e.Status - t.Status : (e = ConfigManager_1.ConfigManager
                        .WheelTowerConfig.GetSeasonTaskRewardConfig(e.Id), t = ConfigManager_1
                        .ConfigManager.WheelTowerConfig.GetSeasonTaskRewardConfig(t.Id), e.Index - t
                        .Index)
                })) {
            var r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonTaskRewardConfig(o.Id);
            r && (0 < r.CycleId ? e : t)
                .push(o)
        }
        var i = [];
        if (0 < e.length) {
            i.push(new CategoryGridData(0));
            for (const s of e) i.push(new TaskGridData(s, this.qim))
        }
        if (0 < t.length) {
            i.push(new CategoryGridData(1));
            for (const a of t) i.push(new TaskGridData(a, this.qim))
        }
        this.Xmf.RefreshByData(new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(i)), this
            .Esv = i.length
    }
    dx_() {
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("NewTowerScoreItem") ?? 0,
            e = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e),
            t = this.xfC();
        this.QhC.Refresh(e, t)
    }
    Isv() {
        this.Msv.Refresh(this.Y5c)
    }
}
exports.WheelTowerSeasonRewardView = WheelTowerSeasonRewardView;
class WheelTowerSeasonTaskCategoryItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.Tsv = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIText]
        ]
    }
    Refresh(e) {
        var t = 0 === (this.Tsv = e) ? "NewTower_LoopTask" : "NewTower_ChallengeTask",
            t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t), 0 === e);
        this.GetItem(1)
            ?.SetUIActive(t), t && this.Rsv()
    }
    OnTick() {
        0 === this.Tsv && this.Rsv()
    }
    Rsv() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetCycleEndRemainTime();
        void 0 === e ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "WheelTower_SeasonTask_Doing") :
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "WheelTower_SeasonTask_ResetTime", e)
    }
}
class CategoryGridData {
    constructor(e) {
        this.Data = e
    }
    GetTemplateIndex() {
        return 0
    }
    CreateProxy() {
        return new WheelTowerSeasonTaskCategoryItem
    }
}
class TaskGridData {
    constructor(e, t) {
        this.Data = e, this.Lsv = t
    }
    GetTemplateIndex() {
        return 1
    }
    CreateProxy() {
        var e = new WheelTowerSeasonTaskItem_1.WheelTowerSeasonTaskItem;
        return e.OnClickToGet = this.Lsv, e
    }
}
//# sourceMappingURL=WheelTowerSeasonRewardView.js.map
