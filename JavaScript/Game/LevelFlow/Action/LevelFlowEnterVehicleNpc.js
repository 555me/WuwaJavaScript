"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowEnterVehicleNpc = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowEnterVehicleNpc extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.OPt = void 0, this.M6l = e => {
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.OPt.Target)
                ?.Entity;
            e.VehicleEntity && e.VehicleEntity.Id === t?.Id && this.FinishExecute(!0)
        }
    }
    Init(e) {
        return this.OPt = e, this
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.M6l)
    }
    OnExecute() {
        this.OPt && this.OPt.Target ? this.CreateWaitEntityTask(this.OPt.Target) : this.FinishExecute(!1)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l)
    }
    ExecuteWhenEntitiesReady() {
        var e, t, i;
        this.OPt ? (e = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity, t = ModelManager_1
            .ModelManager.CreatureModel.GetEntityByPbDataId(this.OPt.Target)
            ?.Entity, e ? t ? (t = t.GetComponent(250)) && (i = e.GetComponent(246)) ? i.IsOnVehicle ? this
            .FinishExecute(!0) : t.TryEnter(e, this.OPt.Seat) || (Log_1.Log.CheckError() && Log_1.Log.Error(
                    "LevelFlow", 58, "进入载具NPC时尝试进入载具失败", ["TargetVehicle", this.OPt.Target]), this
                .FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                "进入载具NPC时获取目标载具实体失败", ["TargetVehicle", this.OPt.Target]), this.FinishExecute(!1)) : (Log_1
                .Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "进入载具NPC时无法获取目标载具"), this
                .FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                "进入载具NPC时无法获取目标乘客"), this.FinishExecute(!1))) : this.FinishExecute(!1)
    }
}
exports.LevelFlowEnterVehicleNpc = LevelFlowEnterVehicleNpc;
//# sourceMappingURL=LevelFlowEnterVehicleNpc.js.map
