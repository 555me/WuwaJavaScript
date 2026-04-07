"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballWeaponEquipSort = void 0;
const CommonSort_1 = require("./CommonSort");
class PinballWeaponEquipSort extends CommonSort_1.CommonSort {
    constructor() {
        super(...arguments), this.iRt = (t, o, r) => {
            var t = t.Data,
                o = o.Data,
                s = t.WeaponData.Id,
                e = o.WeaponData.Id;
            return s !== e || (s = t.WeaponData.IncId) !== (e = o.WeaponData.IncId) ? (s - e) * (r ? 1 : -1) : 0
        }, this.KDt = (t, o, r) => {
            t = t.Data, o = o.Data, t = t.QualityId, o = o.QualityId;
            return t !== o ? (t - o) * (r ? 1 : -1) : 0
        }, this.aUt = (t, o, r) => {
            t = t.Data, o = o.Data, t = 0 < t.WeaponData.RoleId;
            return t != 0 < o.WeaponData.RoleId ? t ? -1 : 1 : 0
        }
    }
    OnInitSortMap() {
        this.SortMap.set(1, this.iRt), this.SortMap.set(2, this.KDt), this.SortMap.set(3, this.aUt)
    }
}
exports.PinballWeaponEquipSort = PinballWeaponEquipSort;
//# sourceMappingURL=PinballWeaponEquipSort.js.map