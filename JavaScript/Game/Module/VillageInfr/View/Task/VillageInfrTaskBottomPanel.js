"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrTaskBottomPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    VillageInfrController_1 = require("../../VillageInfrController");
class VillageInfrTaskBottomPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.H3e = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UISprite]
        ]
    }
    OnStart() {
        this.m9C(), this.Refresh()
    }
    Refresh() {
        this.RefreshReward()
    }
    m9C() {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), () => new RewardItem)
    }
    RefreshReward() {
        var e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetScoreReward(),
            e = (this.H3e.RefreshByData(e.map(e => e)
                    .sort((e, r) => e.Score - r.Score)
                    .map(e => e.Id)), e.reduce((e, r) => e.Score > r.Score ? e : r)
                .Score),
            r = ModelManager_1.ModelManager.VillageInfrModel.GetRewardScore();
        this.GetText(0)
            .SetText(r.toString()), this.GetSprite(4)
            .SetFillAmount(Math.min(r / e, 1))
    }
}
exports.VillageInfrTaskBottomPanel = VillageInfrTaskBottomPanel;
class RewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.xe = 0, this.qsi = new SmallItemGrid_1.SmallItemGrid
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.qsi.Initialize(this.GetItem(2)
            .GetOwner()), this.qsi.BindOnCanExecuteChange(() => !1), this.qsi.BindOnExtendToggleClicked(
        e => {
            var r = ConfigManager_1.ConfigManager.VillageInfrConfig.GetScoreRewardById(this.xe),
                r = ModelManager_1.ModelManager.VillageInfrModel.GetRewardScore() >= r.Score;
            !ModelManager_1.ModelManager.VillageInfrModel.IsScoreRewardReceived(this.xe) && r ?
                VillageInfrController_1.VillageInfrController.RequestInfrV2ScoreReward() : (r = e.Data,
                    ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(r[0].ItemId)
                    )
        })
    }
    Refresh(e, r, t) {
        this.xe = e;
        var e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetScoreRewardById(this.xe),
            a = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e.DropId)[0],
            i = ModelManager_1.ModelManager.VillageInfrModel.GetRewardScore() >= e.Score,
            o = ModelManager_1.ModelManager.VillageInfrModel.IsScoreRewardReceived(this.xe);
        this.qsi.Apply({
                Type: 4,
                Data: a,
                ItemConfigId: a[0].ItemId,
                IsReceivedVisible: o,
                IsRedDotVisible: i && !o,
                IsReceivableVisible: i && !o,
                BottomText: a[1].toString()
            }), this.GetText(1)
            .SetText(e.Score.toString())
    }
}
//# sourceMappingURL=VillageInfrTaskBottomPanel.js.map
