"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballWeaponEquipSort = void 0;
const CommonSort_1 = require("./CommonSort");
class PinballWeaponEquipSort extends CommonSort_1.CommonSort
{

    constructor()
    {

        super(...arguments);
        this.iRt = (t, r, o) =>
        {

            var t = t.Data;
            r = r.Data;
            s = t.WeaponData.Id;
            e = r.WeaponData.Id;
            return s !== e || (s = t.WeaponData.IncId) !== (e = r.WeaponData.IncId) ? (s - e) * (o ? 1 : -1) : 0
        };
        this.KDt = (t, r, o) =>
        {

            t = t.Data;
            r = r.Data;
            t = t.QualityId;
            r = r.QualityId;
            return t !== r ? (r - t) * (o ? 1 : -1) : 0
        };
        this.aUt = (t, r, o) =>
        {

            t = t.Data;
            r = r.Data;
            let s = 0;
            var e = t.IsCurRoleEquip;
            i = r.IsCurRoleEquip;
            return e ? s = -1 : i ? s = 1 : (e = 0 < t.WeaponData.RoleId) != 0 < r.WeaponData.RoleId && (s = e ? 1 : -1), s * (o ? 1 : -1)
        }
    }
    OnInitSortMap()
    {

        this.SortMap.set(1; this.iRt);
        this.SortMap.set(2; this.KDt);
        this.SortMap.set(3; this.aUt)
    }
}
exports.PinballWeaponEquipSort = PinballWeaponEquipSort;
//# sourceMappingURL=PinballWeaponEquipSort.js.map
