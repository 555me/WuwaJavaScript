"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleUiSpecialRoleDataAiMiSi = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    BattleUiSpecialRoleDataBase_1 = require("./BattleUiSpecialRoleDataBase");
class BattleUiSpecialRoleDataAiMiSi extends BattleUiSpecialRoleDataBase_1.BattleUiSpecialRoleDataBase {
    constructor() {
        super(...arguments), this.bHa = !1
    }
    OnInit() {
        var e;
        this.bHa = this.RoleData?.ActorComp?.IsAutonomousProxy ?? !1, this.bHa && (e = ModelManager_1
            .ModelManager.BattleUiModel.GetCount(0) + 1, ModelManager_1.ModelManager.BattleUiModel.SetCount(
                0, e), ControllerHolder_1.ControllerHolder.HudUnitController.TryCreateHud(10))
    }
    OnClear() {
        var e;
        this.bHa && (this.bHa = !1, e = Math.max(ModelManager_1.ModelManager.BattleUiModel.GetCount(0) - 1, 0),
                ModelManager_1.ModelManager.BattleUiModel.SetCount(0, e), e <= 0) && ControllerHolder_1
            .ControllerHolder.HudUnitController.TryDestroyHud(10)
    }
}
exports.BattleUiSpecialRoleDataAiMiSi = BattleUiSpecialRoleDataAiMiSi;
//# sourceMappingURL=BattleUiSpecialRoleDataAiMiSi.js.map
