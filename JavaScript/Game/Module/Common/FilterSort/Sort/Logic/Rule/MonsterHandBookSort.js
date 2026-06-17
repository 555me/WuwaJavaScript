"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MonsterHandBookSort = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    CommonSort_1 = require("./CommonSort");
class MonsterHandBookSort extends CommonSort_1.CommonSort {
    constructor() {
        super(...arguments), this.VDt = (o, r, e) => {
            var o = ConfigManager_1.ConfigManager.HandBookConfig?.GetMonsterHandBookConfigById(o),
                r = ConfigManager_1.ConfigManager.HandBookConfig?.GetMonsterHandBookConfigById(r),
                t = o?.Type ?? 0,
                n = r?.Type ?? 0;
            return t !== n ? (t - n) * (e ? 1 : -1) : (t = o?.SortId ?? 0) !== (n = r?.SortId ?? 0) ? (n -
                t) * (e ? 1 : -1) : 0
        }
    }
    OnInitSortMap() {
        this.SortMap.set(1, this.VDt)
    }
}
exports.MonsterHandBookSort = MonsterHandBookSort;
//# sourceMappingURL=MonsterHandBookSort.js.map
