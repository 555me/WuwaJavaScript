"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RefCompAirWallController = exports.AIR_WALL = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    IAction_1 = require("../../../../UniverseEditor/Interface/IAction"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    EffectContext_1 = require("../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    LevelGamePlayUtils_1 = require("../../../LevelGamePlay/LevelGamePlayUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ColorUtils_1 = require("../../../Utils/ColorUtils"),
    ResponsibilityChain_1 = require("../../../Utils/ResponsibilityChain/ResponsibilityChain"),
    RefCompControllerBase_1 = require("./RefCompControllerBase"),
    WALL_COMMON_COLLISION_NAME = new UE.FName("InvisibleWallCommon"),
    WALL_HUGE_BOSS_COLLISION_NAME = new UE.FName("InvisibleWallHugeBoss"),
    WALL_ONLY_BULLET_COLLISION_NAME = new UE.FName("InvisibleWallBulletOnly"),
    WALL_ONLY_MONSTER_COLLISION_NAME = new UE.FName("InvisibleWallMonsterOnly"),
    WALL_ONLY_BLOCK_PLAYER_COLLISION_NAME = new UE.FName("InvisibleWallBlockPlayer"),
    WALL_OVERLAP_PLAYER_COLLISION_NAME = new UE.FName("InvisibleWallOverlapPlayer"),
    WALL_OVERLAP_PLAYER_BLOCK_PAWN_MONSTER_COLLISION_NAME = new UE.FName("InvisibleWallOverlapPlayerBlockPawnMonster"),
    AirWallCollisionPresetToFName = new Map([
        [IAction_1.EAirWallCollisionPreset.HugeBoss, WALL_HUGE_BOSS_COLLISION_NAME],
        [IAction_1.EAirWallCollisionPreset.Normal, WALL_COMMON_COLLISION_NAME],
        [IAction_1.EAirWallCollisionPreset.OnlyBlockPlayer, WALL_ONLY_BLOCK_PLAYER_COLLISION_NAME],
        [IAction_1.EAirWallCollisionPreset.OnlyBullet, WALL_ONLY_BULLET_COLLISION_NAME],
        [IAction_1.EAirWallCollisionPreset.OnlyMonster, WALL_ONLY_MONSTER_COLLISION_NAME],
        [IAction_1.EAirWallCollisionPreset.PlayerOverlap, WALL_OVERLAP_PLAYER_COLLISION_NAME],
        [IAction_1.EAirWallCollisionPreset.OnlyPlayer, WALL_OVERLAP_PLAYER_BLOCK_PAWN_MONSTER_COLLISION_NAME]
    ]),
    PLANEWIDTH = (exports.AIR_WALL = new UE.FName("AirWall"), new UE.FName("PlaneWidth")),
    CIRCLERADIUS = new UE.FName("CircleRadius"),
    PLANEHEIGHT = new UE.FName("PlaneHeight"),
    DEFAULT_HIT_CD = 1,
    DEFAULT_THICKNESS = 100,
    PATH_LENGTH = 3,
    DEBUG_DRAW_TIME = 5,
    LOG_CATEGORY = "AirWallController";
class AirWallEffectParameterContext {
    constructor(e, t, i, r, l, a, o, s) {
        this.ActorRef = e, this.AirWall = t, this.Config = i, this.Transform = r, this.AirWallEffectViewHandles = l,
            this.AirWallRefs = a, this.EntityId = o, this.PbDataId = s
    }
    IsValid() {
        return !StringUtils_1.StringUtils.IsNothing(this.ActorRef) && this.AirWall?.IsValid()
    }
}
class AirWallEffectHandler extends ResponsibilityChain_1.AbstractHandler {
    GetEffectHandleMap(e) {
        return e.AirWallEffectViewHandles
    }
    GetEffectHandleKey(e) {
        return e.ActorRef
    }
    GetAirWallActor(e) {
        return e.AirWall
    }
    SpawnEffectCallback(t, e, i) {
        switch (e) {
            case 1:
            case 4:
            case 0:
                return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7,
                    "[ReferenceComponent:SpawnAirWallEffect]生成空气墙特效失败", ["Result", e], ["PbDataId", t
                        .PbDataId
                    ]));
            case 5:
                break;
            default:
                return
        }
        var r = t.AirWall;
        !t.AirWallRefs?.length || !r?.IsValid() || t.AirWallRefs.findIndex(e => e.op_Equality(FNameUtil_1
            .FNameUtil.GetDynamicFName(t.ActorRef))) < 0 ? EffectSystem_1.EffectSystem.StopEffectById(i,
            "[SceneItemReferenceComponent.SpawnAirWallEffect] 空气墙已经被关闭", !0) : this.SetNiagaraParam(t, i)
    }
    CanHandle(e) {
        var t = this.GetEffectPath(e),
            t = !StringUtils_1.StringUtils.IsNothing(t),
            e = this.GetEffectHandleMap(e)
            .get(this.GetEffectHandleKey(e));
        return t && void 0 === e
    }
    ExecuteProcessing(e) {
        var t = this.GetEffectPath(e),
            t = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, e.Transform, t,
                "[AirWallEffectHandler.ExecuteProcessing]", new EffectContext_1.EffectContext(e.EntityId), 3,
                void 0, this.SpawnEffectCallback.bind(this, e), void 0, !1, !0);
        this.GetEffectHandleMap(e)
            .set(this.GetEffectHandleKey(e), t)
    }
    ShouldStop(e) {
        var t = this.GetEffectHandleMap(e)
            .get(this.GetEffectHandleKey(e));
        return !StringUtils_1.StringUtils.IsNothing(this.GetEffectPath(e)) && !!t
    }
    ExecuteStopping(e) {
        var t = this.GetEffectHandleMap(e),
            e = this.GetEffectHandleKey(e),
            i = t.get(e);
        i && EffectSystem_1.EffectSystem.IsValid(i) && EffectSystem_1.EffectSystem.StopEffectById(i,
            "[AirWallEffectHandler.ExecuteStopping]", !1), t.delete(e)
    }
}
class AirWallEffectCommonHandler extends AirWallEffectHandler {
    GetEffectPath(e) {
        return e.Config.AirWallEffectData ?? ""
    }
    SetNiagaraParam(e, t) {
        var i = this.GetAirWallActor(e),
            r = (MathUtils_1.MathUtils.CommonTempRotator.FromUeRotator(i.K2_GetActorRotation()), i
                .SetActorEnableCollision(!1), i.RootComponent.SetMobility(2), i.K2_SetActorRotation(Rotator_1
                    .Rotator.ZeroRotator, !0), EffectSystem_1.EffectSystem.GetNiagaraComponent(t)),
            l = e.AirWall.BrushComponent.D_GetComponentBounds(),
            a = new Rotator_1.Rotator,
            o = (a.FromUeRotator(e.Transform.Rotator()), e.Config.AirWallEffectThickness ?? DEFAULT_THICKNESS),
            o = l?.BoxExtent.X - o / 2,
            e = e.Config.AirWallEffectHeight ?? 0;
        r?.SetFloatParameter(PLANEWIDTH, 2 * l?.BoxExtent.X), r?.SetFloatParameter(CIRCLERADIUS, o), e && r
            ?.SetFloatParameter(PLANEHEIGHT, e), l?.BoxExtent.Z && (o = Vector_1.Vector.Create(0, 0, -l?.BoxExtent
                    .Z), a.Quaternion()
                .RotateVector(o, o), EffectSystem_1.EffectSystem.GetEffectActor(t)
                ?.D_K2_AddActorWorldOffset(o.ToUeVector(), !1, void 0, !0)), i.K2_SetActorRotation(MathUtils_1
                .MathUtils.CommonTempRotator.ToUeRotator(), !0), i.RootComponent.SetMobility(0), i
            .SetActorEnableCollision(!0)
    }
}
class AirWallEffectSplineHandler extends AirWallEffectHandler {
    GetEffectPath(e) {
        return e.Config.VectorArrayAirWallEffectData ?? ""
    }
    SetNiagaraParam(e, t) {
        var i = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e.PbDataId);
        i ? (i = (0, IComponent_1.getComponent)(i.ComponentsData, "SplineComponent")) ? LevelGamePlayUtils_1
            .LevelGamePlayUtils.SetSplinePointEffectParam(t, e.AirWall.GetTransform(), i.Option.Points) : Log_1.Log
            .CheckError() && Log_1.Log.Error("GeneralLogicTree", 72,
                "[AirWallEffectSplineHandler.SetNiagaraParam] 无法找到样条组件配置", ["PbDataId", e.PbDataId]) : Log_1.Log
            .CheckError() && Log_1.Log.Error("GeneralLogicTree", 72,
                "[AirWallEffectSplineHandler.SetNiagaraParam] 本地无法找到实体数据", ["PbDataId", e.PbDataId])
    }
}
class RefCompAirWallController extends RefCompControllerBase_1.RefCompControllerBase {
        constructor() {
            super(...arguments), this.Type = 1, this.AMf = void 0, this.DMf = void 0, this.zvn = new Map, this.Zvn =
                new Map, this.eMn = new Map, this.gme = void 0, this.tMn = void 0, this.wkd = void 0, this.UMf =
                void 0, this.PKs = (e, t, i) => {
                    var r, l, a = this.zvn.get(e.GetName());
                    void 0 !== a && (a <= 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7,
                        "[AirWall]hitCd小于0, 短时间内会多次触发，不允许往下执行") : (r = TimeUtil_1.TimeUtil.GetServerTime(),
                        void 0 !== (l = this.eMn.get(e.GetName())) && r < l || (this.eMn.set(e.GetName(),
                                r + a), this.gme || (this.gme = Vector_1.Vector.Create(0, 0, 0)), this
                            .tMn || (this.tMn = Quat_1.Quat.Create(0, 0, 0, 1)), Vector_1.Vector
                            .CrossProduct(Vector_1.Vector.ForwardVectorProxy, Vector_1.Vector.Create(i),
                                this.gme), this.gme.Normalize(), l = Math.acos(Vector_1.Vector.DotProduct(
                                Vector_1.Vector.ForwardVectorProxy, Vector_1.Vector.Create(i))), Quat_1.Quat
                            .ConstructorByAxisAngle(this.gme, l, this.tMn), this.gMn(e, this.tMn.ToUeQuat(),
                                t.ToUeVector()))))
                }, this.Zff = (e, t) => {
                    var i, r, l, a;
                    e && e.IsValid() && (this.Zvn.get(e.GetName()) ? (r = e.GetName(), t && t.IsValid() &&
                        t instanceof TsBaseCharacter_1.default && void 0 !== (a = this.zvn.get(r)) && (a <=
                            0 ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7,
                                "[AirWall]hitCd小于0, 短时间内会多次触发，不允许往下执行") : (l = t.CharacterActorComponent) &&
                            l.CreatureData.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Player && l
                            .IsWorldOwner() && (l = TimeUtil_1.TimeUtil.GetServerTime(), void 0 !== (i =
                                this.eMn.get(r)) && l < i || (this.eMn.set(r, l + a), this.gme || (this
                                    .gme = Vector_1.Vector.Create(0, 0, 0)), this.tMn || (this.tMn =
                                    Quat_1.Quat.Create(0, 0, 0, 1)), i = e.D_K2_GetActorLocation(), r =
                                t.D_K2_GetActorLocation(), (l = Vector_1.Vector.Create(r.X - i.X, r.Y -
                                    i.Y, 0))
                                .Normalize(), Vector_1.Vector.CrossProduct(Vector_1.Vector
                                    .ForwardVectorProxy, Vector_1.Vector.Create(l), this.gme), this.gme
                                .Normalize(), a = Math.acos(Vector_1.Vector.DotProduct(Vector_1.Vector
                                    .ForwardVectorProxy, Vector_1.Vector.Create(l))), Quat_1.Quat
                                .ConstructorByAxisAngle(this.gme, a, this.tMn), this.gMn(e, this.tMn
                                    .ToUeQuat(), r))))) : (RefCompAirWallController.U_d(e), this.egf(e)))
                }
        }
        get AirWallEffectViewHandles() {
            return this.AMf || (this.AMf = new Map), this.AMf
        }
        get AirWallRefs() {
            return this.DMf || (this.DMf = new Array), this.DMf
        }
        get AirWallEffectChain() {
            var e, t;
            return this.UMf || (e = new AirWallEffectSplineHandler, t = new AirWallEffectCommonHandler, e.SetNext(
                t), this.UMf = e), this.UMf
        }
        OnStart() {
            this.wkd = UE.NewObject(UE.TraceLineElement.StaticClass()), this.wkd.bIsSingle = !0, this.wkd
                .bIgnoreSelf = !0, this.wkd.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic),
                this.wkd.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStaticIgnoreBullet), this.wkd
                .SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.AcrossBlock)
        }
        OnEnd() {
            if (this.cMn(), this.AirWallEffectViewHandles)
                for (const e of this.AirWallEffectViewHandles.values()) EffectSystem_1.EffectSystem.IsValid(e) &&
                    EffectSystem_1.EffectSystem.StopEffectById(e, "[SceneItemReferenceComponent.OnClear]", !1);
            this.wkd?.Dispose(), this.wkd = void 0
        }
        static U_d(e) {
            e.OnActorHit.Clear();
            e = e.GetComponentByClass(UE.PrimitiveComponent.StaticClass());
            e && e.OnComponentHit.Clear()
        }
        egf(e) {
            e.OnActorBeginOverlap.Remove(this.Zff)
        }
        cMn() {
            if (this.AirWallRefs?.length) {
                for (const t of this.AirWallRefs) {
                    var e = this.ActorSubsystem.GetActor(t);
                    e?.IsValid() && (RefCompAirWallController.U_d(e), this.egf(e), e.SetActorEnableCollision(!1),
                        EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.BulletHitAirWall,
                            this.PKs)) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName
                        .BulletHitAirWall, this.PKs)
                }
                this.AirWallRefs.length = 0, this.zvn.clear(), this.Zvn.clear(), this.eMn.clear()
            }
        }
        Lkd(e, t) {
            return !!this.wkd && (4 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(LOG_CATEGORY) &&
                UE.KismetSystemLibrary.D_DrawDebugArrow(Global_1.Global.BaseCharacter, e.ToUeVector(), t
                    .ToUeVector(), 50, ColorUtils_1.ColorUtils.LinearBlue, DEBUG_DRAW_TIME), this.wkd
                .WorldContextObject = Global_1.Global.BaseCharacter, TraceElementCommon_1.TraceElementCommon
                .SetStartLocation(this.wkd, e), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.wkd,
                    t), TraceElementCommon_1.TraceElementCommon.LineTrace(this.wkd,
                    "NoAirWallBetweenTeamItemAndManager")) && (this.wkd.HitResult?.bBlockingHit ?? !1)
        }
        Pkd(t, i) {
            if (t) {
                4 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(LOG_CATEGORY) && (UE
                    .KismetSystemLibrary.D_DrawDebugBox(Global_1.Global.BaseCharacter, new UE.VectorDouble(t
                            .Origin), new UE.VectorDouble(t.BoxExtent), ColorUtils_1.ColorUtils.LinearBlue,
                        new UE.Rotator, DEBUG_DRAW_TIME), UE.KismetSystemLibrary.D_DrawDebugSphere(Global_1
                        .Global.BaseCharacter, new UE.VectorDouble(t.Origin), t.SphereRadius, 32, ColorUtils_1
                        .ColorUtils.LinearRed, DEBUG_DRAW_TIME, 10));
                let e = void 0;
                if (1 !== i.Type) Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
                    "[LevelEventToggleAirWall] 应该只配置在空气墙管理器实体中", ["context", i]);
                else if (i.EntityId) {
                    i = ModelManager_1.ModelManager.CreatureModel.GetEntityById(i.EntityId);
                    if (i?.Valid && i.Entity?.Valid) {
                        i = i.Entity.CheckGetComponent(1);
                        if (i) {
                            e = i.ActorLocationProxy;
                            for (const a of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!0))
                                if (!a.IsControl()) {
                                    var r = a.EntityHandle?.Entity;
                                    if (r) {
                                        var l = r.GetComponent(103);
                                        if (l && 1 === l.GetTeamState()) {
                                            l = r.GetComponent(1)
                                                .ActorLocationProxy;
                                            if (!MathUtils_1.MathUtils.IsInsideBoxSphereBounds(t, l
                                            .ToUeVectorOld()) || this.Lkd(e, l)) {
                                                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                                    .OnLevelEnvChange, 2);
                                                break
                                            }
                                        }
                                    }
                                }
                        }
                    }
                }
            }
        }
        HandleAirWall(e, t) {
            let i = void 0,
                r = void 0;
            switch (e.Option.Type) {
                case IAction_1.EToggleAirWall.Open:
                    i = e.Option;
                    break;
                case IAction_1.EToggleAirWall.Close:
            }
            for (const n of e.ActorRefs) {
                var l, a, o, s = n.PathName.split(".");
                s.length < PATH_LENGTH ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7,
                    "[ReferenceComponent:ChangeMaterial]actor路径错误", ["RefPath", n]) : (s = s[1] + "." + s[2],
                    l = new UE.FName(s), (a = this.ActorSubsystem.GetActor(l))
                    ?.IsValid() && a.IsA(UE.Brush.StaticClass()) && (a.ActorHasTag(exports.AIR_WALL) || a.Tags
                        .Add(exports.AIR_WALL), a.SetActorEnableCollision(!!i), i ? (o = a.GetComponentByClass(
                                UE.PrimitiveComponent.StaticClass()), 1 === t.Type && RefCompAirWallController
                            .EnableTeleportIntoAirWall && o.OnComponentHit.Add(RefCompAirWallController.k_d
                                .bind(void 0, t.EntityId)), r = r ? MathUtils_1.MathUtils.BoxSphereBoundsUnion(
                                r, o.D_GetComponentBounds()) : o.D_GetComponentBounds(), 4 <= ModelManager_1
                            .ModelManager.SundryModel.GetModuleDebugLevel(LOG_CATEGORY) && o.OnComponentHit.Add(
                                ControllerHolder_1.ControllerHolder.LevelRangeDebugDrawController
                                .DebugDrawComponentHit), AirWallCollisionPresetToFName.has(i.CollisionPreset) ?
                            o.SetCollisionProfileName(AirWallCollisionPresetToFName.get(i.CollisionPreset)) :
                            Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
                                `空气墙配置${i.CollisionPreset}对应物理预设不存在`), this.AirWallRefs.includes(l) || this
                            .AirWallRefs.push(l), this.CMn(s, a, i)) : this.Ivl(a, s, l)))
            }
            this.Pkd(r, t)
        }
        Ivl(t, e, i) {
            RefCompAirWallController.U_d(t), this.egf(t);
            var r = this.AirWallEffectViewHandles?.get(e);
            if (EffectSystem_1.EffectSystem.IsValid(r ?? 0) && EffectSystem_1.EffectSystem.StopEffectById(r,
                    "[SceneItemReferenceComponent.HandleAirWall]", !1), this.AirWallRefs)
                for (let e = 0; e < this.AirWallRefs.length; e++)
                    if (this.AirWallRefs[e].op_Equality(i)) {
                        this.AirWallRefs.splice(e, 1), EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1
                                .EEventName.BulletHitAirWall, this.PKs) && EventSystem_1.EventSystem
                            .RemoveWithTarget(t, EventDefine_1.EEventName.BulletHitAirWall, this.PKs);
                        break
                    } this.zvn.delete(t.GetName()), this.Zvn.delete(t.GetName()), this.eMn.delete(t.GetName()), this
                .AirWallEffectViewHandles?.delete(e)
        }
        CMn(e, t, i) {
            var r = t.GetName(),
                l = t.D_GetTransform(),
                e = (l.SetScale3D(Vector_1.Vector.OneVectorDouble), new AirWallEffectParameterContext(e, t, i, l,
                    this.AirWallEffectViewHandles, this.AirWallRefs, this.Entity.Id, this.PbDataId)),
                l = (this.AirWallEffectChain.Stop(e), this.AirWallEffectChain.Handle(e), i.HitEffectData ?? "");
            l ? (this.Zvn.set(r, l), i.CollisionPreset === IAction_1.EAirWallCollisionPreset.PlayerOverlap && t
                .OnActorBeginOverlap.Add(this.Zff), this.zvn.set(r, i.HitCd || DEFAULT_HIT_CD), t.OnActorHit
                .Add((e, t, i, r) => {
                    this.ExecuteHitWall(e, t, i, r)
                }), EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.BulletHitAirWall, this
                    .PKs) || EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName
                    .BulletHitAirWall, this.PKs)) : this.Zvn.has(r) && this.Zvn.delete(r)
        }
        ExecuteHitWall(e, t, i, r) {
            var l, a;
            t?.IsValid() && t instanceof TsBaseCharacter_1.default && void 0 !== (l = this.zvn.get(e.GetName())) &&
                (l <= 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7,
                        "[AirWall]hitCd小于0, 短时间内会多次触发，不允许往下执行") : r.bBlockingHit && (t = t
                    .CharacterActorComponent) && t.CreatureData.GetEntityType() === Protocol_1.Aki.Protocol.kks
                    .Proto_Player && t.IsWorldOwner() && (t = TimeUtil_1.TimeUtil.GetServerTime(), void 0 !== (a =
                        this.eMn.get(e.GetName())) && t < a || (this.eMn.set(e.GetName(), t + l), this.gme || (
                            this.gme = Vector_1.Vector.Create()), this.tMn || (this.tMn = Quat_1.Quat.Create()),
                        Vector_1.Vector.CrossProduct(Vector_1.Vector.ForwardVectorProxy, Vector_1.Vector.Create(
                            r.Normal), this.gme), this.gme.Normalize(), a = Math.acos(Vector_1.Vector
                            .DotProduct(Vector_1.Vector.ForwardVectorProxy, Vector_1.Vector.Create(r.Normal))),
                        Quat_1.Quat.ConstructorByAxisAngle(this.gme, a, this.tMn), t = UE.KismetMathLibrary
                        .WD_LocalToWorld(GlobalData_1.GlobalData.World, r.ImpactPoint), this.gMn(e, this.tMn
                            .ToUeQuat(), t))))
        }
        gMn(e, t, i) {
            t = new UE.TransformDouble(t, i, Vector_1.Vector.OneVectorDouble), i = this.Zvn.get(e.GetName());
            EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World, t, i,
                "[SceneItemReferenceComponent.ExecuteHitWall]")
        }
        GetAirWallActors() {
            var e = [];
            if (this.AirWallRefs && this.ActorSubsystem)
                for (const i of this.AirWallRefs) {
                    var t = this.ActorSubsystem.GetActor(i);
                    t?.IsValid() && e.push(t)
                }
            return e
        }
    }(exports.RefCompAirWallController = RefCompAirWallController)
    .EnableTeleportIntoAirWall = !1, RefCompAirWallController.k_d = (e, t, i, r, l, a) => {
        e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e))
            ?.Valid && e.Entity?.Valid && (e = e.Entity.CheckGetComponent(1)) && e.Owner?.IsValid() && Global_1.Global
            .BaseCharacter === i && t?.IsA(UE.BrushComponent.StaticClass()) && (MathUtils_1.MathUtils.CommonTempVector
                .FromUeVector(a.ImpactNormal), i = Vector_1.Vector.Create(e.Owner.K2_GetActorLocation()
                    .op_Subtraction(a.ImpactPoint)), MathUtils_1.MathUtils.CommonTempVector.Z = 0, i.Z = 0, MathUtils_1
                .MathUtils.CommonTempVector.Normalize(), i.Normalize(), MathUtils_1.MathUtils.CommonTempVector
                .DotProduct(i) <= MathCommon_1.MathCommon.KindaSmallNumber || (t = Global_1.Global.BaseCharacter
                    ?.GetMovementComponent())
                ?.IsA(UE.CharacterMovementComponent.StaticClass()) && ControllerHolder_1.ControllerHolder
                .TeleportController.TeleportPlayer({
                    ClientReason: "[RefCompAirWallController] 空气墙外侧保底",
                    TargetPosition: e.Owner.D_K2_GetActorLocation(),
                    TargetRotation: Global_1.Global.BaseCharacter?.K2_GetActorRotation(),
                    TargetGravityDirect: t.Kuro_GetGravityDirect()
                }))
    };
//# sourceMappingURL=RefCompAirWallController.js.map
