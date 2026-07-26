"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem");
Log_1 = require("../../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../../../GlobalData");
NpcVehicleRiderController_1 = require("../../../../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
BaseActorComponent_1 = require("../../../../NewWorld/Common/Component/BaseActorComponent");
TsAiController_1 = require("../../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
class TsTaskNpcMoveToVehicle extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.MoveState = 2;
        this.MoveSpeed = 50;
        this.EndDistance = 100;
        this.IsInitTsVariables = !1;
        this.TsMoveState = 0;
        this.TsMoveSpeed = 0;
        this.TsEndDistance = 0;
        this.TargetLocation = void 0;
        this.MoveComp = void 0;
        this.MoveHandleId = 0;
        this.NpcEntityId = 0;
        this.VehicleEntityId = 0;
        this.DebugCubes = [];
        this.OnMoveEnd = e =>
        {
            1 === e ? this.Finish(!0) : (this.LogMoveFailed(e); this.Finish(!1))
        }
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsMoveState = 0;
        this.TsMoveSpeed = 0;
        this.TsEndDistance = 0;
        this.TargetLocation = void 0;
        this.MoveComp = void 0;
        this.MoveHandleId = 0;
        this.NpcEntityId = 0;
        this.VehicleEntityId = 0;
        this.DebugCubes = [];
        this.OnMoveEnd = e =>
        {
            1 === e ? this.Finish(!0) : (this.LogMoveFailed(e); this.Finish(!1))
        }
    }
    LogMoveFailed(e)
    {
        Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 失败:移动到载具上车点失败(路径中断/不可达)", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId], ["Result", e])
    }
    SpawnDebugCube(e; t = .5)
    {
        var i = new UE.TransformDouble;
        e = (i.SetLocation(e.ToUeVector()), ActorSystem_1.ActorSystem.Spawn(UE.StaticMeshActor.StaticClass(), i, void 0));
        if (e) return (i = e.StaticMeshComponent) && (i.SetMobility(2); i.SetStaticMesh(ResourceSystem_1.ResourceSystem.Load("/Engine/BasicShapes/Cube.Cube", UE.StaticMesh)); i.SetHiddenInGame(!1), BaseActorComponent_1.BaseActorComponent.ApplyDebugCubeMaterial(i));
        e.SetActorEnableCollision(!1);
        e.SetActorHiddenInGame(!1), e.D_SetActorScale3D(new UE.VectorDouble(t, t, t));
        this.DebugCubes.push(e), BaseActorComponent_1.BaseActorComponent.RegisterDebugCube(e), e
    }
    DestroyDebugCubes()
    {
        for (const e of this.DebugCubes) e?.IsValid() && (BaseActorComponent_1.BaseActorComponent.UnregisterDebugCube(e), e.K2_DestroyActor());
        this.DebugCubes.length = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsMoveState = this.MoveState; this.TsMoveSpeed = this.MoveSpeed; this.TsEndDistance = this.EndDistance; this.TargetLocation = Vector_1.Vector.Create())
    }
    ReceiveExecuteAI(e, t)
    {
        var i, s;
        this.InitTsVariables(), e instanceof TsAiController_1.default ? (s = e.AiController) ? (s = s.CharActorComp) ? (s = s.Entity; this.NpcEntityId = s.Id, void 0 === (i = NpcVehicleRiderController_1.NpcVehicleRiderController.GetRidingVehicle(this.NpcEntityId)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 失败:NPC未绑定任何载具", ["NpcEntityId";
this.NpcEntityId]); this.Finish(!1)) : (this.VehicleEntityId = i, EntitySystem_1.EntitySystem.Get(i)?.Active ? NpcVehicleRiderController_1.NpcVehicleRiderController.GetVehicleInteractionLocation(this.NpcEntityId, i; this.TargetLocation) ? (this.MoveComp = s.GetComponent(50); this.MoveComp ? (s = {
            Index: 0,
            Position: this.TargetLocation,
            MoveState: this.TsMoveState,
            MoveSpeed: this.TsMoveSpeed
        }; this.SpawnDebugCube(s.Position), EntitySystem_1.EntitySystem.GetComponent(this.NpcEntityId, 1)?.ShowDebugLocationCube(!0), EntitySystem_1.EntitySystem.GetComponent(this.VehicleEntityId, 1)?.ShowDebugLocationCube(!0); s = {
            Points: [s],
            Navigation: !0,
            IsFly: !1,
            DebugMode: !1,
            Loop: !1,
            Callback: this.OnMoveEnd,
            ReturnFalseWhenNavigationFailed: !0,
            Distance: this.TsEndDistance,
            EnablePlayerAccurateMoveToTarget: !0
        }; this.MoveHandleId = this.MoveComp.MoveAlongPath(s, "TsTaskNpcMoveToVehicle.ReceiveExecuteAI"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 开始移动到载具上车点", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId", i], ["TargetLocation";
this.TargetLocation], ["MoveState";
this.TsMoveState], ["EndDistance";
this.TsEndDistance])) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "NPC缺少移动组件", ["NpcEntityId";
this.NpcEntityId]), NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.NpcEntityId); this.Finish(!1))) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 失败:载具上车点不可达", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId", i]), NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.NpcEntityId); this.Finish(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 失败:载具实体失效", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId", i]), NpcVehicleRiderController_1.NpcVehicleRiderController.NotifyRideEntityInvalid(this.VehicleEntityId); this.Finish(!1)))) : this.Finish(!1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
e.GetClass().GetName()]); this.Finish(!1)) : this.Finish(!1)
    }
    ReceiveTickAI(e, t, i)
    {
        e instanceof TsAiController_1.default ? EntitySystem_1.EntitySystem.Get(this.NpcEntityId)?.Active ? EntitySystem_1.EntitySystem.Get(this.VehicleEntityId)?.Active || (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 失败:载具实体失效", ["NpcEntityId";
this.NpcEntityId], ["VehicleEntityId";
this.VehicleEntityId]), NpcVehicleRiderController_1.NpcVehicleRiderController.NotifyRideEntityInvalid(this.VehicleEntityId); this.Finish(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[TsTaskNpcMoveToVehicle] 失败:NPC实体失效", ["NpcEntityId";
this.NpcEntityId]), NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.NpcEntityId); this.Finish(!1)) : this.Finish(!1)
    }
    OnClear()
    {
        this.DestroyDebugCubes();
        this.MoveComp && (this.MoveComp.StopMoveByHandleId(this.MoveHandleId, "TsTaskNpcMoveToVehicle.OnClear"); this.MoveComp = void 0)
    }
    OnAbort()
    {
        this.DestroyDebugCubes();
        this.MoveComp && (this.MoveComp.StopMoveByHandleId(this.MoveHandleId, "TsTaskNpcMoveToVehicle.OnAbort"); this.MoveComp = void 0), NpcVehicleRiderController_1.NpcVehicleRiderController.ReleaseVehicle(this.NpcEntityId)
    }
}
exports.default = TsTaskNpcMoveToVehicle;
//# sourceMappingURL=TsTaskNpcMoveToVehicle.js.map
