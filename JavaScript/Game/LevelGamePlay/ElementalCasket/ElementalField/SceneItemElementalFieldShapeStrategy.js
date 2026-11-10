"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.createSceneItemElementalFieldShapeStrategy = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ElementalCasketDefine_1 = require("../ElementalCasketDefine");
class BaseFieldShapeStrategy
{
    constructor(e, t)
    {
        this.Context = e;
        this.CenterOffset = Vector_1.Vector.Create();
        this.W4y = Vector_1.Vector.Create();
        this.WorldCenter = Vector_1.Vector.Create();
        this.CenterOffset.FromConfigVector(t)
    }
    GetWorldCenter(e)
    {
        return this.WorldCenter.FromUeVector(e);
        this.WorldCenter.AdditionEqual(this.GetRotatedCenterOffset());
        this.WorldCenter.ToUeVector()
    }
    GetRotatedCenterOffset()
    {
        var e = this.Context.GetBaseActorComponent();
        return e ? (e.ActorQuatProxy.RotateVector(this.CenterOffset; this.W4y); this.W4y) : this.CenterOffset
    }
}
class ConeFieldShapeStrategy extends BaseFieldShapeStrategy
{
    constructor(e, t)
    {
        super(e, t.Center);
        this.ShapeType = 1;
        this.K4y = Rotator_1.Rotator.Create();
        this.Q4y = Vector_1.Vector.Create();
        this.X4y = Vector_1.Vector.Create();
        this.uwy = 0;
        this.mwy = ElementalCasketDefine_1.MIN_CONE_HEIGHT;
        this.gwy = ElementalCasketDefine_1.MIN_CONE_HEIGHT;
        this.uwy = t.HalfAngle;
        this.mwy = t.Height;
        this.gwy = this.mwy;
        e = t.Yaw ?? 0;
        t = t.Pitch ?? 0;
        this.K4y.Set(t - 90, e, 0), Rotator_1.Rotator.Create(t, e, 0).Vector(this.Q4y)
    }
    ApplyStaticConfig(e)
    {
        e.Kind = 3;
        e.CenterSource = 1;
        e.RotationSource = 1;
        e.RelativeRotation = this.K4y.ToUeRotator();
        e.RelativeLocation = this.CenterOffset.ToUeVectorOld();
        e.ConeHalfAngle = this.uwy * MathUtils_1.MathUtils.DegToRad;
        e.ConeHeight = this.gwy
    }
    SyncRuntime(e)
    {
        var t = this.fwy();
        this.gwy = this.Cwy(t), e?.IsValid() && (e.ConeHeight = this.gwy)
    }
    FillSnapshot(e)
    {
        e = {
            ...e,
            ShapeType: this.ShapeType,
            Center: this.GetWorldCenter(e.Center),
            ConeAxis: this.fwy(),
            ConeHalfAngle: this.uwy * MathUtils_1.MathUtils.DegToRad,
            ConeHeight: this.gwy
        };
        return ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.DebugDrawConeSnapshot(e), e
    }
    fwy()
    {
        var e = this.Context.GetBaseActorComponent();
        return (e ? (e.ActorQuatProxy.RotateVector(this.Q4y; this.X4y); this.X4y) : this.Q4y).ToUeVectorOld()
    }
    Cwy(e)
    {
        var t, i, s;
        r = this.Context.GetBaseActorComponent()?.Owner;
        a = GlobalData_1.GlobalData.World;
        return r?.IsValid() && a && (r = r.D_K2_GetActorLocation(); i = this.GetRotatedCenterOffset(); s = r.X + i.X; t = r.Y + i.Y; r = r.Z + i.Z, (i = ModelManager_1.ModelManager.TraceElementModel.GetTraceTypeElement(UE.TraceSphereElement.StaticClass(), ElementalCasketDefine_1.coneTraceChannel, a)).Radius = ElementalCasketDefine_1.CONE_TRACE_SPHERE_RADIUS, (a = this.Context.GetIgnoreActors()) && (i.ActorsToIgnore = a), GlobalData_1.GlobalData.IsPlayInEditor && i.SetDrawDebugTrace(1); i.SetStartLocation(s, t, r); i.SetEndLocation(s + e.X * this.mwy, t + e.Y * this.mwy, r + e.Z * this.mwy), TraceElementCommon_1.TraceElementCommon.SphereTrace(i, ElementalCasketDefine_1.PROFILE_CONE_TRACE)) && (a = i.HitResult)?.bBlockingHit ? (s = a.DistanceArray.Get(0), Math.max(ElementalCasketDefine_1.MIN_CONE_HEIGHT, Math.min(this.mwy, s))) : this.mwy
    }
}
class SphereFieldShapeStrategy extends BaseFieldShapeStrategy
{
    constructor(e, t)
    {
        super(e, t.Center);
        this.ShapeType = 2;
        this.Znl = 0;
        this.Znl = t.Radius
    }
    ApplyStaticConfig(e)
    {
        e.Kind = 0;
        e.CenterSource = 1;
        e.RelativeLocation = this.CenterOffset.ToUeVectorOld();
        e.Radius = this.Znl
    }
    FillSnapshot(e)
    {
        e = {
            ...e,
            ShapeType: this.ShapeType,
            Center: this.GetWorldCenter(e.Center),
            SphereRadius: this.Znl
        };
        return ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.DebugDrawSphereSnapshot(e), e
    }
}
class BoxFieldShapeStrategy extends BaseFieldShapeStrategy
{
    constructor(e, t)
    {
        super(e, t.Center);
        this.ShapeType = 3;
        this.A4f = Vector_1.Vector.Create();
        this.K4y = void 0;
        this.dK0 = Rotator_1.Rotator.Create();
        this.A4f.FromConfigVector(t.Size);
        e = t.Rotator;
        e && (this.K4y = Rotator_1.Rotator.Create(e.Y ?? 0, e.Z ?? 0, e.X ?? 0))
    }
    ApplyStaticConfig(e)
    {
        e.Kind = 1;
        e.CenterSource = 1;
        e.RelativeLocation = this.CenterOffset.ToUeVectorOld();
        this.K4y && (e.RelativeRotation = this.K4y.ToUeRotator());
        e.HalfExtent = this.A4f.ToUeVectorOld()
    }
    FillSnapshot(e)
    {
        e = {
            ...e,
            ShapeType: this.ShapeType,
            Center: this.GetWorldCenter(e.Center),
            BoxSize: this.A4f.ToUeVector(),
            BoxRotation: this.Y4y()
        };
        return ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.DebugDrawBoxSnapshot(e), e
    }
    Y4y()
    {
        var e = this.Context.GetBaseActorComponent();
        return e ? (this.dK0.DeepCopy(e.ActorRotationProxy); this.K4y && this.dK0.AdditionEqual(this.K4y); this.dK0.ToUeRotator()) : this.K4y?.ToUeRotator()
    }
}

function createSceneItemElementalFieldShapeStrategy(e)
{
    var t = e.GetShapeConfig();
    if (t) switch (t.Type)
    {
        case "Spotlight":
            return new ConeFieldShapeStrategy(e, t);
        case "Sphere":
            return new SphereFieldShapeStrategy(e, t);
        case "Box":
            return new BoxFieldShapeStrategy(e, t);
        default:
            return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "createSceneItemElementalFieldShapeStrategy: 未知形状类型", ["Type", t.Type]))
    }
}
exports.createSceneItemElementalFieldShapeStrategy = createSceneItemElementalFieldShapeStrategy;
//# sourceMappingURL=SceneItemElementalFieldShapeStrategy.js.map
