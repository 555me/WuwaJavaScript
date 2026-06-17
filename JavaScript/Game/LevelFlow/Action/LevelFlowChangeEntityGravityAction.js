"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowChangeEntityGravityAction = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowChangeEntityGravityAction extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.E0 = 0, this.Axa = void 0
    }
    Init(e, t) {
        return this.E0 = e, this.Axa = t, this
    }
    OnExecute() {
        var e, t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.E0);
        t ? (e = t.Entity.GetComponent(0)) ? (e.GetEntityType() === Protocol_1.Aki.Protocol.kks.HI_ ? t.Entity
            .GetComponent(254)
            ?.SetGravityDirectForVehicle(this.Axa) : t.Entity.GetComponent(50)
            ?.SetGravityDirectWithoutRotate(this.Axa), this.FinishExecute(!0)) : (Log_1.Log.CheckError() &&
            Log_1.Log.Error("LevelFlow", 58, `EntityId: ${this.E0} not found CreatureDataComponent`), this
            .FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
            `EntityId: ${this.E0} not found`), this.FinishExecute(!1))
    }
}
exports.LevelFlowChangeEntityGravityAction = LevelFlowChangeEntityGravityAction;
//# sourceMappingURL=LevelFlowChangeEntityGravityAction.js.map
