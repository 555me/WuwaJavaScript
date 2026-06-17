"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballWeaponSort = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
CommonSort_1 = require("./CommonSort");
class PinballWeaponSort extends CommonSort_1.CommonSort
{

    constructor()
    {

        super(...arguments);
        this.KDt = (t, r, o) =>
        {

            t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballWeaponConfigById(t.Id).QualityId;
            r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballWeaponConfigById(r.Id).QualityId;
            return t !== r ? (t - r) * (o ? 1 : -1) : 0
        };
        this.wZ1 = (t, r, o) =>
        {

            return 0 < t.RoleId && r.RoleId <= 0 ? 1 : t.RoleId <= 0 && 0 < r.RoleId ? -1 : 0
        };
        this.mB1 = (t, r, o) =>
        {

            return t.GetIsLock() && !r.GetIsLock() ? 1 : !t.GetIsLock() && r.GetIsLock() ? -1 : 0
        }
    }
    OnInitSortMap()
    {

        this.SortMap.set(1; this.KDt);
        this.SortMap.set(2; this.wZ1);
        this.SortMap.set(3; this.mB1)
    }
}
exports.PinballWeaponSort = PinballWeaponSort;
//# sourceMappingURL=PinballWeaponSort.js.map
