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
        super(...arguments), this.F_C = void 0, this.OnClickToGet = void 0, this.kim = () => {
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
            [4, UE.UISprite]
        ]
    }
    OnStart() {
        this.F_C = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.kim, this.GetItem(3).GetOwner())
    }
    Refresh(e, r) {
        var t = r[r.length - 1].Score;
        this.GetText(0).SetText(e.toString()), this.GetSprite(4).SetFillAmount(e / t), this.F_C.RefreshByData(r), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "WheelTower_SeasonScore_TotalScore")
    }
}
exports.WheelTowerSeasonScoreProgressItem = WheelTowerSeasonScoreProgressItem;
//# sourceMappingURL=WheelTowerSeasonScoreProgressItem.js.map