"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorRewardBottomItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    SmallItemGrid_1 = require("../../../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    REWARD_ITEM_WIDTH = 130;
class SpringManorRewardBottomItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.W0g = void 0, this.Afl = 0, this.Q0g = () => {
            var e = new GiftItem;
            return e.ReceiveCallback = this.lwg, e
        }, this.lwg = () => {
            this.Refresh()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UILayoutBase],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UISprite]
        ]
    }
    OnStart() {
        this.W0g = new GenericLayout_1.GenericLayout(this.GetLayoutBase(1), this.Q0g), this.Afl = this
            .GetSprite(4)
            .GetWidth()
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetCurrentMilestone(),
            t = ModelManager_1.ModelManager.SpringManorModel.GetScoreRewardConfigList()
            .map(e => e.Id);
        this.RefreshProgressItem(e, t)
    }
    async RefreshProgressItem(t, r) {
        this.GetText(0)
            ?.SetText(t.toString()), this.GetSprite(3)
            ?.SetChangeColor(0 < t, this.GetSprite(3)
                .changeColor);
        let i = 0,
            s = 0;
        var a = r.length;
        let o = 0;
        for (let e = 0; e < a; e++) {
            var n = r[e],
                n = ConfigManager_1.ConfigManager.SpringManorConfig.GetScoreRewardConfigById(n);
            if (t >= n.Score) i += 1 / a;
            else if (t > o) {
                var l = n.Score,
                    h = this.Afl / a - REWARD_ITEM_WIDTH,
                    l = (t - o) / (l - o);
                s = (h * l + REWARD_ITEM_WIDTH / 2) / this.Afl;
                break
            }
            o = n.Score
        }
        this.GetSprite(4)
            .SetFillAmount(i + s), await this.W0g?.RefreshByDataAsync(r)
    }
}
exports.SpringManorRewardBottomItem = SpringManorRewardBottomItem;
class GiftItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Mne = 0, this.K0g = void 0, this.sft = void 0, this.ReceiveCallback = void 0,
            this.hJs = () => {
                var e = ConfigManager_1.ConfigManager.SpringManorConfig.GetScoreRewardConfigById(this.Mne);
                ModelManager_1.ModelManager.SpringManorModel.ActivityData.IsScoreRewardCanReceived(e.Id) ?
                    ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController
                    ?.RequestScoreRewardReceive(this.ReceiveCallback) : ControllerHolder_1.ControllerHolder
                    .ItemController.OpenItemTipsByItemId(this.sft[0].ItemId)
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
        this.K0g = new SmallItemGrid_1.SmallItemGrid, this.K0g.Initialize(this.GetItem(2)
            .GetOwner()), this.K0g.BindOnCanExecuteChange(() => !1), this.K0g.BindOnExtendToggleClicked(this
            .hJs)
    }
    Refresh(e, t, r) {
        this.Mne = e;
        var e = ConfigManager_1.ConfigManager.SpringManorConfig.GetScoreRewardConfigById(e),
            i = (this.GetText(1)
                .SetText(e.Score.toString()), ModelManager_1.ModelManager.SpringManorModel.ActivityData
                .GetCurrentMilestone()),
            i = i >= e.Score,
            i = (this.GetSprite(0)
                .SetUIActive(i), ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e
                    .DropId));
        this.sft = i[0], this.cNe(e)
    }
    cNe(e) {
        var t = ModelManager_1.ModelManager.SpringManorModel.ActivityData,
            r = t.IsScoreRewardCanReceived(e.Id),
            t = t.IsScoreRewardReceived(e.Id),
            i = !r && !t,
            e = {
                Data: e,
                Type: 4,
                ItemConfigId: this.sft[0].ItemId,
                BottomText: this.sft[1].toString(),
                IsReceivableVisible: r,
                IsReceivedVisible: t,
                IsRedDotVisible: r
            };
        this.K0g.Apply(e), this.K0g.SetLockBlackVisible(i)
    }
}
//# sourceMappingURL=SpringManorRewardBottomItem.js.map
