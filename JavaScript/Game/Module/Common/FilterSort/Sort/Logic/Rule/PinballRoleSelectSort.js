"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleSelectSort = void 0;
const CommonSort_1 = require("./CommonSort");
class PinballRoleSelectSort extends CommonSort_1.CommonSort {
    constructor() {
        super(...arguments), this.iRt = (t, e, o) => {
            t = t.RoleData.GetId(), e = e.RoleData.GetId();
            return t !== e ? (t - e) * (o ? 1 : -1) : 0
        }, this.oRt = (t, e, o) => {
            t = t.RoleData.GetLevel(), e = e.RoleData.GetLevel();
            return t !== e ? (t - e) * (o ? 1 : -1) : 0
        }, this.zjC = (t, e, o) => {
            t = t.RoleData.IsLocked();
            return t !== e.RoleData.IsLocked() ? t ? 1 : -1 : 0
        }
    }
    OnInitSortMap() {
        this.SortMap.set(1, this.iRt), this.SortMap.set(2, this.oRt), this.SortMap.set(3, this.zjC)
    }
}
exports.PinballRoleSelectSort = PinballRoleSelectSort;
//# sourceMappingURL=PinballRoleSelectSort.js.map