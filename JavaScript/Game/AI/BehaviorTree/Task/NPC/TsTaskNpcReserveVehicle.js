"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../../Core/Common/Log");
NpcVehicleRiderController_1 = require("../../../../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
BlackboardController_1 = require("../../../../World/Controller/BlackboardController");
TsAiController_1 = require("../../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
class TsTaskNpcReserveVehicle extends TsTaskAbortImmediatelyBase_1.default
{
    Constructor()
    {
        super.Constructor()
    }
    ReceiveExecuteAI(e, r)
    {
        var o;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("BehaviorTree", 105, "尝试绑定"), e instanceof TsAiController_1.default && (e = e.AiController?.CharActorComp) ? (e = e.Entity.Id, void 0 === (o = BlackboardController_1.BlackboardController.GetIntValueByEntity(e, NpcVehicleRiderController_1.NpcVehicleRiderController.SearchedVehicleBlackboardKey)) || o <= 0 ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 105, "黑板中没有可用载具", ["vehicleEntityId", o]); this.FinishExecute(!1)) : NpcVehicleRiderController_1.NpcVehicleRiderController.TryReserveVehicle(e, o) ? NpcVehicleRiderController_1.NpcVehicleRiderController.SetNpcVehicleRideState(e, 1) ? this.FinishExecute(!0) : (NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(e), Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 105, "置前往状态失败，回滚预占", ["npcEntityId", e], ["vehicleEntityId", o]); this.FinishExecute(!1)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 105, "预占载具失败", ["npcEntityId", e], ["vehicleEntityId", o]); this.FinishExecute(!1))) : this.FinishExecute(!1)
    }
}
exports.default = TsTaskNpcReserveVehicle;
//# sourceMappingURL=TsTaskNpcReserveVehicle.js.map
