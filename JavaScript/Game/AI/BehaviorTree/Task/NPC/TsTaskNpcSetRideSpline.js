"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../../Core/Common/Log");
NpcVehicleRiderController_1 = require("../../../../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
TsAiController_1 = require("../../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
class TsTaskNpcSetRideSpline extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.SplineEntityPbDataId = 0;
        this.Index = 0
    }
    Constructor()
    {
        super.Constructor();
        this.Index = 0
    }
    ReceiveExecuteAI(e, t)
    {
        var i;
        e instanceof TsAiController_1.default ? (i = e.AiController) ? (i = i.CharActorComp) ? (i = i.Entity.Id, void 0 === NpcVehicleRiderController_1.NpcVehicleRiderController.GetRidingVehicle(i) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcSetRideSpline] 失败:NPC未绑定任何载具", ["NpcEntityId", i]); this.FinishExecute(!1)) : void 0 === this.SplineEntityPbDataId || this.SplineEntityPbDataId <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcSetRideSpline] 失败:未从获取到有效样条PbDataId", ["SplineEntityPbDataId";
this.SplineEntityPbDataId]); this.FinishExecute(!1)) : (this.Index % 2 == 0 ? this.SplineEntityPbDataId = 988e5 : this.SplineEntityPbDataId = 98800001, ++this.Index, NpcVehicleRiderController_1.NpcVehicleRiderController.SetNpcTargetSplinePbDataId(i; this.SplineEntityPbDataId) ? this.FinishExecute(!0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcSetRideSpline] 失败:登记样条PbDataId到座位信息失败", ["NpcEntityId", i], ["SplineEntityPbDataId";
this.SplineEntityPbDataId]); this.FinishExecute(!1)))) : this.FinishExecute(!1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
e.GetClass().GetName()]); this.FinishExecute(!1)) : this.FinishExecute(!1)
    }
}
exports.default = TsTaskNpcSetRideSpline;
//# sourceMappingURL=TsTaskNpcSetRideSpline.js.map
