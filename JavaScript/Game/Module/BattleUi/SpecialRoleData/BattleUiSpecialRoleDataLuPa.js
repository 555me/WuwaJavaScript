"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleUiSpecialRoleDataLuPa = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    BattleUiSpecialRoleDataBase_1 = require("./BattleUiSpecialRoleDataBase");
class BattleUiSpecialRoleDataLuPa extends BattleUiSpecialRoleDataBase_1.BattleUiSpecialRoleDataBase {
    OnInit() {
        this.RoleData?.ActorComp?.IsAutonomousProxy && ControllerHolder_1.ControllerHolder.HudUnitController
            .TryCreateHud(7)
    }
    OnClear() {
        this.RoleData?.ActorComp?.IsAutonomousProxy && ControllerHolder_1.ControllerHolder.HudUnitController
            .TryDestroyHud(7)
    }
}
exports.BattleUiSpecialRoleDataLuPa = BattleUiSpecialRoleDataLuPa;
//# sourceMappingURL=BattleUiSpecialRoleDataLuPa.js.map
