"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegressBpRewardTabView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    SmallItemGrid_1 = require("../../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivityRegressHelper_1 = require("../Misc/ActivityRegressHelper");
class RegressBpRewardTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.vVt = void 0, this.E2i = void 0, this.d2t = () => new RegressBpRewardItem,
            this.xAg = () => {
                this.R2i(!1)
            }, this.bNf = () => {
                ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.SetBpPayButtonRedDotChecked(),
                    UiManager_1.UiManager.OpenView("RegressBpPayView", void 0, (e, r) => {
                        UiManager_1.UiManager.GetViewByName("ActivityRegressMainView")
                            ?.AddChildViewById(r)
                    })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [4, this.bNf]
        ]
    }
    async OnBeforeStartAsync() {
        this.vVt = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this.GetItem(2)
                .GetOwner(), this.d2t), this.E2i = new RegressBpRewardItem, await this.E2i
            .CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner()), this.vVt.BindOnScrollValueChanged(this.xAg)
    }
    OnBeforeShow() {
        this.RefreshView(!0)
    }
    RefreshBtnClaimVisible(e) {
        e.SetUIActive(ModelManager_1.ModelManager.ActivityRegressModel.ActivityData
            .CheckRegressScoreRewardReached())
    }
    OnClickBtnClaimAll() {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController
            .RequestAllTaskScoreRewards()
    }
    RefreshView(e) {
        var r;
        this.vVt && ((r = ModelManager_1.ModelManager.ActivityRegressModel
                .GetRegressMainTaskScoreRewardGridDataArr())
            .sort((e, r) => e.Config.NeedScore - r.Config.NeedScore), this.vVt.RefreshByData(r, void 0,
                void 0, e), this.R2i(!0), this.GetSprite(0)
            .SetUIActive(!ModelManager_1.ModelManager.ActivityRegressModel.ActivityData
        .IsPayRewardUnlock()), this.GetButton(4)
            .SetSelfInteractive(!ModelManager_1.ModelManager.ActivityRegressModel.ActivityData
                .IsPayRewardUnlock()))
    }
    R2i(e) {
        var r = this.vVt.NCi;
        let i = 10 * Math.ceil(r / 10) - 1,
            t = this.vVt.TryGetCachedData(i);
        t || (i = r, t = this.vVt.TryGetCachedData(i)), this.E2i.GridIndex === i && !e || (this.E2i.GridIndex =
            i, this.E2i.Refresh(t, !1, this.E2i.GridIndex))
    }
}
exports.RegressBpRewardTabView = RegressBpRewardTabView;
class RegressBpRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.avt = [], this.FQf = [], this.q3e = e => {
            var e = this.avt[e];
            e && (1 === e.RewardState ? ActivityControllerHolder_1.ActivityControllerHolder
                .ActivityRegressController.RequestAllTaskScoreRewards() : (e = e.ItemInfo.Id,
                    ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e)))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        var e = new SmallItemGrid_1.SmallItemGrid,
            r = new SmallItemGrid_1.SmallItemGrid,
            i = new SmallItemGrid_1.SmallItemGrid;
        e.Initialize(this.GetItem(1)
            .GetOwner()), r.Initialize(this.GetItem(2)
            .GetOwner()), i.Initialize(this.GetItem(3)
            .GetOwner()), this.FQf = [e, r, i], this.FQf.forEach((e, r) => {
            e.BindOnCanExecuteChange(() => !1), e.BindOnExtendToggleClicked(() => {
                this.q3e(r)
            })
        })
    }
    Refresh(e, r, i) {
        this.GetText(0)
            ?.SetText((i + 1)
                .toString());
        var i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(e.Config.Drop ?? 0)
            .DropPreview,
            t = [];
        if (0 < i.size)
            for (var [s, a] of i) {
                s = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(s);
                if (void 0 !== s) {
                    t.push({
                        ItemInfo: s,
                        ItemCount: a,
                        RewardState: e.RewardState
                    });
                    break
                }
            }
        var o, l, i = e.Config.PayDrop;
        for ([o, l] of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(i)
            .DropPreview) {
            var n = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(o);
            void 0 !== n && t.push({
                ItemInfo: n,
                ItemCount: l,
                RewardState: e.PayRewardState
            })
        }
        for (let e = 0; e < this.FQf.length; e++) t.length > e ? (ActivityRegressHelper_1.ActivityRegressHelper
                .RefreshItemGridByData(this.FQf[e], t[e]), this.FQf[e].SetUiActive(!0)) : this.FQf[e]
            .SetUiActive(!1);
        this.avt = t
    }
}
//# sourceMappingURL=RegressBpRewardTabView.js.map
