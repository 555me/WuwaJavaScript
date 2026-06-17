"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MapMarkProgressItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MapMarkProgressItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.DNl = void 0, this.d_d = s => {
            this.DNl?.SetProgressCallback(s), this.GetText(1)
                .SetText((s / this.DNl.ProgressMax * 100)
                    .toFixed(0))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UISliderComponent]
        ]
    }
    Refresh(s) {
        this.DNl = s, this.GetText(0)
            .ShowTextNew(s.NameId);
        var t = s.Progress,
            r = this.GetSlider(2);
        r.SetMinValue(s.ProgressMin, !1, !1), r.SetMaxValue(s.ProgressMax, !1, !1), r.SetValue(t, !0), r
            .OnValueChangeCb.Bind(this.d_d), this.GetText(1)
            .SetText((t / this.DNl.ProgressMax * 100)
                .toFixed(0))
    }
}
exports.MapMarkProgressItem = MapMarkProgressItem;
//# sourceMappingURL=MapMarkProgressItem.js.map
