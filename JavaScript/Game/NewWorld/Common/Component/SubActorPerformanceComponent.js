"use strict";
var SubActorPerformanceComponent_1, __decorate = this && this.__decorate || function (t, e, i, r) {
    var s, n = arguments.length,
        o = n < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, r);
    else
        for (var a = t.length - 1; 0 <= a; a--)(s = t[a]) && (o = (n < 3 ? s(o) : 3 < n ? s(e, i, o) : s(e, i)) ||
            o);
    return 3 < n && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SubActorPerformanceComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager");
class OrientActorData {
    constructor(t, e) {
        this.OriginActor = t, this.TargetActor = e
    }
}
let SubActorPerformanceComponent = SubActorPerformanceComponent_1 =
    class SubActorPerformanceComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.Lo = void 0, this.Hte = void 0, this.EIe = void 0, this.y0l = [], this.E0l =
                new Set, this.I0l = new Set, this.I4C = void 0, this.T4C = new Map, this.Rnn = () => {
                    var t = this.Hte?.GetInteractionMainActor();
                    if (t) {
                        if (this.Lo?.TowardEntity && 0 < this.Lo.TowardEntity.length)
                            for (const r of this.Lo.TowardEntity) {
                                var e, i = t.ReferenceActors?.Get(r.ReferenceActorKey);
                                i && ((e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(r
                                        .TargetEntityId)) ? (e = e?.Entity?.GetComponent(1)) && (this.y0l.push(
                                        new OrientActorData(i, e)), this.T0l(i), this.L0l(r.TargetEntityId)) :
                                    this.R0l(r.TargetEntityId))
                            }
                        this.YUC()
                    }
                }, this.GUe = (t, e, i) => {
                    const r = e.PbDataId;
                    this.E0l.has(r) && (this.E0l.delete(r), "LightPlate" === this.Lo?.PrefabParams?.Params.Type &&
                        this.I4C && this.R4C(r, !0), this.Lo.TowardEntity?.forEach(t => {
                            var e;
                            t.TargetEntityId === r && (e = (this.Hte?.GetInteractionMainActor())
                                .ReferenceActors?.Get(t.ReferenceActorKey), t = ModelManager_1
                                .ModelManager.CreatureModel.GetEntityByPbDataId(t.TargetEntityId)
                                ?.Entity?.GetComponent(1), e) && t && (this.T0l(e), this.y0l.push(
                                new OrientActorData(e, t)), this.L0l(r))
                        }), 0 === this.E0l.size) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                        .AddEntity, this.GUe)
                }, this.zpe = (t, e) => {
                    var i;
                    this.I0l.has(e.PbDataId) && (this.I0l.delete(e.PbDataId), "LightPlate" === this.Lo?.PrefabParams
                        ?.Params.Type && this.I4C && this.R4C(e.PbDataId, !1), (i = this.y0l.find(t => t
                            .TargetActor.CreatureData.GetPbDataId() === e.PbDataId && (this.U0l(t
                                .OriginActor), !0))) && this.y0l.splice(this.y0l.indexOf(i), 1), this.R0l(e
                            .PbDataId))
                }, this.ijf = (t, e) => {
                    var i, r, s = this.Lo?.PrefabParams;
                    s && (i = this.zUC(s), r = this.JUC(s), i !== t && r !== t || (i === t ? this.tjf(s
                        .ReferenceActorKey, e) : r === t && this.ZUC(s.ReferenceActorKey, e)))
                }
        }
        OnInitData(t) {
            t = t.GetParam(SubActorPerformanceComponent_1)[0];
            return this.Lo = t, !0
        }
        OnStart() {
            return this.Hte = this.Entity.GetComponent(218), this.EIe = this.Entity.GetComponent(0), EventSystem_1
                .EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted,
                    this.Rnn), !0
        }
        OnTick(t) {
            this.D0l()
        }
        OnEnd() {
            EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneInteractionShowCompleted, this.Rnn) && EventSystem_1.EventSystem.RemoveWithTarget(this
                    .Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn), EventSystem_1
                .EventSystem.Has(EventDefine_1.EEventName.RemoveEntity, this.zpe) && EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.RemoveEntity, this.zpe), EventSystem_1.EventSystem.Has(
                    EventDefine_1.EEventName.AddEntity, this.GUe) && EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.AddEntity, this.GUe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                    .EntityVarUpdate, this.ijf) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .EntityVarUpdate, this.ijf);
            for (const e of this.T4C.keys()) {
                var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
                t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.RemoveEntity, this.zpe) &&
                    EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.RemoveEntity, this.zpe)
            }
            return this.I4C = void 0, this.T4C.clear(), !0
        }
        YUC() {
            if (this.Lo?.PrefabParams) switch (this.Lo.PrefabParams.Params.Type) {
                case "TimeDisplayMaterial":
                    var t = this.zUC(this.Lo.PrefabParams);
                    t && (t = this.EIe?.GetEntityVar(t)) && (this.tjf(this.Lo.PrefabParams.ReferenceActorKey,
                        t), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                            .EntityVarUpdate, this.ijf));
                    break;
                case "LightPlate":
                    this.cCC();
                    break;
                case "ScoreDisplayMaterial":
                    var t = this.JUC(this.Lo.PrefabParams);
                    t && (t = this.EIe?.GetEntityVar(t)) && (this.ZUC(this.Lo.PrefabParams.ReferenceActorKey,
                        t), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                            .EntityVarUpdate, this.ijf))
            }
        }
        D0l() {
            this.y0l && 0 < this.y0l.length && this.y0l.forEach(t => {
                var e = t.OriginActor.D_K2_GetActorLocation(),
                    i = t.TargetActor.ActorLocation,
                    e = UE.KismetMathLibrary.D_FindLookAtRotation(e, i);
                t.OriginActor.K2_SetActorRotation(e, !1)
            })
        }
        T0l(e) {
            var t = (0, puerts_1.$ref)(void 0),
                i = (e.GetAttachedActors(t, !0), (0, puerts_1.$unref)(t));
            for (let t = 0; t < i.Num(); ++t) {
                var r = i.Get(t);
                r instanceof UE.StaticMeshActor ? r.SetActorHiddenInGame(!1) : r instanceof UE.BP_EffectActor_C ? r
                    .Play("[SubActorPerformanceComp]ShowOrientActor") : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "SceneItem", 31, "[SubActorPerformanceComp] RefActor的子Actor非StaticMesh及EffectActor", [
                            "PbDataId", this.Hte?.CreatureData.GetPbDataId()
                        ], ["refActor", e.GetName()], ["subActor", r.GetName()])
            }
        }
        U0l(e) {
            var t = (0, puerts_1.$ref)(void 0),
                i = (e.GetAttachedActors(t, !0), (0, puerts_1.$unref)(t));
            for (let t = 0; t < i.Num(); ++t) {
                var r = i.Get(t);
                r instanceof UE.StaticMeshActor ? r.SetActorHiddenInGame(!0) : r instanceof UE.BP_EffectActor_C ? r
                    .Stop("[SubActorPerformanceComp]ShowOrientActor", !1) : Log_1.Log.CheckError() && Log_1.Log
                    .Error("SceneItem", 31, "[SubActorPerformanceComp] RefActor的子Actor非StaticMesh及EffectActor", [
                        "PbDataId", this.Hte?.CreatureData.GetPbDataId()
                    ], ["refActor", e.GetName()], ["subActor", r.GetName()])
            }
        }
        R0l(t) {
            this.E0l.add(t), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.GUe) ||
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity, this.GUe)
        }
        L0l(t) {
            this.I0l.add(t), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity, this.zpe) ||
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, this.zpe)
        }
        zUC(t) {
            if ("TimeDisplayMaterial" === t.Params.Type) {
                t = t.Params.TimeDisplayParams;
                if ("Var" === t.Type && "Self" === t.Var.Source) return t.Var.Name
            }
        }
        JUC(t) {
            if ("ScoreDisplayMaterial" === t.Params.Type) {
                t = t.Params.ScoreDisplayParams;
                if ("Var" === t.Type && "Self" === t.Var.Source) return t.Var.Name
            }
        }
        tjf(t, e) {
            var i, r, s, e = e.nTs;
            e && !StringUtils_1.StringUtils.IsBlank(e) && (i = this.Hte?.GetInteractionMainActor()) && (i = i
                .ReferenceActors?.Get(t)) && (r = i.GetComponentByClass(UE.MeshComponent.StaticClass())) && (s =
                e.split(":")) && !(s.length < 3) && (r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil
                    .GetDynamicFName("01"), Number(s[0][0])), r.SetScalarParameterValueOnMaterials(FNameUtil_1
                    .FNameUtil.GetDynamicFName("02"), Number(s[0][1])), r.SetScalarParameterValueOnMaterials(
                    FNameUtil_1.FNameUtil.GetDynamicFName("03"), Number(s[1][0])), r
                .SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("04"), Number(s[1][
                    1])), r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("05"),
                    Number(s[2][0])), r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil
                    .GetDynamicFName("06"), Number(s[2][1])))
        }
        ZUC(t, e) {
            var i, e = e.oTs;
            e && (i = this.Hte?.GetInteractionMainActor()) && (i = i.ReferenceActors?.Get(t)) && (t = i
                .GetComponentByClass(UE.MeshComponent.StaticClass())) && (i = Math.min(MathUtils_1.MathUtils
                    .LongToNumber(e), 999999), ControllerHolder_1.ControllerHolder.TetrisController
                .SetHighestScore(i), ControllerHolder_1.ControllerHolder.TetrisController.SetEntityId(this.Hte
                    .CreatureData.GetCreatureDataId()), e = i.toString()
                .padStart(6, "0"), t.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName(
                    "01"), Number(e[0])), t.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil
                    .GetDynamicFName("02"), Number(e[1])), t.SetScalarParameterValueOnMaterials(FNameUtil_1
                    .FNameUtil.GetDynamicFName("03"), Number(e[2])), t.SetScalarParameterValueOnMaterials(
                    FNameUtil_1.FNameUtil.GetDynamicFName("04"), Number(e[3])), t
                .SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("05"), Number(e[4])),
                t.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("06"), Number(e[5])))
        }
        cCC() {
            var t = this.Hte?.GetReferenceActor(this.Lo.PrefabParams.ReferenceActorKey);
            if (t) {
                var e = this.Lo.PrefabParams.Params;
                if (this.I4C = t, e.RayCastingDetectDis && (t.RayCastingDetectDis = e.RayCastingDetectDis),
                    void 0 !== e.DoNotNeedRayCasting && (t.DoNotNeedRayCasting = e.DoNotNeedRayCasting), void 0 !==
                    e.MultiPlateMode && (t["多个光片模式(玩家离开立刻停止跷跷板)"] = e.MultiPlateMode, e.MultiPlateMode) && t[
                        "SeveralLightPlane?"](), void 0 !== e.LockCollisionMode && (t["锁定碰撞体模式(跷跷板直接关闭)"] = e
                        .LockCollisionMode), t["Max Degree Angle"] = e.MaxDegreeAngle, t[
                        "Return Speed Degrees/Second"] = e.ReturnSpeedDegreePerSecond, t[
                        "Follow Speed Degrees/Second"] = e.FollowSpeedDegreePerSecond, t["Min Active Radius"] = e
                    .MinActiveRadius, t["Max Active Radius"] = e.MaxActiveRadius, t["Enable跷跷板"] = e
                    .EnableLightPlate, e.IgnoreEntities)
                    for (const i of e.IgnoreEntities) {
                        if (!ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i)) return void this.R0l(
                            i);
                        this.R4C(i, !0)
                    }
            }
        }
        R4C(t, e) {
            if (e) {
                e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
                if (e) {
                    var i = e.Entity?.GetComponent(218);
                    if (i) {
                        if (i.GetIsSceneInteractionLoadCompleted()) {
                            var r = [],
                                s = i.GetAllActorsInSceneInteractionLevel();
                            if (s)
                                for (let t = 0; t < s.Num(); ++t) {
                                    var n = s.Get(t);
                                    this.I4C.IgnoreActors.Add(n), r.push(n)
                                }
                            this.T4C.set(t, r)
                        } else EventSystem_1.EventSystem.OnceWithTarget(e.Entity, EventDefine_1.EEventName
                            .OnSceneInteractionShowCompleted, () => {
                                this.L4C(t)
                            });
                        this.I0l.add(t), EventSystem_1.EventSystem.OnceWithTarget(e, EventDefine_1.EEventName
                            .RemoveEntity, this.zpe)
                    }
                }
            } else if (this.T4C.has(t)) {
                i = this.T4C.get(t);
                if (i)
                    for (const o of i) this.I4C.IgnoreActors.Contains(o) && this.I4C.IgnoreActors.RemoveAt(this.I4C
                        .IgnoreActors.FindIndex(o));
                this.T4C.delete(t)
            }
        }
        L4C(t) {
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
            if (e) {
                e = e.Entity?.GetComponent(218);
                if (e) {
                    var i = [],
                        r = e.GetAllActorsInSceneInteractionLevel();
                    if (r)
                        for (let t = 0; t < r.Num(); ++t) {
                            var s = r.Get(t);
                            this.I4C.IgnoreActors.Add(s), i.push(s)
                        }
                    this.T4C.set(t, i)
                }
            }
        }
    };
SubActorPerformanceComponent = SubActorPerformanceComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(
    301)], SubActorPerformanceComponent), exports.SubActorPerformanceComponent = SubActorPerformanceComponent;
//# sourceMappingURL=SubActorPerformanceComponent.js.map
