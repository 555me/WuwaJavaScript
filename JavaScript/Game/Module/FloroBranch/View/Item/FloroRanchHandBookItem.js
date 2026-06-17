"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchHandBookItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FloroRanchHandBookSmallSlotItem_1 = require("./FloroRanchHandBookSmallSlotItem");
class FloroRanchHandBookItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.uPu = void 0, this.ActivityDataType = 0, this.OnClickCallback = t => {}, this
            .IsSelectedItem = void 0, this.cPu = () => {
                var t = new FloroRanchHandBookSmallSlotItem_1.FloroRanchHandBookSmallSlotItem;
                return t.SetActivityDataType(this.ActivityDataType), t.BindClickCallback(this.OnClickCallback),
                    t
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIGridLayout],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.uPu = new GenericLayout_1.GenericLayout(this.GetGridLayout(3), this.cPu, void 0, !0, !1)
    }
    async RefreshAsync(t, e, i) {
        this.GetItem(1)
            .SetUIActive(0 !== t);
        const r = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.ActivityDataType);
        var o;
        0 === t ? (o = r.GetFloroRanchToyDataList()
                .map(t => r.GetToyUnlockData(t.Id)), await this.uPu.RefreshByDataAsync(o, !0)) : (o = t, t =
                ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRaceData(o), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(2), t.GetRaceName()), this.SetTextureByPath(t.SmallIcon, this
                    .GetTexture(0)), t = r.GetFloroRanchCardDataListByRace(o)
                .map(t => r.GetCardUnlockData(t.Id)), await this.uPu.RefreshByDataAsync(t, !0)), 0 === i && this
            .dPu()
    }
    dPu() {
        var t = this.uPu.GetLayoutItemList()[0];
        !this.IsSelectedItem?.() && t && (this.OnClickCallback(t), this.uPu.SelectGridProxy(0))
    }
}
exports.FloroRanchHandBookItem = FloroRanchHandBookItem;
//# sourceMappingURL=FloroRanchHandBookItem.js.map
