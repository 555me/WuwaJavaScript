"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchMilestoneItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    FloroRanchMilestoneRewardItem_1 = require("./FloroRanchMilestoneRewardItem"),
    REWARD_ITEM_WIDTH = 108;
class FloroRanchMilestoneItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ProgressLayout = void 0, this.ProgressBarWidth = 0, this.OnClickToGet =
            void 0, this.lx_ = () => {
                var e = new FloroRanchMilestoneRewardItem_1.FloroRanchMilestoneRewardItem;
                return e.OnClickToGet = this.OnClickToGet, e
            }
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
        this.ProgressLayout = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.lx_), this
            .ProgressBarWidth = this.GetSprite(4)
            .GetWidth()
    }
    async RefreshProgressItem(t, s) {
        this.GetText(0)
            .SetText(t.toString()), this.GetSprite(3)
            .SetChangeColor(0 < t, this.GetSprite(3)
                .changeColor);
        let i = 0,
            r = 0;
        var o, a, n, h = s.length;
        for (let e = 0; e < h; e++) s[e].IsFinished ? i += 1 / h : t <= (o = 0 < e ? s[e - 1].Goal : 0) || (a =
            s[e].Goal, n = this.ProgressBarWidth / h - REWARD_ITEM_WIDTH, r = n * ((t - o) / (a - o)) / this
            .ProgressBarWidth);
        this.GetSprite(4)
            .SetFillAmount(i + r), await this.ProgressLayout.RefreshByDataAsync(s)
    }
}
exports.FloroRanchMilestoneItem = FloroRanchMilestoneItem;
//# sourceMappingURL=FloroRanchMilestoneItem.js.map
