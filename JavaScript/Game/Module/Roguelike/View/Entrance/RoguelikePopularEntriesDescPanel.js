"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikePopularEntriesDescPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    RoguelikePopularEntryDesc_1 = require("./RoguelikePopularEntryDesc");
class RoguelikePopularEntriesDescPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Gxt = void 0, this.OnMultiplierChange = void 0, this._su = () =>
            new RoguelikePopularEntryDesc_1.RoguelikePopularEntryDesc, this.Jmi = () => {
                this.OnMultiplierChange?.(!1)
            }, this.und = () => {
                this.OnMultiplierChange?.(!0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.Jmi],
            [4, this.und]
        ]
    }
    OnStart() {
        this.Gxt = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this._su)
    }
    async Init(e) {
        await this.Gxt.RefreshByDataAsync(e.GetEntriesOverviewIdList()), this.Refresh(e)
    }
    Refresh(i) {
        var t = this.Gxt?.GetScrollItemList() ?? [],
            s = [],
            r = [];
        let l = -1;
        for (let e = 0; e < t.length; e++) {
            var o = t[e],
                o = (s.push(o.ShowState), i.GetOverviewIdActiveState(o.OverviewId));
            r.push(o), o && (l = e)
        }
        let a = !1;
        for (let e = 0; e < t.length; e++)
            if (e !== l && !s[e] && r[e]) {
                a = !0;
                break
            } for (let e = 0; e < t.length; e++) {
            var n = t[e];
            n.Reset(), n.RefreshState(r[e], a)
        }
        var e = i.CurrentEntriesGroupData.GetConfig();
        this.GetText(2)
            .SetText((e.Rate / 100)
                .toString() + "%"), this.GetText(2)
            .SetColor(UE.Color.FromHex(e.RateColor)), this.GetButton(3)
            .SetSelfInteractive(i.IsReduceMultiplierAvailable), this.GetButton(4)
            .SetSelfInteractive(i.IsAddMultiplierAvailable)
    }
}
exports.RoguelikePopularEntriesDescPanel = RoguelikePopularEntriesDescPanel;
//# sourceMappingURL=RoguelikePopularEntriesDescPanel.js.map
