"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpPageRewardItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class TotalTopUpPageRewardItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.yil = void 0, this.hoc = () => {
            this.yil && (1 === this.yil.State ? this.yil.Claim() : this.yil.PreviewReward())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.hoc]
        ]
    }
    OnStart() {
        this.GetItem(7)
            ?.SetUIActive(!1)
    }
    Refresh(e) {
        this.yil = e, this.GetText(5)
            ?.SetText("x" + e.RewardCount);
        this.GetText(4)
            ?.SetText("" + e.Score);
        var s = 1 === e.State,
            t = 2 === e.State,
            t = (this.GetItem(2)
                ?.SetUIActive(t), this.GetItem(7)
                ?.SetUIActive(s), this.GetItem(6)),
            e = e.ShowCheckItem && !s;
        t?.SetUIActive(e)
    }
}
exports.TotalTopUpPageRewardItem = TotalTopUpPageRewardItem;
//# sourceMappingURL=TotalTopUpPageRewardItem.js.map
