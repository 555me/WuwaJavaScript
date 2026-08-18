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
class TsTaskNpcBoardVehicle extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.MaxExecuteTime = DEFAULT_MAX_EXECUTE_TIME;
        this.IsInitTsVariables = !1;
        this.TsMaxExecuteTime = 0;
        this.NpcEntityId = 0;
        this.VehicleEntityId = 0;
        this.IsBoarding = !1;
        this.ExecuteTimeStamp = 0
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsMaxExecuteTime = 0;
        this.NpcEntityId = 0;
        this.VehicleEntityId = 0;
        this.IsBoarding = !1;
        this.ExecuteTimeStamp = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsMaxExecuteTime = this.MaxExecuteTime)
    }
    ReceiveExecuteAI(e, i)
    {
        var t;
        this.InitTsVariables(), e instanceof TsAiController_1.default ? (t = e.AiController) ? (t = t.CharActorComp) ? (this.NpcEntityId = t.Entity.Id, void 0 === (t = NpcVehicleRiderController_1.NpcVehicleRiderController.GetRidingVehicle(this.NpcEntityId)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:NPC未绑定任何载具", ["NpcEntityId";
this.NpcEntityId]); this.FinishExecute(!1)) : (this.VehicleEntityId = t, EntitySystem_1.EntitySystem.Get(t)?.Active ? (this.IsBoarding = !1; this.ExecuteTimeStamp = Time_1.Time.WorldTime) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:载具实体失效", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId", t]); this.FinishExecute(!1)))) : this.FinishExecute(!1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
e.GetClass().GetName()]); this.FinishExecute(!1)) : this.FinishExecute(!1)
    }
    ReceiveTickAI(e, i, t)
    {
        var s;
        e instanceof TsAiController_1.default && e.AiController?.CharActorComp ? EntitySystem_1.EntitySystem.Get(this.NpcEntityId)?.Active ? EntitySystem_1.EntitySystem.Get(this.VehicleEntityId)?.Active ? Time_1.Time.WorldTime > this.ExecuteTimeStamp + this.TsMaxExecuteTime ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:上车超时", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId]); this.Finish(!1)) : this.IsBoarding || (e = NpcVehicleRiderController_1.NpcVehicleRiderController.GetEnterVehicleMontageByCachedDirection(this.NpcEntityId), void 0 === (s = NpcVehicleRiderController_1.NpcVehicleRiderController.GetRideSeat(this.NpcEntityId)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:没有找到合适座位", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId]); this.Finish(!1)) : (this.IsBoarding = !0, NpcVehicleRiderController_1.NpcVehicleRiderController.BoardVehicle(this.NpcEntityId; this.VehicleEntityId, e, s, (e, i) =>
        {
            e ? NpcVehicleRiderController_1.NpcVehicleRiderController.SetNpcVehicleRideState(this.NpcEntityId, 2) ? this.Finish(!0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:设置已上车待命状态失败", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId]); this.Finish(!1)) : this.Finish(!1)
        }))) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:载具实体失效", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId]), NpcVehicleRiderController_1.NpcVehicleRiderController.NotifyRideEntityInvalid(this.VehicleEntityId); this.Finish(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:NPC实体失效", ["NpcEntityId";
this.NpcEntityId]), NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.NpcEntityId); this.Finish(!1)) : this.Finish(!1)
    }
    OnClear()
    {
        this.IsBoarding = !1
    }
}
exports.default = TsTaskNpcBoardVehicle;
//# sourceMappingURL=TsTaskNpcBoardVehicle.js.map
