"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSeasonScoreProgressItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    WheelTowerSeasonScoreItem_1 = require("./WheelTowerSeasonScoreItem");
class WheelTowerSeasonScoreProgressItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.F_C = void 0, this.NTC = [], this.OnClickToGet = void 0, this.kim = () => {
            var e = new WheelTowerSeasonScoreItem_1.WheelTowerSeasonScoreItem;
            return e.OnClickToGet = this.OnClickToGet, e
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UISprite]
        ]
    }
    OnStart() {
        this.F_C = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.kim, this.GetItem(3).GetOwner()), this.NTC = [this.GetSprite(4), this.GetSprite(5), this.GetSprite(6), this.GetSprite(7)]
    }
    Refresh(t, e) {
        var s = e[e.length - 1].Score / this.NTC.length;
        for (let e = 0; e < this.NTC.length; e++) {
            var i = this.NTC[e],
                r = (t - e * s) / s,
                r = Math.min(1, Math.max(0, r));
            i.SetFillAmount(r)
        }
        this.GetText(0).SetText(t.toString()), this.F_C.RefreshByData(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "WheelTower_SeasonScore_TotalScore")
    }
}
exports.WheelTowerSeasonScoreProgressItem = WheelTowerSeasonScoreProgressItem;
//# sourceMappingURL=WheelTowerSeasonScoreProgressItem.js.map