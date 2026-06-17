"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsScoreProgressPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    SurvivorsScoreProgressItem_1 = require("./SurvivorsScoreProgressItem"),
    REWARD_ITEM_WIDTH = 108;
class SurvivorsScoreProgressPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ProgressLayout = void 0, this.ProgressBarWidth = 0, this.OnClickToGet =
            void 0, this.lx_ = () => {
                var e = new SurvivorsScoreProgressItem_1.SurvivorsScoreProgressItem;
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
    async RefreshProgressItem(s, r) {
        this.GetText(0)
            .SetText(s.toString()), this.GetSprite(3)
            .SetChangeColor(0 < s, this.GetSprite(3)
                .changeColor);
        let t = 0,
            i = 0;
        var o, a, u, h = r.length;
        for (let e = 0; e < h; e++) r[e].IsAchieved(s) ? t += 1 / h : s <= (o = 0 < e ? r[e - 1].Goal : 0) || (
            a = r[e].Goal, u = this.ProgressBarWidth / h - REWARD_ITEM_WIDTH, i = u * ((s - o) / (a - o)) /
            this.ProgressBarWidth);
        this.GetSprite(4)
            .SetFillAmount(t + i), await this.ProgressLayout.RefreshByDataAsync(r)
    }
}
exports.SurvivorsScoreProgressPanel = SurvivorsScoreProgressPanel;
//# sourceMappingURL=SurvivorsScoreProgressPanel.js.map
