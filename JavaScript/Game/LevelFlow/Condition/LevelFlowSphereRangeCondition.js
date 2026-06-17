"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowSphereRangeCondition = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelFlowConditionBase_1 = require("./LevelFlowConditionBase");
class LevelFlowSphereRangeCondition extends LevelFlowConditionBase_1.LevelFlowConditionBase {
    constructor() {
        super(...arguments), this.Tq_ = 0, this.bG = Vector_1.Vector.ZeroVectorProxy, this.Xoi = void 0
    }
    Init(e, o) {
        var t;
        return Global_1.Global.BaseCharacter ? (t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(
                Global_1.Global.BaseCharacter.EntityId))
            ?.Valid ? (this.Xoi = t.Entity.CheckGetComponent(1), this.Xoi && (this.Tq_ = e * e, this.bG = o)) :
            Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "Invalid EntityId", ["targetEntityId",
                Global_1.Global.BaseCharacter.EntityId
            ]) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "Invalid BaseCharacter"), this
    }
    OnTick(e) {
        this.Xoi?.Valid ? Vector_1.Vector.DistSquared(this.Xoi.ActorLocationProxy, this.bG) <= this.Tq_ && this
            .FinishExecute(!0) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                "TargetActorComponent is invalid"), this.FinishExecute(!1))
    }
}
exports.LevelFlowSphereRangeCondition = LevelFlowSphereRangeCondition;
//# sourceMappingURL=LevelFlowSphereRangeCondition.js.map
