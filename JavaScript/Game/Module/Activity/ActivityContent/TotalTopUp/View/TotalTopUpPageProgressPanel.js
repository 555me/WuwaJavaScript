"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpPageProgressPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    TotalTopUpPageGetScoreBtnItem_1 = require("./TotalTopUpPageGetScoreBtnItem");
class TotalTopUpPageProgressPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.dBg = void 0, this.pkg = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            t = this.GetItem(3),
            t = (this.pkg = new TotalTopUpPageGetScoreBtnItem_1.TotalTopUpPageGetScoreBtnItem, this.pkg.CreateByActorAsync(t.GetOwner()));
        e.push(t), await Promise.all(e), this.pkg.OnClickCallback = () => {
            this.dBg?.GotoStore()
        }, this.pkg.SetUiActive(!0)
    }
    Refresh(e) {
        this.dBg = e, this.GetText(0)?.SetText("" + e.CurrentScore);
        this.GetText(1)?.SetText("" + e.NextScore);
        var t = this.GetSprite(2),
            s = e.ProgressPercent,
            t = (t?.SetFillAmount(s), 1 <= e.ProgressPercent);
        this.GetItem(5)?.SetUIActive(t), this.GetItem(4)?.SetUIActive(!t)
    }
}
exports.TotalTopUpPageProgressPanel = TotalTopUpPageProgressPanel;
//# sourceMappingURL=TotalTopUpPageProgressPanel.js.map