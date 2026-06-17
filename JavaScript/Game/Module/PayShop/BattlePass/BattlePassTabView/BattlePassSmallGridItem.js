"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattlePassSmallGridItem = void 0;
const CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
class BattlePassSmallGridItem extends CommonItemSmallItemGrid_1.CommonItemSmallItemGrid {
    RefreshItem(e, t) {
        var m = e[1],
            e = {
                Data: e,
                Type: 4,
                ItemConfigId: e[0].ItemId,
                BottomText: 0 < m ? "" + m : "",
                IsReceivedVisible: 2 === t,
                IsLockVisible: 0 === t,
                IsReceivableVisible: 1 === t
            };
        this.Apply(e)
    }
    OnExtendToggleClicked() {}
}
exports.BattlePassSmallGridItem = BattlePassSmallGridItem;
//# sourceMappingURL=BattlePassSmallGridItem.js.map
