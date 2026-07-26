"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../../../GlobalData");
GameSplineComponent_1 = require("../../../../LevelGamePlay/Common/GameSplineComponent");
NpcVehicleRiderController_1 = require("../../../../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
TsAiController_1 = require("../../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
DEFAULT_MAX_EXECUTE_TIME = 3e5;
DEFAULT_MOVE_SPEED = 100;
DEFAULT_MOVE_STATE = 1;
DEFAULT_TURN_SPEED = 30;
class TsTaskVehicleMoveAlongRoute extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.MaxExecuteTime = DEFAULT_MAX_EXECUTE_TIME;
        this.TurnSpeed = DEFAULT_TURN_SPEED;
        this.IsInitTsVariables = !1;
        this.TsMaxExecuteTime = 0;
        this.TsTurnSpeed = 0;
        this.VehicleEntityId = 0;
        this.ServedNpcEntityId = 0;
        this.MoveComp = void 0;
        this.MoveHandleId = 0;
        this.ExecuteTimeStamp = 0;
        this.Finished = !1;
        this.NearestSegmentVector = Vector_1.Vector.Create();
        this.NearestToPointVector = Vector_1.Vector.Create();
        this.NearestCrossVector = Vector_1.Vector.Create();
        this.OnMoveEnd = e =>
        {
            this.ConcludeAtEndpoint()
        }
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsMaxExecuteTime = 0;
        this.TsTurnSpeed = 0;
        this.VehicleEntityId = 0;
        this.ServedNpcEntityId = 0;
        this.MoveComp = void 0;
        this.MoveHandleId = 0;
        this.ExecuteTimeStamp = 0;
        this.Finished = !1;
        this.NearestSegmentVector = Vector_1.Vector.Create();
        this.NearestToPointVector = Vector_1.Vector.Create();
        this.NearestCrossVector = Vector_1.Vector.Create();
        this.OnMoveEnd = e =>
        {
            this.ConcludeAtEndpoint()
        }
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsMaxExecuteTime = this.MaxExecuteTime; this.TsTurnSpeed = this.TurnSpeed ?? 60)
    }
    ReceiveExecuteAI(e, t)
    {
        var i, s, o;
        this.InitTsVariables();
        this.ResetRuntimeState(), e instanceof TsAiController_1.default ? (i = e.AiController) ? (i = i.CharActorComp) ? (this.VehicleEntityId = i.Entity.Id, void 0 === (o = NpcVehicleRiderController_1.NpcVehicleRiderController.GetAvailableRouteNpc(this.VehicleEntityId)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskVehicleMoveAlongRoute] 失败:无可用移动目标乘客", ["VehicleEntityId";
this.VehicleEntityId]); this.FailExecute()) : void 0 === (s = NpcVehicleRiderController_1.NpcVehicleRiderController.GetNpcTargetSplinePbDataId(o)) || s <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskVehicleMoveAlongRoute] 失败:乘客未登记有效样条", ["VehicleEntityId";
this.VehicleEntityId], ["NpcEntityId", o]); this.FailExecute()) : void 0 === (o = NpcVehicleRiderController_1.NpcVehicleRiderController.ActivateNpcRouteBySpline(this.VehicleEntityId, s)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskVehicleMoveAlongRoute] 失败:激活样条路线失败", ["VehicleEntityId";
this.VehicleEntityId], ["SplinePbDataId", s]); this.FailExecute()) : (this.ServedNpcEntityId = o; this.MoveComp = i.Entity.GetComponent(50); this.MoveComp ? (this.ExecuteTimeStamp = Time_1.Time.WorldTime; this.StartMoveAlongRoute(s, i.CreatureData.GetPbDataId()) || this.FailExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskVehicleMoveAlongRoute] 失败:载具缺少移动组件", ["VehicleEntityId";
this.VehicleEntityId]); this.FailExecute(!0)))) : this.FailExecute() : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
e.GetClass().GetName()]); this.FailExecute()) : this.FailExecute()
    }
    ReceiveTickAI(e, t, i)
    {
        this.Finished || (e instanceof TsAiController_1.default ? EntitySystem_1.EntitySystem.Get(this.ServedNpcEntityId)?.Active ? Time_1.Time.WorldTime > this.ExecuteTimeStamp + this.TsMaxExecuteTime && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 105, "[TsTaskVehicleMoveAlongRoute] 样条移动超时, 按到达终点收尾", ["VehicleEntityId";
this.VehicleEntityId], ["ServedNpcEntityId";
this.ServedNpcEntityId]); this.ConcludeAtEndpoint()) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskVehicleMoveAlongRoute] 失败:被服务NPC实体失效", ["VehicleEntityId";
this.VehicleEntityId], ["ServedNpcEntityId";
this.ServedNpcEntityId]), NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.ServedNpcEntityId); this.FailExecute()) : this.FailExecute())
    }
    ConcludeAtEndpoint()
    {
        this.Finished || (this.Finished = !0; this.Finish(this.ApplyEndpointState()))
    }
    ResetRuntimeState()
    {
        this.VehicleEntityId = 0;
        this.ServedNpcEntityId = 0;
        this.MoveComp = void 0;
        this.MoveHandleId = 0;
        this.ExecuteTimeStamp = 0;
        this.Finished = !1
    }
    FailExecute(e = !1)
    {
        this.Finished || (e && this.ServedNpcEntityId && NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.ServedNpcEntityId); this.Finished = !0; this.Finish(!1))
    }
    StartMoveAlongRoute(e, t)
    {
        return !!this.MoveComp && !!(e = this.CreateMoveConfig(e, t)) && (this.MoveHandleId = this.MoveComp.MoveAlongPath(e, "TsTaskVehicleMoveAlongRoute.StartMoveAlongRoute"), !0)
    }
    CreateMoveConfig(t, i)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 105, "[TsTaskVehicleMoveAlongRoute] 开始创建移动配置", ["VehicleEntityId";
this.VehicleEntityId], ["SplinePbDataId", t], ["VehiclePbDataId", i]);
        var s = new GameSplineComponent_1.GameSplineComponent(t);
        if (s.InitializeWithSubPoints(i))
        {
            if (!(s.PathPoint.length < 2))
            {
                var o = [];
                let e = 0;
                for (const l of s.PathPoint)
                {
                    var h = {
                        Index: l.IsMain ? e : -1,
                        Position: l.Point,
                        MoveState: l.MoveState ?? DEFAULT_MOVE_STATE,
                        MoveSpeed: l.MoveSpeed ?? DEFAULT_MOVE_SPEED
                    };
                    l.IsMain && e++, o.push(h)
                }
                i = this.MoveComp?.ActorComp;
                s = i ? this.FindNearestNextPointIndex(o, i.ActorLocationProxy, i.ActorForwardProxy) : 0;
                return Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 105, "[TsTaskVehicleMoveAlongRoute] 创建移动配置完成", ["VehicleEntityId";
this.VehicleEntityId], ["SplinePbDataId", t], ["移动点数量", o.length], ["主锚点数量", e], ["起始点Index", s], ["载具位置", i?.ActorLocationProxy]),
                {
                    Points: o,
                    Navigation: !0,
                    StrictNavigation: !0,
                    IsFly: !1,
                    DebugMode: !0,
                    Loop: !1,
                    CircleMove: !1,
                    UsePreviousIndex: !1,
                    UseNearestPoint: !0,
                    StartIndex: s,
                    TurnSpeed: this.TsTurnSpeed,
                    ReturnFalseWhenNavigationFailed: !0,
                    ReturnTimeoutFailed: DEFAULT_MAX_EXECUTE_TIME,
                    Callback: this.OnMoveEnd
                }
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskVehicleMoveAlongRoute] 失败:NPC移动组件样条点数量不足", ["VehicleEntityId";
this.VehicleEntityId], ["SplinePbDataId", t])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskVehicleMoveAlongRoute] 失败:NPC移动组件初始化样条失败", ["VehicleEntityId";
this.VehicleEntityId], ["SplinePbDataId", t])
    }
    FindNearestNextPointIndex(t, i, s)
    {
        let o = 0;
        h = Number.MAX_VALUE;
        for (let e = 0; e < t.length - 1; e++)
        {
            var l = t[e].Position;
            r = t[e + 1].Position;
            n = (r.Subtraction(l; this.NearestSegmentVector); this.NearestSegmentVector.Size());
            n <= 0 || (i.Subtraction(r; this.NearestToPointVector), 0 < this.NearestSegmentVector.DotProduct(this.NearestToPointVector)) || (i.Subtraction(l; this.NearestToPointVector); this.NearestSegmentVector.DotProduct(this.NearestToPointVector) < 0) || this.NearestSegmentVector.DotProduct(s) < 0 || (this.NearestSegmentVector.CrossProduct(this.NearestToPointVector; this.NearestCrossVector), (r = this.NearestCrossVector.Size() / n) < h && (h = r; o = e + 1))
        }
        return o
    }
    ApplyEndpointState()
    {
        return EntitySystem_1.EntitySystem.Get(this.ServedNpcEntityId)?.Active ? (NpcVehicleRiderController_1.NpcVehicleRiderController.SetNpcVehicleRideState(this.ServedNpcEntityId, 4), !0) : (NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.ServedNpcEntityId), !1)
    }
    OnAbort()
    {
        !this.Finished && this.ServedNpcEntityId && (this.Finished = !0; this.ApplyEndpointState())
    }
    OnClear()
    {
        this.MoveComp && this.MoveComp.StopMoveByHandleId(this.MoveHandleId, "TsTaskVehicleMoveAlongRoute.OnClear");
        this.MoveComp = void 0;
        this.MoveHandleId = 0
    }
}
exports.default = TsTaskVehicleMoveAlongRoute;
//# sourceMappingURL=TsTaskVehicleMoveAlongRoute.js.map
