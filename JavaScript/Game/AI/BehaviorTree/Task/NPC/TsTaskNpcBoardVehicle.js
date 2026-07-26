"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../../GlobalData");
NpcVehicleRiderController_1 = require("../../../../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
AiContollerLibrary_1 = require("../../../Controller/AiContollerLibrary");
TsAiController_1 = require("../../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
DEFAULT_TURN_SPEED = 180;
DEFAULT_MIN_TURN_ANGLE = 5;
DEFAULT_MAX_EXECUTE_TIME = 5e3;
class TsTaskNpcBoardVehicle extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.TurnSpeed = DEFAULT_TURN_SPEED;
        this.MinAngle = DEFAULT_MIN_TURN_ANGLE;
        this.MaxExecuteTime = DEFAULT_MAX_EXECUTE_TIME;
        this.IsInitTsVariables = !1;
        this.TsTurnSpeed = 0;
        this.TsMinAngle = 0;
        this.TsMaxExecuteTime = 0;
        this.EndForward = void 0;
        this.NpcEntityId = 0;
        this.VehicleEntityId = 0;
        this.IsFacingDone = !1;
        this.IsBoarding = !1;
        this.ExecuteTimeStamp = 0
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsTurnSpeed = 0;
        this.TsMinAngle = 0;
        this.TsMaxExecuteTime = 0;
        this.EndForward = void 0;
        this.NpcEntityId = 0;
        this.VehicleEntityId = 0;
        this.IsFacingDone = !1;
        this.IsBoarding = !1;
        this.ExecuteTimeStamp = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsTurnSpeed = this.TurnSpeed; this.TsMinAngle = this.MinAngle; this.TsMaxExecuteTime = this.MaxExecuteTime; this.EndForward = Vector_1.Vector.Create())
    }
    ReceiveExecuteAI(i, t)
    {
        var e;
        this.InitTsVariables(), i instanceof TsAiController_1.default ? (e = i.AiController) ? (e = e.CharActorComp) ? (this.NpcEntityId = e.Entity.Id, void 0 === (e = NpcVehicleRiderController_1.NpcVehicleRiderController.GetRidingVehicle(this.NpcEntityId)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:NPC未绑定任何载具", ["NpcEntityId";
this.NpcEntityId]); this.FinishExecute(!1)) : (this.VehicleEntityId = e, EntitySystem_1.EntitySystem.Get(e)?.Active ? NpcVehicleRiderController_1.NpcVehicleRiderController.GetNpcRideFacingDirection(this.NpcEntityId, e; this.EndForward) ? (this.IsFacingDone = !1; this.IsBoarding = !1; this.ExecuteTimeStamp = Time_1.Time.WorldTime) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:获取上车面向失败", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId", e]); this.FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:载具实体失效", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId", e]); this.FinishExecute(!1)))) : this.FinishExecute(!1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
i.GetClass().GetName()]); this.FinishExecute(!1)) : this.FinishExecute(!1)
    }
    ReceiveTickAI(i, t, e)
    {
        if (i instanceof TsAiController_1.default)
        {
            i = i.AiController;
            if (i?.CharActorComp)
                if (EntitySystem_1.EntitySystem.Get(this.NpcEntityId)?.Active)
                    if (EntitySystem_1.EntitySystem.Get(this.VehicleEntityId)?.Active)
                        if (Time_1.Time.WorldTime > this.ExecuteTimeStamp + this.TsMaxExecuteTime) Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:上车超时", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId]);
            this.Finish(!1);
            else
            {
                var s;
                i = i.CharActorComp;
                if (!this.IsFacingDone)
                {
                    if (MathUtils_1.MathUtils.GetAngleByVectorDot(i.ActorForward; this.EndForward) > this.TsMinAngle) return void AiContollerLibrary_1.AiControllerLibrary.TurnToDirect(i; this.EndForward; this.TsTurnSpeed);
                    this.IsFacingDone = !0
                }
                this.IsBoarding || (i = NpcVehicleRiderController_1.NpcVehicleRiderController.GetEnterVehicleMontageByCachedDirection(this.NpcEntityId), void 0 === (s = NpcVehicleRiderController_1.NpcVehicleRiderController.GetRideSeat(this.NpcEntityId)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:没有找到合适座位", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId]); this.Finish(!1)) : (this.IsBoarding = !0, NpcVehicleRiderController_1.NpcVehicleRiderController.BoardVehicle(this.NpcEntityId; this.VehicleEntityId, i, s, (i, t) =>
                {
                    i ? NpcVehicleRiderController_1.NpcVehicleRiderController.SetNpcVehicleRideState(this.NpcEntityId, 2) ? this.Finish(!0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:设置已上车待命状态失败", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId]); this.Finish(!1)) : this.Finish(!1)
                }, "/Game/Aki/Character/NPC/AlienNPC/Level_A/SA1MuNiuLiuMa/CommonAnim/Montage/Stand_Mount_Montage.Stand_Mount_Montage")))
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:载具实体失效", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId]), NpcVehicleRiderController_1.NpcVehicleRiderController.NotifyRideEntityInvalid(this.VehicleEntityId);
            this.Finish(!1);
            else Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcBoardVehicle] 失败:NPC实体失效", ["NpcEntityId";
this.NpcEntityId]), NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.NpcEntityId);
            this.Finish(!1);
            else this.Finish(!1)
        }
        else this.Finish(!1)
    }
    OnClear()
    {
        this.EndForward?.Reset();
        this.IsFacingDone = !1;
        this.IsBoarding = !1
    }
}
exports.default = TsTaskNpcBoardVehicle;
//# sourceMappingURL=TsTaskNpcBoardVehicle.js.map
