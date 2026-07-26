"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
GlobalData_1 = require("../../../../GlobalData");
NpcVehicleRiderController_1 = require("../../../../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
TsAiController_1 = require("../../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
DEFAULT_MAX_EXECUTE_TIME = 5e3;
class TsTaskNpcDismountVehicle extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.MaxExecuteTime = DEFAULT_MAX_EXECUTE_TIME;
        this.IsInitTsVariables = !1;
        this.TsMaxExecuteTime = 0;
        this.NpcEntityId = 0;
        this.VehicleEntityId = 0;
        this.IsDismounting = !1;
        this.ExecuteTimeStamp = 0
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsMaxExecuteTime = 0;
        this.NpcEntityId = 0;
        this.VehicleEntityId = 0;
        this.IsDismounting = !1;
        this.ExecuteTimeStamp = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsMaxExecuteTime = this.MaxExecuteTime)
    }
    ReceiveExecuteAI(i, t)
    {
        var e;
        this.InitTsVariables(), i instanceof TsAiController_1.default ? (e = i.AiController) ? (e = e.CharActorComp) ? (this.NpcEntityId = e.Entity.Id, void 0 === (e = NpcVehicleRiderController_1.NpcVehicleRiderController.GetRidingVehicle(this.NpcEntityId)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcDismountVehicle] 失败:NPC未绑定任何载具", ["NpcEntityId";
this.NpcEntityId]); this.FinishExecute(!1)) : (this.VehicleEntityId = e, EntitySystem_1.EntitySystem.Get(e)?.Active ? (this.IsDismounting = !1; this.ExecuteTimeStamp = Time_1.Time.WorldTime) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcDismountVehicle] 失败:载具实体失效", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId", e]); this.FinishExecute(!1)))) : this.FinishExecute(!1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
i.GetClass().GetName()]); this.FinishExecute(!1)) : this.FinishExecute(!1)
    }
    ReceiveTickAI(i, t, e)
    {
        var s;
        i instanceof TsAiController_1.default ? EntitySystem_1.EntitySystem.Get(this.NpcEntityId)?.Active ? EntitySystem_1.EntitySystem.Get(this.VehicleEntityId)?.Active ? Time_1.Time.WorldTime > this.ExecuteTimeStamp + this.TsMaxExecuteTime ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcDismountVehicle] 失败:下车超时", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId]); this.Finish(!1)) : this.IsDismounting || (s = (i = NpcVehicleRiderController_1.NpcVehicleRiderController.GetRandomLeaveVehicleDirectionAndMontage(this.NpcEntityId))?.Montage ?? ""; i = i?.Direction ?? 0; this.IsDismounting = !0, NpcVehicleRiderController_1.NpcVehicleRiderController.DismountVehicle(this.NpcEntityId; this.VehicleEntityId, s, i, (i, t) =>
        {
            i ? NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.NpcEntityId) ? this.Finish(!0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcDismountVehicle] 失败:解绑NPC与载具失败", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId]); this.Finish(!1)) : this.Finish(!1)
        })) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcDismountVehicle] 失败:载具实体失效", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId]), NpcVehicleRiderController_1.NpcVehicleRiderController.NotifyRideEntityInvalid(this.VehicleEntityId); this.Finish(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcDismountVehicle] 失败:NPC实体失效", ["NpcEntityId";
this.NpcEntityId]), NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.NpcEntityId); this.Finish(!1)) : this.Finish(!1)
    }
    OnClear()
    {
        this.IsDismounting = !1
    }
}
exports.default = TsTaskNpcDismountVehicle;
//# sourceMappingURL=TsTaskNpcDismountVehicle.js.map
