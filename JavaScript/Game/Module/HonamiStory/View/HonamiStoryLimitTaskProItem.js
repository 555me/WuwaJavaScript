"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryLimitTaskProItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    HonamiStoryLimitTaskScoreItem_1 = require("./HonamiStoryLimitTaskScoreItem"),
    FIRST_OFFSET = 410;
class HonamiStoryLimitTaskProItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ZGl = void 0, this.OnClickToGet = void 0, this.kim = () => {
            var e = new HonamiStoryLimitTaskScoreItem_1.HonamiStoryLimitTaskScoreItem;
            return e.OnClickToGet = this.OnClickToGet, e
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.ZGl = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.kim, this.GetItem(3)
            .GetOwner())
    }
    async RefreshAsync(i, s) {
        this.GetText(0)
            .SetText(i.toString());
        var r = s.length,
            e = this.GetSprite(1)
            .GetWidth(),
            e = FIRST_OFFSET / e,
            o = (1 - e) / r,
            e = e + o,
            a = s[0].Score;
        let n = 0;
        if (i <= a) n = i / a * e;
        else {
            n = e;
            let t = a;
            for (let e = 1; e < r; e++) {
                if (!(i >= s[e].Score)) {
                    var m = s[e].Score,
                        m = (i - t) / (m - t);
                    n += o * m;
                    break
                }
                n += o, t = s[e].Score
            }
        }
        this.GetSprite(1)
            .SetFillAmount(n), await this.ZGl.RefreshByDataAsync(s)
    }
}
exports.HonamiStoryLimitTaskProItem = HonamiStoryLimitTaskProItem;
//# sourceMappingURL=HonamiStoryLimitTaskProItem.js.map
