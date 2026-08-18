"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
GlobalData_1 = require("../../../../GlobalData");
NpcVehicleRiderController_1 = require("../../../../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
TsAiController_1 = require("../../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
DEBUG_BOX_HALF_HEIGHT = 100;
DEBUG_DRAW_DURATION = 15;
DEBUG_DRAW_THICKNESS = 3;
DEBUG_PATH_ARROW_SIZE = 80;
DEBUG_WAYPOINT_RADIUS = 40;
DEBUG_WAYPOINT_SEGMENTS = 12;
obstacleBoxColor = new UE.LinearColor(1, 0, 0, 1);
waypointBoxColor = new UE.LinearColor(1, 1, 0, 1);
waypointColor = new UE.LinearColor(0, 1, 0, 1);
startColor = new UE.LinearColor(1, 0, 1, 1);
pathArrowColor = new UE.LinearColor(0, 1, 1, 1);
class TsTaskNpcMoveToVehicle extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.MoveState = 2;
        this.MoveSpeed = 0;
        this.EndDistance = 100;
        this.EnableDebugDraw = !1;
        this.IsInitTsVariables = !1;
        this.TsMoveState = 0;
        this.TsMoveSpeed = 0;
        this.TsEndDistance = 0;
        this.TargetPath = [];
        this.MoveComp = void 0;
        this.MoveHandleId = 0;
        this.NpcEntityId = 0;
        this.VehicleEntityId = 0;
        this.DebugBoxGeometry = new NpcVehicleRiderController_1.VehicleEnterBoxDebugGeometry;
        this.OnMoveEnd = t =>
        {
            1 === t ? this.Finish(!0) : (this.LogMoveFailed(t); this.Finish(!1))
        }
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsMoveState = 0;
        this.TsMoveSpeed = 0;
        this.TsEndDistance = 0;
        this.TargetPath = [];
        this.MoveComp = void 0;
        this.MoveHandleId = 0;
        this.NpcEntityId = 0;
        this.VehicleEntityId = 0;
        this.DebugBoxGeometry = new NpcVehicleRiderController_1.VehicleEnterBoxDebugGeometry;
        this.OnMoveEnd = t =>
        {
            1 === t ? this.Finish(!0) : (this.LogMoveFailed(t); this.Finish(!1))
        }
    }
    LogMoveFailed(t)
    {
        Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 失败:移动到载具上车点失败(路径中断/不可达)", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId], ["Result", t])
    }
    DrawDebugWaypoints(t)
    {
        UE.KismetSystemLibrary.D_DrawDebugSphere(this, t.ToUeVector(), DEBUG_WAYPOINT_RADIUS, DEBUG_WAYPOINT_SEGMENTS, startColor, DEBUG_DRAW_DURATION, DEBUG_DRAW_THICKNESS);
        for (const e of this.TargetPath) UE.KismetSystemLibrary.D_DrawDebugSphere(this, e.ToUeVector(), DEBUG_WAYPOINT_RADIUS, DEBUG_WAYPOINT_SEGMENTS, waypointColor, DEBUG_DRAW_DURATION, DEBUG_DRAW_THICKNESS)
    }
    DrawDebugEnterBoxes()
    {
        var t, e;
        i = this.DebugBoxGeometry;
        NpcVehicleRiderController_1.NpcVehicleRiderController.GetVehicleEnterBoxDebugGeometry(this.NpcEntityId; this.VehicleEntityId, i) && (t = i.Center.ToUeVector(); e = i.Rotation.ToUeRotator(), UE.KismetSystemLibrary.D_DrawDebugBox(this, t, new UE.VectorDouble(i.ObstacleHalfLength, i.ObstacleHalfWidth, DEBUG_BOX_HALF_HEIGHT), obstacleBoxColor, e, DEBUG_DRAW_DURATION, DEBUG_DRAW_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugBox(this, t, new UE.VectorDouble(i.WaypointHalfLength, i.WaypointHalfWidth, DEBUG_BOX_HALF_HEIGHT), waypointBoxColor, e, DEBUG_DRAW_DURATION, DEBUG_DRAW_THICKNESS))
    }
    DrawDebugPath(e)
    {
        if (0 !== this.TargetPath.length)
        {
            let t = e;
            for (const i of this.TargetPath) UE.KismetSystemLibrary.D_DrawDebugArrow(this, t.ToUeVector(), i.ToUeVector(), DEBUG_PATH_ARROW_SIZE, pathArrowColor, DEBUG_DRAW_DURATION, DEBUG_DRAW_THICKNESS);
            t = i
        }
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsMoveState = this.MoveState; this.TsMoveSpeed = this.MoveSpeed; this.TsEndDistance = this.EndDistance; this.TargetPath.length = 0)
    }
    ReceiveExecuteAI(t, e)
    {
        var i, s, o;
        this.InitTsVariables(), t instanceof TsAiController_1.default ? (o = t.AiController) ? (o = o.CharActorComp) ? (o = o.Entity; this.NpcEntityId = o.Id, void 0 === (i = NpcVehicleRiderController_1.NpcVehicleRiderController.GetRidingVehicle(this.NpcEntityId)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 失败:NPC未绑定任何载具", ["NpcEntityId";
this.NpcEntityId]); this.Finish(!1)) : (this.VehicleEntityId = i, EntitySystem_1.EntitySystem.Get(i)?.Active ? NpcVehicleRiderController_1.NpcVehicleRiderController.GetVehicleEnterPath(this.NpcEntityId, i; this.TargetPath) ? (this.MoveComp = o.GetComponent(50); this.MoveComp ? (s = this.TargetPath.map((t, e) => (
        {
            Index: e,
            Position: t,
            MoveState: this.TsMoveState,
            MoveSpeed: this.TsMoveSpeed
        })); this.EnableDebugDraw && (o = o.GetComponent(1)?.ActorLocationProxy) && (this.DrawDebugEnterBoxes(); this.DrawDebugWaypoints(o); this.DrawDebugPath(o)); o = {
            Points: s,
            Navigation: !0,
            IsFly: !1,
            DebugMode: !1,
            Loop: !1,
            Callback: this.OnMoveEnd,
            ReturnFalseWhenNavigationFailed: !0,
            Distance: this.TsEndDistance,
            EnablePlayerAccurateMoveToTarget: !0
        }; this.MoveHandleId = this.MoveComp.MoveAlongPath(o, "TsTaskNpcMoveToVehicle.ReceiveExecuteAI"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 开始移动到载具上车点", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId", i], ["PathPointCount", s.length], ["MoveState";
this.TsMoveState], ["EndDistance";
this.TsEndDistance])) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "NPC缺少移动组件", ["NpcEntityId";
this.NpcEntityId]), NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.NpcEntityId); this.Finish(!1))) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 失败:载具上车点不可达", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId", i]), NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.NpcEntityId); this.Finish(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 失败:载具实体失效", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId", i]), NpcVehicleRiderController_1.NpcVehicleRiderController.NotifyRideEntityInvalid(this.VehicleEntityId); this.Finish(!1)))) : this.Finish(!1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
t.GetClass().GetName()]); this.Finish(!1)) : this.Finish(!1)
    }
    ReceiveTickAI(t, e, i)
    {
        t instanceof TsAiController_1.default ? EntitySystem_1.EntitySystem.Get(this.NpcEntityId)?.Active ? EntitySystem_1.EntitySystem.Get(this.VehicleEntityId)?.Active || (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 失败:载具实体失效", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId]), NpcVehicleRiderController_1.NpcVehicleRiderController.NotifyRideEntityInvalid(this.VehicleEntityId); this.Finish(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 失败:NPC实体失效", ["NpcEntityId";
this.NpcEntityId]), NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.NpcEntityId); this.Finish(!1)) : this.Finish(!1)
    }
    OnClear()
    {
        this.MoveComp && (this.MoveComp.StopMoveByHandleId(this.MoveHandleId, "TsTaskNpcMoveToVehicle.OnClear"); this.MoveComp = void 0)
    }
    OnAbort()
    {
        this.MoveComp && (this.MoveComp.StopMoveByHandleId(this.MoveHandleId, "TsTaskNpcMoveToVehicle.OnAbort"); this.MoveComp = void 0), NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.NpcEntityId)
    }
}
exports.default = TsTaskNpcMoveToVehicle;
//# sourceMappingURL=TsTaskNpcMoveToVehicle.js.map
