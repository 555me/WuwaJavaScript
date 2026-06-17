"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowFloaterUseSkillAction = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FollowUtils_1 = require("../../NewWorld/Character/Common/Component/Abilities/Follow/FollowUtils"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowFloaterUseSkillAction extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.wmo = 0
    }
    Init(e) {
        return this.wmo = e, this
    }
    OnExecute() {
        var e, o, l = Global_1.Global.BaseCharacter.CharacterActorComponent.Entity,
            t = l.GetComponent(246);
        t && t.VehicleEntity ? (e = FollowUtils_1.FollowUtils.GetPlayerFollowShooter(ModelManager_1.ModelManager
            .CreatureModel.GetPlayerId())) && e.Entity ? (o = e.Entity.GetComponent(44)) ? (o
            .BeginSkillAsync(this.wmo, {
                Reason: "LevelFlowUseSkillAction"
            }), this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                `LevelFlowFloaterUseSkillAction OnExecute entityId: ${e.Id} not found BaseSkillComponent`),
            this.FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
            `LevelFlowFloaterUseSkillAction OnExecute entityId: ${t.VehicleEntity.Id} not found FollowerEntity`
            ), this.FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
            `LevelFlowFloaterUseSkillAction OnExecute entityId: ${l.Id} not found CharacterDriveVehicleComponent`
            ), this.FinishExecute(!1))
    }
    LogExecuteInfo() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId", this.ActionId], [
            "ActionName", this.constructor.name
        ], ["SkillId", this.wmo])
    }
}
exports.LevelFlowFloaterUseSkillAction = LevelFlowFloaterUseSkillAction;
//# sourceMappingURL=LevelFlowFloaterUseSkillAction.js.map
