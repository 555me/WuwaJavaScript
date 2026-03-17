"use strict";
var CharacterMeshDitherDetectComponent_1, __decorate = this && this.__decorate || function(t, i, e, s) {
    var h, r = arguments.length,
        a = r < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, i, e, s);
    else
        for (var o = t.length - 1; 0 <= o; o--)(h = t[o]) && (a = (r < 3 ? h(a) : 3 < r ? h(i, e, a) : h(i, e)) || a);
    return 3 < r && a && Object.defineProperty(i, e, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterMeshDitherDetectComponent = void 0;
const UE = require("ue"),
    PriorityQueue_1 = require("../../../../../Core/Container/PriorityQueue"),
    QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Macro_1 = require("../../../../../Core/Preprocessor/Macro"),
    Quat_1 = require("../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon"),
    CameraUtility_1 = require("../../../../Camera/CameraUtility"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../../Utils/GravityUtils"),
    CharacterNameDefines_1 = require("../CharacterNameDefines"),
    MIN_DITHER = .01,
    MAX_VALUE = 9999999,
    COMPONENT_DISABLE_KEY = -1,
    PROFILE_KEY = "MeshDitherDetectTrace";
class MeshDitherDetectConfig {
    constructor(t, i) {
        this.Id = 0, this.MarkDelete = !1, this.Priority = 0, this.BaseBoneName = CharacterNameDefines_1.CharacterNameDefines.BIP_001_SPINE, this.TargetBoneName = CharacterNameDefines_1.CharacterNameDefines.BIP_001_NECK, this.BasisBoneName = CharacterNameDefines_1.CharacterNameDefines.BIP_001_SPINE, this.CapsuleAdditionRadius = 0, this.CapsuleAdditionHeight = 0, this.CapsuleAdditionOffset = Vector_1.Vector.Create(), this.CapsuleAdditionRotator = Rotator_1.Rotator.Create(), this.EnableDebug = !1, this.OverrideDitherConfig = !1, this.StartHideDistance = 0, this.CompleteHideDistance = 0, this.StartDitherValue = 0, this.Id = i, this.Priority = t.Priority, this.BaseBoneName = t.TraceConfig.BaseBoneName, this.TargetBoneName = t.TraceConfig.TargetBoneName, this.BasisBoneName = t.TraceConfig.BasisBoneName, this.CapsuleAdditionRadius = t.TraceConfig.AdditionCapsuleSize.X, this.CapsuleAdditionHeight = t.TraceConfig.AdditionCapsuleSize.Y, this.CapsuleAdditionOffset.DeepCopy(t.TraceConfig.AdditionCapsuleOffset), this.CapsuleAdditionRotator.DeepCopy(t.TraceConfig.AdditionCapsuleRotator), this.EnableDebug = t.TraceConfig.Debug, this.OverrideDitherConfig = t.DitherConfig.OverrideDefaultDitherConfig, this.StartHideDistance = t.DitherConfig.StartHideDistance, this.CompleteHideDistance = t.DitherConfig.CompleteHideDistance, this.StartDitherValue = t.DitherConfig.StartDitherValue
    }
}
let CharacterMeshDitherDetectComponent = CharacterMeshDitherDetectComponent_1 = class CharacterMeshDitherDetectComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.MeshDitherDetectConfig = void 0, this.C3g = 0, this.p3g = new Map, this.v3g = new PriorityQueue_1.PriorityQueue(CharacterMeshDitherDetectComponent_1.y3g), this.sDe = void 0, this.Hte = void 0, this.Gce = void 0, this.mWi = void 0, this.ysg = COMPONENT_DISABLE_KEY, this.S3g = !1, this.M3g = MAX_VALUE, this.E3g = Quat_1.Quat.Create(), this.I3g = Quat_1.Quat.Create(), this.T3g = Quat_1.Quat.Create(), this.R3g = Quat_1.Quat.Create(), this.b3g = Vector_1.Vector.Create(), this.L3g = Vector_1.Vector.Create(), this.Lz = Vector_1.Vector.Create(), this.dHo = Vector_1.Vector.Create(), this.Tz = Vector_1.Vector.Create(), this.Gue = Rotator_1.Rotator.Create(), this.j1g = Rotator_1.Rotator.Create(), this.EPn = Rotator_1.Rotator.Create(), this.KJ = Quat_1.Quat.Create()
    }
    static get Dependencies() {
        return [3, 189]
    }
    get TraceCapsuleWidth() {
        return Math.max(0, (this.Hte?.Actor.CapsuleComponent?.GetScaledCapsuleRadius() ?? 0) + (this.MeshDitherDetectConfig?.CapsuleAdditionRadius ?? 0))
    }
    get TraceCapsuleHeight() {
        return Math.max(0, (this.Hte?.Actor.CapsuleComponent?.GetScaledCapsuleHalfHeight() ?? 0) + (this.MeshDitherDetectConfig?.CapsuleAdditionHeight ?? 0))
    }
    OnStart() {
        return super.OnStart(), this.Hte = this.Entity.GetComponent(3), this.Gce = this.Entity.GetComponent(189), this.sDe = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(this.Entity), this.ysg = this.Disable("[Mesh虚化检测]组件默认禁用"), !0
    }
    EnableDetectDither(t) {
        t = new MeshDitherDetectConfig(t, ++this.C3g);
        return this.v3g.Push(t), this.p3g.set(t.Id, t), this.w3g(), t.Id
    }
    DisableDetectDither(t) {
        t = this.p3g.get(t);
        t && (t.MarkDelete = !0, this.w3g())
    }
    OnTick(t) {
        var i;
        this.Hte?.Valid && (this.S3g && (this.WYr(), this.P3g(), TraceElementCommon_1.TraceElementCommon.CapsuleTrace(this.mWi, PROFILE_KEY)) ? (i = this.mWi.HitResult, this.A3g(i), this.D3g()) : this.U3g())
    }
    WYr() {
        this.mWi || (this.mWi = new UE.TraceCapsuleElement, this.mWi.bIsSingle = !1, this.mWi.bIgnoreSelf = !0, this.mWi.WorldContextObject = this.Hte.Owner, this.mWi.ActorsToIgnore.Add(this.Hte.Actor), this.mWi.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), this.mWi.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldDynamic), this.mWi.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.Vehicle))
    }
    P3g() {
        this.Gce.IsStandardGravity || (Quat_1.Quat.FindBetween(Vector_1.Vector.UpVectorProxy, this.Gce.GravityUp, this.E3g), this.E3g.Inverse(this.I3g)), CameraUtility_1.CameraUtility.GetSocketLocation(void 0, this.MeshDitherDetectConfig.BasisBoneName, this.Lz, this.sDe), this.Gce.IsStandardGravity ? (this.Hte.ActorQuatProxy.RotateVector(this.MeshDitherDetectConfig.CapsuleAdditionOffset, this.Tz), this.Lz.AdditionEqual(this.Tz)) : (this.I3g.Multiply(this.Hte.ActorQuatProxy, this.KJ), this.KJ.RotateVector(this.MeshDitherDetectConfig.CapsuleAdditionOffset, this.Tz), this.E3g.RotateVector(this.Tz, this.dHo), this.Lz.AdditionEqual(this.dHo)), this.b3g.DeepCopy(this.Lz), this.L3g.DeepCopy(this.Lz), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.mWi, this.b3g), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.mWi, this.L3g), CameraUtility_1.CameraUtility.GetSocketLocation(void 0, this.MeshDitherDetectConfig.BaseBoneName, this.Lz, this.sDe), CameraUtility_1.CameraUtility.GetSocketLocation(void 0, this.MeshDitherDetectConfig.TargetBoneName, this.dHo, this.sDe), this.dHo.SubtractionEqual(this.Lz), MathUtils_1.MathUtils.LookRotationUpFirst(this.Hte.ActorForwardProxy, this.dHo, this.Gue), this.Gce.IsStandardGravity ? (Quat_1.Quat.FindBetween(Vector_1.Vector.UpVectorProxy, this.dHo, this.E3g), this.E3g.Inverse(this.I3g), GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Gue, this.I3g, this.j1g), this.j1g.AdditionEqual(this.MeshDitherDetectConfig.CapsuleAdditionRotator)) : (GravityUtils_1.GravityUtils.GetRotatorInGravity(this.Gue, this.I3g, this.j1g), Quat_1.Quat.FindBetween(this.Gce.GravityUp, this.dHo, this.T3g), this.T3g.Inverse(this.R3g), GravityUtils_1.GravityUtils.GetRotatorInGravity(this.j1g, this.R3g, this.EPn), this.EPn.AdditionEqual(this.MeshDitherDetectConfig.CapsuleAdditionRotator), GravityUtils_1.GravityUtils.GetRotatorInNormal(this.EPn, this.T3g, this.j1g)), GravityUtils_1.GravityUtils.GetRotatorInNormal(this.j1g, this.E3g, this.Gue), TraceElementCommon_1.TraceElementCommon.SetCapsuleOrientation(this.mWi, this.Gue.Normalize(this.Gue)), this.mWi.Radius = this.TraceCapsuleWidth, this.mWi.HalfHeight = this.TraceCapsuleHeight, Macro_1.NOT_SHIPPING_ENVIRONMENT && this.MeshDitherDetectConfig.EnableDebug && (UE.KismetSystemLibrary.D_DrawDebugCoordinateSystem(GlobalData_1.GlobalData.World, this.b3g.ToUeVector(), this.Gue.ToUeRotator(), 64, 0, 4), this.mWi.SetDrawDebugTrace(1), this.mWi.DrawTime = 5)
    }
    A3g(i) {
        var e = i.GetHitCount();
        this.M3g = MAX_VALUE;
        for (let t = 0; t < e; ++t)
            if (i.Actors.Get(t)) {
                if (!(i.Components?.Get(t))?.IsValid()) return;
                TraceElementCommon_1.TraceElementCommon.GetImpactPoint(i, t, this.Lz);
                var s = Vector_1.Vector.Dist(this.Lz, this.b3g);
                s >= this.M3g || (this.M3g = s)
            }
    }
    w3g() {
        var t = this.x3g();
        this.S3g = !!t, this.MeshDitherDetectConfig = t, this.S3g ? (this.ysg !== COMPONENT_DISABLE_KEY && (this.Enable(this.ysg, "[Mesh虚化检测]开启组件Tick功能"), this.ysg = COMPONENT_DISABLE_KEY), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.SetIsDitherEffectEnable(!1)) : (this.ysg === COMPONENT_DISABLE_KEY && (this.ysg = this.Disable("[Mesh虚化检测]关闭组件Tick功能")), this.U3g(), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.SetIsDitherEffectEnable(!0))
    }
    x3g() {
        for (; !this.v3g.Empty;) {
            var t = this.v3g.Top;
            if (!t) return;
            if (!t.MarkDelete) return t;
            this.v3g.Pop(), this.p3g.delete(t.Id)
        }
    }
    D3g() {
        var t = this.MeshDitherDetectConfig.OverrideDitherConfig ? MathUtils_1.MathUtils.RangeClamp(this.M3g, this.MeshDitherDetectConfig.CompleteHideDistance, this.MeshDitherDetectConfig.StartHideDistance, MIN_DITHER, this.MeshDitherDetectConfig.StartDitherValue) : MathUtils_1.MathUtils.RangeClamp(this.M3g, this.Hte.CompleteHideDistance, this.Hte.StartHideDistance, MIN_DITHER, this.Hte.StartDitherValue);
        this.Hte.Actor.SetDitherEffect(t, 1)
    }
    U3g() {
        this.Hte?.Actor.SetDitherEffect(1, 1)
    }
    B3g() {
        this.MeshDitherDetectConfig = void 0, this.v3g.Clear(), this.p3g.clear()
    }
    OnEnd() {
        return super.OnEnd(), this.B3g(), this.Hte = void 0, !(this.Gce = void 0)
    }
};
CharacterMeshDitherDetectComponent.y3g = (t, i) => t.Priority === i.Priority ? -1 : i.Priority - t.Priority, CharacterMeshDitherDetectComponent = CharacterMeshDitherDetectComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(348)], CharacterMeshDitherDetectComponent), exports.CharacterMeshDitherDetectComponent = CharacterMeshDitherDetectComponent;
//# sourceMappingURL=CharacterMeshDitherDetectComponent.js.map