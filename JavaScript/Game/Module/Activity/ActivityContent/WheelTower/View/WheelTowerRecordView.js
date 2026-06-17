"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRecordView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    WheelTowerRecordBossItem_1 = require("../Component/Record/WheelTowerRecordBossItem"),
    WheelTowerRecordScoreInfoPanel_1 = require("../Component/Record/WheelTowerRecordScoreInfoPanel"),
    WheelTowerRecordTeamInfoPanel_1 = require("../Component/Record/WheelTowerRecordTeamInfoPanel"),
    WheelTowerRecordTeamItem_1 = require("../Component/Record/WheelTowerRecordTeamItem"),
    WheelTowerTitleItem_1 = require("../Component/WheelTowerTitleItem");
class WheelTowerRecordView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.EXg = 0, this.lqe = void 0, this.Ea_ = void 0, this.IXg = void 0, this.TXg =
            void 0, this.nV_ = void 0, this.RXg = e => {
                this.Ea_?.SelectGridProxy(e), ModelManager_1.ModelManager.WheelTowerModel.UpdateSelectRound(e),
                    this.PlayOrReplaySequence("Switch"), this.RefreshView()
            }, this.Grf = () => {
                var e = new WheelTowerRecordTeamItem_1.WheelTowerRecordTeamItem;
                return e.OnToggleClickCallback = this.RXg, e
            }, this.AMo = () => {
                ModelManager_1.ModelManager.WheelTowerModel.UpdateSelectRound(this.EXg), this.CloseMe()
            }, this.vXg = () => {
                var e;
                ModelManager_1.ModelManager.WheelTowerModel.HasChallengeAnyRound() && ((e =
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(409))
                    .FunctionMap.set(2, () => {
                        var e = ModelManager_1.ModelManager.WheelTowerModel.GetCurrentLevelRecord();
                        ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController
                            .RequestResetLevelRecord(e.gG_)
                            .then(() => {
                                this.CloseMe()
                            })
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIGridLayout],
            [7, UE.UIButtonComponent],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [7, this.vXg]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .AMo), this.IXg = new GenericLayout_1.GenericLayout(this.GetGridLayout(6), () =>
                new WheelTowerRecordBossItem_1.WheelTowerRecordBossItem), this.Ea_ = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this.Grf);
        var e = [],
            r = ModelManager_1.ModelManager.WheelTowerModel.GetCurrentLevelRecord()
            .Qif.map(e => e.Jdf),
            o = (e.push(this.Ea_.RefreshByDataAsync(r)), ModelManager_1.ModelManager.WheelTowerModel
                .EndlessMode),
            i = new WheelTowerTitleItem_1.WheelTowerTitleItem,
            i = (e.push(i.CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner(), o)), this.TXg = new WheelTowerRecordScoreInfoPanel_1
                .WheelTowerRecordScoreInfoPanel, e.push(this.TXg.CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())), this.nV_ = new WheelTowerRecordTeamInfoPanel_1.WheelTowerRecordTeamInfoPanel,
                e.push(this.nV_.CreateThenShowByActorAsync(this.GetItem(5)
                    .GetOwner())), await Promise.all(e), this.EXg = ModelManager_1.ModelManager.WheelTowerModel
                .SelectedRound, this.EXg >= r.length ? 0 : this.EXg),
            o = (this.RXg(i), ModelManager_1.ModelManager.WheelTowerModel.GetTotalScore());
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "WheelTower_Total_Score", o), this.GetItem(9)
            ?.SetUIActive(ModelManager_1.ModelManager.WheelTowerModel.EndlessMode), this.GetItem(10)
            ?.SetUIActive(!ModelManager_1.ModelManager.WheelTowerModel.EndlessMode)
    }
    RefreshView() {
        this.TXg?.Refresh(), this.nV_?.Refresh(), this.RefreshBossList()
    }
    RefreshBossList() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.SelectedRound,
            e = ModelManager_1.ModelManager.WheelTowerModel.GetTeamKillBossInfo(e);
        const o = [];
        e.forEach((e, r) => {
            o.push({
                BossInfo: e,
                StartPercent: 0
            })
        }), this.IXg?.RefreshByData(o)
    }
}
exports.WheelTowerRecordView = WheelTowerRecordView;
//# sourceMappingURL=WheelTowerRecordView.js.map
