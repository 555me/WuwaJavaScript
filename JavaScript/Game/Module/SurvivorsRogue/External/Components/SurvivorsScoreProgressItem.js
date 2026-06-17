"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsScoreProgressItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class SurvivorsScoreProgressItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.gOe = void 0, this.qsi = void 0, this.OnClickToGet = void 0,
            this.hJs = () => {
                var e = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData?.GetMilestoneItemCount() ??
                    0;
                this.Pe.IsReceivable(e) ? this.OnClickToGet?.() : ControllerHolder_1.ControllerHolder
                    .ItemController.OpenItemTipsByItemId(this.qsi[0].ItemId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.gOe = new SmallItemGrid_1.SmallItemGrid, this.gOe.Initialize(this.GetItem(2)
            .GetOwner()), this.gOe.BindOnCanExecuteChange(() => !1), this.gOe.BindOnExtendToggleClicked(this
            .hJs)
    }
    Refresh(e, r, i) {
        this.Pe = e;
        var t = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData?.GetMilestoneItemCount() ?? 0,
            e = (this.GetText(1)
                .SetText(e.Goal.toString()), this.GetSprite(0)
                .SetUIActive(e.IsAchieved(t)), ConfigManager_1.ConfigManager.RewardConfig
                .GetDropPackagePreviewItemList(e.DropId));
        this.qsi = e[0], this.cNe(t)
    }
    cNe(e) {
        var r = !this.Pe.IsAchieved(e),
            e = this.Pe.IsReceivable(e),
            i = this.Pe.IsGot,
            i = {
                Data: this.Pe,
                Type: 4,
                ItemConfigId: this.qsi[0].ItemId,
                BottomText: this.qsi[1].toString(),
                IsReceivableVisible: e,
                IsReceivedVisible: i,
                IsRedDotVisible: e
            };
        this.gOe.Apply(i), this.gOe.SetLockBlackVisible(r)
    }
}
exports.SurvivorsScoreProgressItem = SurvivorsScoreProgressItem;
//# sourceMappingURL=SurvivorsScoreProgressItem.js.map
