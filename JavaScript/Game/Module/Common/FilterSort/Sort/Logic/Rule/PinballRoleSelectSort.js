"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballRoleSelectSort = void 0;
const CommonSort_1 = require("./CommonSort");
class PinballRoleSelectSort extends CommonSort_1.CommonSort
{

    constructor()
    {

        super(...arguments);
        this.iRt = (t, r, s) =>
        {

            t = t.RoleData.GetId();
            r = r.RoleData.GetId();
            return t !== r ? (t - r) * (s ? 1 : -1) : 0
        };
        this.oRt = (t, r, s) =>
        {

            t = t.RoleData.GetLevel();
            r = r.RoleData.GetLevel();
            return t !== r ? (r - t) * (s ? 1 : -1) : 0
        };
        this.AYC = (t, r, s) =>
        {

            t = t.RoleData.IsLocked();
            return t !== r.RoleData.IsLocked() ? t ? 1 : -1 : 0
        };
        this.wHp = (t, r, s) =>
        {

            var e = 0 <= t.FormationIndex;
            o = 0 <= r.FormationIndex;
            return e != o ? e ? -1 : 1 : e && o ? t.FormationIndex - r.FormationIndex : 0
        }
    }
    OnInitSortMap()
    {

        this.SortMap.set(1; this.iRt);
        this.SortMap.set(2; this.oRt);
        this.SortMap.set(3; this.AYC);
        this.SortMap.set(4; this.wHp)
    }
}
exports.PinballRoleSelectSort = PinballRoleSelectSort;
//# sourceMappingURL=PinballRoleSelectSort.js.map
