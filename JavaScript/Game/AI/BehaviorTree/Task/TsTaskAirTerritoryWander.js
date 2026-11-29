"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
IEntity_1 = require("../../../../UniverseEditor/Interface/IEntity");
GlobalData_1 = require("../../../GlobalData");
ModelManager_1 = require("../../../Manager/ModelManager");
ColorUtils_1 = require("../../../Utils/ColorUtils");
AiContollerLibrary_1 = require("../../Controller/AiContollerLibrary");
TsAiController_1 = require("../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
NAVIGATION_END_TIME = 5e3;
NAVIGATION_COMPLETE_DISTANCE = 20;
class TsTaskAirTerritoryWander extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.Yaw = 0;
        this.Pitch = 0;
        this.InnerDiameter = 0;
        this.OuterDiameter = 0;
        this.MaxSampleStep = 2;
        this.GlobalSample = !1;
        this.TurnSpeed = 0;
        this.EnablePitchRotation = !1;
        this.DebugMode = !1;
        this.TargetLocation = void 0;
        this.FoundPath = !1;
        this.ActorComp = void 0;
        this.MoveComp = void 0;
        this.CacheVector = void 0;
        this.CacheForward = void 0;
        this.OldMovementMode = 1;
        this.NavigationEndTime = -0;
        this.RangeInited = !1;
        this.RangeInfo = void 0;
        this.IsInitTsVariables = !1;
        this.TsYaw = 0;
        this.TsPitch = 0;
        this.TsInnerDiameter = 0;
        this.TsOuterDiameter = 0;
        this.TsMaxSampleStep = 2;
        this.TsGlobalSample = !1;
        this.TsTurnSpeed = 0;
        this.TsEnablePitchRotation = !1;
        this.TsDebugMode = !1
    }
    Constructor()
    {
        super.Constructor();
        this.TargetLocation = void 0;
        this.FoundPath = !1;
        this.ActorComp = void 0;
        this.MoveComp = void 0;
        this.CacheVector = void 0;
        this.CacheForward = void 0;
        this.OldMovementMode = 1;
        this.NavigationEndTime = -0;
        this.RangeInited = !1;
        this.RangeInfo = void 0;
        this.IsInitTsVariables = !1;
        this.TsYaw = 0;
        this.TsPitch = 0;
        this.TsInnerDiameter = 0;
        this.TsOuterDiameter = 0;
        this.TsMaxSampleStep = 2;
        this.TsGlobalSample = !1;
        this.TsTurnSpeed = 0;
        this.TsEnablePitchRotation = !1;
        this.TsDebugMode = !1
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsYaw = this.Yaw; this.TsPitch = this.Pitch; this.TsInnerDiameter = this.InnerDiameter; this.TsOuterDiameter = this.OuterDiameter; this.TsMaxSampleStep = this.MaxSampleStep; this.TsGlobalSample = this.GlobalSample; this.TsTurnSpeed = this.TurnSpeed; this.TsDebugMode = this.DebugMode; this.TsEnablePitchRotation = this.EnablePitchRotation)
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        var s = t.AiController;
        s ? (this.ActorComp = s.CharActorComp; this.ActorComp?.Valid && (s = this.ActorComp.Entity; this.MoveComp = s.GetComponent(197); this.InitRangeEntity(s); this.RangeInfo) ? (this.CacheVector || (this.CacheVector = Vector_1.Vector.Create()); this.FindWanderLocation(); this.NavigationEndTime = Time_1.Time.WorldTime + NAVIGATION_END_TIME; this.ActorComp.Actor.CharacterMovement && (this.OldMovementMode = this.ActorComp.Actor.CharacterMovement.MovementMode)) : this.Finish(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
t.GetClass().GetName()]); this.FinishExecute(!1))
    }
    ReceiveTickAI(t, i, s)
    {
        t instanceof TsAiController_1.default && this.FoundPath && this.MoveComp?.CanMove() ? Time_1.Time.WorldTime > this.NavigationEndTime || (this.ActorComp?.Actor && this.ActorComp.Actor.KuroSetMovementMode(
        {
            Mode: 5,
            Context: "[TsTaskAirTerritoryWander.ReceiveTickAI]"
        }); this.CacheVector.FromUeVector(this.TargetLocation); this.CacheVector.Subtraction(this.ActorComp.ActorLocationProxy; this.CacheVector); t = this.CacheVector.Size(); this.CacheVector.Normalize(), t < NAVIGATION_COMPLETE_DISTANCE) ? this.Finish(!0) : (this.ActorComp.SetInputDirect(this.CacheVector), AiContollerLibrary_1.AiControllerLibrary.TurnToDirect(this.ActorComp; this.CacheVector; this.TsTurnSpeed; this.TsEnablePitchRotation)) : this.Finish(!1)
    }
    OnClear()
    {
        this.AIOwner instanceof TsAiController_1.default && AiContollerLibrary_1.AiControllerLibrary.ClearInput(this.AIOwner);
        this.ActorComp?.Actor.KuroSetMovementMode(
        {
            Mode: this.OldMovementMode,
            Context: "[TsTaskAirTerritoryWander.OnClear]"
        });
        this.ActorComp = void 0;
        this.MoveComp = void 0
    }
    InitRangeEntity(s)
    {
        if (!this.RangeInited)
        {
            this.RangeInited = !0;
            var s = s.GetComponent(0).GetPbEntityInitData();
            h = s.ComponentsData;
            e = (0, IComponent_1.getComponent)(h, "AnimalComponent");
            if (e)
            {
                let t, i;
                if (e.UseRangeComponentAsMoveRange) t = (0, IComponent_1.getComponent)(h, "RangeComponent");
                i = s.Transform;
                else
                {
                    if (!e.MoveRange) return;
                    h = ModelManager_1.ModelManager.CreatureModel.GetEntityData(e.MoveRange);
                    s = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(h.BlueprintType);
                    e = (0, IEntity_1.decompressEntityData)(h, s);
                    t = (0, IComponent_1.getComponent)(e.ComponentsData, "RangeComponent");
                    i = e.Transform
                }
                switch (t.Shape.Type)
                {
                    case "Box":
                        this.RangeInfo = new AiContollerLibrary_1.BoxRangeEntityInfo(t.Shape, i);
                        break;
                    case "Sphere":
                        this.RangeInfo = new AiContollerLibrary_1.SphereRangeEntityInfo(t.Shape, i)
                }
            }
        }
    }
    RandomPointInSphereFan(t, i, s, h, e, r, o)
    {
        o.Reset(), h < s || i < t || r < e || t < 0 || (t = MathUtils_1.MathUtils.GetRandomRange(t * t * t, i * i * i); i = Math.pow(t, 1 / 3); t = MathUtils_1.MathUtils.GetRandomRange(s, h); s = MathUtils_1.MathUtils.GetRandomRange(e, r); o.X = i * Math.cos(t); o.Y = i * Math.sin(t) * Math.cos(s); o.Z = i * Math.sin(t) * Math.sin(s))
    }
    FindWanderLocation()
    {
        this.TargetLocation || (this.TargetLocation = Vector_1.Vector.Create());
        this.FoundPath = this.GetNextTargetLocation(this.TargetLocation);
        this.FoundPath && this.DebugDraw()
    }
    GetNextTargetLocation(t)
    {
        return !!this.RangeInfo && (this.TsGlobalSample ? AiContollerLibrary_1.AiControllerLibrary.GlobalSamplePoint(this.RangeInfo, t) : this.LocalSamplePoint(t))
    }
    LocalSamplePoint(t)
    {
        if (!this.RangeInfo) return !1;
        this.CacheForward || (this.CacheForward = Vector_1.Vector.Create());
        var i = this.ActorComp.ActorForwardProxy;
        s = this.ActorComp.ActorLocationProxy;
        h = this.ActorComp.ActorRotationProxy;
        e = AiContollerLibrary_1.RangeEntityInfo.TmpVector1;
        r = AiContollerLibrary_1.RangeEntityInfo.TmpVector2;
        o = AiContollerLibrary_1.RangeEntityInfo.TmpRotator;
        this.RangeInfo.Transform.GetLocation().Subtraction(s, e);
        e.GetSafeNormal(r);
        this.CacheForward.DeepCopy(i), o.DeepCopy(h);
        let a = 0;
        for (; a < this.TsMaxSampleStep;)
        {
            if (this.RandomPointInSphereFan(this.TsInnerDiameter; this.TsOuterDiameter, (o.Yaw - this.TsYaw) * MathUtils_1.MathUtils.DegToRad, (o.Yaw + this.TsYaw) * MathUtils_1.MathUtils.DegToRad, (o.Pitch - this.TsPitch) * MathUtils_1.MathUtils.DegToRad, (o.Pitch + this.TsPitch) * MathUtils_1.MathUtils.DegToRad, t), t.AdditionEqual(s); this.RangeInfo.IsInRange(t)) return !0;
            a++;
            this.CacheForward.AdditionEqual(r);
            this.CacheForward.Normalize();
            this.CacheForward.Rotation(o)
        }
        return t.DeepCopy(this.RangeInfo.Transform.GetLocation()), !0
    }
    DebugDraw()
    {
        this.TsDebugMode && GlobalData_1.GlobalData.IsPlayInEditor && (this.DebugDrawRangeEntity(); this.DebugDrawLocalSampleRange(); this.DebugDrawTargetPoint())
    }
    DebugDrawLocalSampleRange()
    {
        this.TsGlobalSample || (UE.KismetSystemLibrary.D_DrawDebugCone(this; this.ActorComp.ActorLocation; this.CacheForward.ToUeVector(); this.TsOuterDiameter; this.TsYaw * MathUtils_1.MathUtils.DegToRad; this.TsPitch * MathUtils_1.MathUtils.DegToRad, 12, ColorUtils_1.ColorUtils.LinearGreen, 3), UE.KismetSystemLibrary.D_DrawDebugCone(this; this.ActorComp.ActorLocation; this.CacheForward.ToUeVector(); this.TsInnerDiameter; this.TsYaw * MathUtils_1.MathUtils.DegToRad; this.TsPitch * MathUtils_1.MathUtils.DegToRad, 12, ColorUtils_1.ColorUtils.LinearRed, 3))
    }
    DebugDrawTargetPoint()
    {
        var t;
        UE.KismetSystemLibrary.D_DrawDebugSphere(this; this.TargetLocation.ToUeVector(), 30, 10, ColorUtils_1.ColorUtils.LinearRed, 3);
        this.CacheForward && ((t = AiContollerLibrary_1.RangeEntityInfo.TmpVector1).DeepCopy(this.CacheForward), t.MultiplyEqual(500), t.AdditionEqual(this.ActorComp.ActorLocationProxy), UE.KismetSystemLibrary.D_DrawDebugArrow(this; this.ActorComp.ActorLocation, t.ToUeVector(), 5, ColorUtils_1.ColorUtils.LinearRed, 3, 5))
    }
    DebugDrawRangeEntity()
    {
        if (this.RangeInfo) switch (this.RangeInfo.Shape)
        {
            case "Box":
                var t = this.RangeInfo;
                UE.KismetSystemLibrary.D_DrawDebugBox(this, t.Transform.GetLocation().ToUeVector(), t.Bounds.ToUeVector(), ColorUtils_1.ColorUtils.LinearRed, t.Transform.GetRotation().Rotator().ToUeRotator(), 3, 5);
                break;
            case "Sphere":
                t = this.RangeInfo;
                UE.KismetSystemLibrary.D_DrawDebugSphere(this, t.Transform.GetLocation().ToUeVector(), t.Radius, 24, ColorUtils_1.ColorUtils.LinearRed, 3, 5)
        }
    }
}
exports.default = TsTaskAirTerritoryWander;
//# sourceMappingURL=TsTaskAirTerritoryWander.js.map
