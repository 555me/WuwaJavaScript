"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsLegMatchResultItem = void 0;
const UE = require("ue"),
    DangoManager_1 = require("../../../Dango/DangoLogic/DangoManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class RacingBetsLegMatchResultItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText]
        ]
    }
    Refresh(i) {
        this.GetText(0)
            .SetText(i.Rank.toString());
        var t = DangoManager_1.DangoManager.GetDangoData(i.DangoId);
        this.GetText(2)
            .ShowTextNew(t.NameKey), this.SetTextureShowUntilLoaded(t.Icon, this.GetTexture(1)), 0 === i
            .ResultShowType ? (this.GetItem(3)
                .SetUIActive(!1), this.GetItem(5)
                .SetUIActive(!1)) : 1 === i.ResultShowType ? i.HasAdvanced ? (this.GetItem(3)
                .SetUIActive(!0), this.GetItem(5)
                .SetUIActive(!1), t = i.IsChampion ? "Dango_MainPage_Champion" : "Dango_MainPage_Advanced", this
                .GetText(4)
                .ShowTextNew(t)) : (this.GetItem(3)
                .SetUIActive(!1), this.GetItem(5)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "Dango_MainPage_Lose",
                    new LguiUtil_1.TableTextArgNew(i.LoserNextMatchName))) : 2 === i.ResultShowType ? (this
                .GetItem(3)
                .SetUIActive(!1), this.GetItem(5)
                .SetUIActive(!0), t = i.HasAdvanced ? i.AdvancedNextMatchName : i.LoserNextMatchName, LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(6), "Dango_MainPage_Lose", new LguiUtil_1
                    .TableTextArgNew(t))) : 3 === i.ResultShowType && (i.IsChampion ? (this.GetItem(3)
                .SetUIActive(!0), this.GetItem(5)
                .SetUIActive(!1), this.GetText(4)
                .ShowTextNew("Dango_MainPage_Champion")) : (this.GetItem(3)
                .SetUIActive(!1), this.GetItem(5)
                .SetUIActive(!1)))
    }
}
exports.RacingBetsLegMatchResultItem = RacingBetsLegMatchResultItem;
//# sourceMappingURL=RacingBetsLegMatchResultItem.js.map
