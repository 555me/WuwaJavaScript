"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeaponHandBookSort = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    CommonSort_1 = require("./CommonSort");
class WeaponHandBookSort extends CommonSort_1.CommonSort {
    constructor() {
        super(...arguments), this.KDt = (o, r, e) => {
            var n = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(o)
                .QualityId,
                t = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(r)
                .QualityId;
            return n !== t ? (n - t) * (e ? 1 : -1) : r - o
        }
    }
    OnInitSortMap() {
        this.SortMap.set(1, this.KDt)
    }
}
exports.WeaponHandBookSort = WeaponHandBookSort;
//# sourceMappingURL=WeaponHandBookSort.js.map
