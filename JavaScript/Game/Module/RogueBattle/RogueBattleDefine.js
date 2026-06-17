"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.fetterTypeIconMap = exports.sortRogueBattleRoleBondUpdateInfo = exports.sortRogueBattleRoleBondInfo =
    void 0;
const sortRogueBattleRoleBondInfo = (e, o) => e.F6n === o.F6n ? e.Whc === o.Whc ? e.v9n - o.v9n : o.Whc - e.Whc : o
    .F6n - e.F6n,
    sortRogueBattleRoleBondUpdateInfo = (exports.sortRogueBattleRoleBondInfo = sortRogueBattleRoleBondInfo, (e, o) => {
        e = e.NewRoleBondInfo, o = o.NewRoleBondInfo;
        return e.F6n === o.F6n ? e.Whc === o.Whc ? e.v9n - o.v9n : o.Whc - e.Whc : o.F6n - e.F6n
    });
exports.sortRogueBattleRoleBondUpdateInfo = sortRogueBattleRoleBondUpdateInfo, exports.fetterTypeIconMap = new Map([
    [0, "T_RogueFetters_03"],
    [1, "T_RogueFetters_02"],
    [2, "T_RogueFetters_01"]
]);
//# sourceMappingURL=RogueBattleDefine.js.map
