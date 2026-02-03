"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleUiSpecialRoleDataAiMiSi = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    BattleUiSpecialRoleDataBase_1 = require("./BattleUiSpecialRoleDataBase");
class BattleUiSpecialRoleDataAiMiSi extends BattleUiSpecialRoleDataBase_1.BattleUiSpecialRoleDataBase {
    constructor() {
        super(...arguments), this.bHa = !1
    }
    OnInit() {
        this.bHa = this.RoleData?.ActorComp?.IsAutonomousProxy ?? !1, this.bHa && this.Lri()
    }
    OnClear() {
        this.bHa = !1, this.Lri()
    }
    Lri() {
        this.bHa ? ControllerHolder_1.ControllerHolder.HudUnitController.TryCreateHud(10) : ControllerHolder_1.ControllerHolder.HudUnitController.TryDestroyHud(10)
    }
}
exports.BattleUiSpecialRoleDataAiMiSi = BattleUiSpecialRoleDataAiMiSi;
//# sourceMappingURL=BattleUiSpecialRoleDataAiMiSi.js.map