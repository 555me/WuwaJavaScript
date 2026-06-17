"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowFollowShooterReloadConfig = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FollowUtils_1 = require("../../NewWorld/Character/Common/Component/Abilities/Follow/FollowUtils"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowFollowShooterReloadConfig extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.Ueh = StringUtils_1.EMPTY_STRING
    }
    Init(o) {
        return this.Ueh = o, this
    }
    OnExecute() {
        var o = Global_1.Global.BaseCharacter.CharacterActorComponent.Entity,
            e = o.GetComponent(246);
        e && e.VehicleEntity ? (e = FollowUtils_1.FollowUtils.GetPlayerFollowShooter(ModelManager_1.ModelManager
                .CreatureModel.GetPlayerId())
            ?.Entity?.GetComponent(239)) ? (e.AsyncReloadConfig(this.Ueh), this.FinishExecute(!0)) : (Log_1
            .Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                "LevelFlowFollowShooterReloadConfig: shooterComp is null"), this.FinishExecute(!1)) : (Log_1
            .Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                `LevelFlowFollowShooterReloadConfig OnExecute entityId: ${o.Id} not found CharacterDriveVehicleComponent`
                ), this.FinishExecute(!1))
    }
    LogExecuteInfo() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId", this.ActionId], [
            "ActionName", this.constructor.name
        ], ["ConfigPath", this.Ueh])
    }
}
exports.LevelFlowFollowShooterReloadConfig = LevelFlowFollowShooterReloadConfig;
//# sourceMappingURL=LevelFlowFollowShooterReloadConfig.js.map
