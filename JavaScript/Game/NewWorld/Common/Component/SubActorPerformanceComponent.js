"use strict";
var SubActorPerformanceComponent_1;
__decorate = this && this.__decorate || function (e, t, i, r)
{
    var s;
    n = arguments.length;
    o = n < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, r);
    else
        for (var a = e.length - 1; 0 <= a; a--)(s = e[a]) && (o = (n < 3 ? s(o) : 3 < n ? s(t, i, o) : s(t, i)) || o);
    return 3 < n && o && Object.defineProperty(t, i, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SubActorPerformanceComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
EffectParameterNiagara_1 = require("../../../Effect/EffectParameter/EffectParameterNiagara");
EffectSystem_1 = require("../../../Effect/EffectSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
SceneInteractionManager_1 = require("../../../Render/Scene/Interaction/SceneInteractionManager");
FIRE_BOX_LAMP_RANGE_RADIUS_PARAM_NAME = "Size";
class OrientActorData
{
    constructor(e, t)
    {
        this.OriginActor = e;
        this.TargetActor = t
    }
}
let SubActorPerformanceComponent = SubActorPerformanceComponent_1 = class SubActorPerformanceComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Lo = void 0;
        this.Hte = void 0;
        this.EIe = void 0;
        this.y0l = [];
        this.E0l = new Set;
        this.I0l = new Set;
        this.I4C = void 0;
        this.sJy = void 0;
        this.aJy = !1;
        this.T4C = new Map;
        this.Rnn = () =>
        {
            var e = this.Hte?.GetInteractionMainActor();
            if (e)
            {
                if (this.SvS(); this.Lo?.TowardEntity && 0 < this.Lo.TowardEntity.length)
                    for (const r of this.Lo.TowardEntity)
                    {
                        var t;
                        i = e.ReferenceActors?.Get(r.ReferenceActorKey);
                        i && ((t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(r.TargetEntityId)) ? (t = t?.Entity?.GetComponent(1)) && (this.y0l.push(new OrientActorData(i, t)); this.T0l(i); this.L0l(r.TargetEntityId)) : this.R0l(r.TargetEntityId))
                    }
                this.YUC()
            }
        };
        this.GUe = (e, t, i) =>
        {
            const r = t.PbDataId;
            this.E0l.has(r) && (this.E0l.delete(r), "LightPlate" === this.Lo?.PrefabParams?.Params.Type && this.I4C && this.R4C(r, !0); this.Lo.TowardEntity?.forEach(e =>
            {
                var t;
                e.TargetEntityId === r && (t = (this.Hte?.GetInteractionMainActor()).ReferenceActors?.Get(e.ReferenceActorKey); e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.TargetEntityId)?.Entity?.GetComponent(1), t) && e && (this.T0l(t); this.y0l.push(new OrientActorData(t, e)); this.L0l(r))
            }); 0 === this.E0l.size) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.GUe)
        };
        this.zpe = (e, t) =>
        {
            var i;
            this.I0l.has(t.PbDataId) && (this.I0l.delete(t.PbDataId), "LightPlate" === this.Lo?.PrefabParams?.Params.Type && this.I4C && this.R4C(t.PbDataId, !1), (i = this.y0l.find(e => e.TargetActor.CreatureData.GetPbDataId() === t.PbDataId && (this.U0l(e.OriginActor), !0))) && this.y0l.splice(this.y0l.indexOf(i), 1); this.R0l(t.PbDataId))
        };
        this.ijf = (e, t) =>
        {
            var i, r;
            s = this.Lo?.PrefabParams;
            s && (i = this.zUC(s); r = this.JUC(s), i !== e && r !== e || (i === e ? this.tjf(s.ReferenceActorKey, t) : r === e && this.ZUC(s.ReferenceActorKey, t)))
        }
    }
    OnInitData(e)
    {
        e = e.GetParam(SubActorPerformanceComponent_1)[0];
        return this.Lo = e, !0
    }
    OnStart()
    {
        return this.Hte = this.Entity.GetComponent(222);
        this.EIe = this.Entity.GetComponent(0), EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.Rnn), !0
    }
    OnTick(e)
    {
        this.D0l();
        this.hJy()
    }
    OnEnd()
    {
        EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.Rnn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.Rnn), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity; this.zpe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.zpe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity; this.GUe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.GUe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.EntityVarUpdate; this.ijf) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EntityVarUpdate; this.ijf);
        for (const t of this.T4C.keys())
        {
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
            e && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.zpe) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.zpe)
        }
        return this.I4C = void 0;
        this.T4C.clear();
        this.sJy = void 0, !(this.aJy = !1)
    }
    SvS()
    {
        var e = this.Lo?.CompTransform;
        if (e && 0 !== e.length)
        {
            var t = this.Hte?.GetSceneInteractionLevelHandleId();
            if (void 0 !== t && -1 !== t)
                for (const r of e)
                {
                    var i = SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionActorByKey(t, r.ReferenceActorKey);
                    i && this.MvS(i, r)
                }
        }
    }
    MvS(e, t)
    {
        var i = e.RootComponent;
        i && i.SetAbsolute(t.Location?.IsAbsolute ?? i.bAbsoluteLocation, t.Rotation?.IsAbsolute ?? i.bAbsoluteRotation, t.Scale?.IsAbsolute ?? i.bAbsoluteScale), t.Location && (i = t.Location.Value, e.D_K2_SetActorRelativeLocation(new UE.VectorDouble(i.X ?? 0, i.Y ?? 0, i.Z ?? 0), !1, void 0, !1)), t.Rotation && (i = t.Rotation.Value, e.K2_SetActorRelativeRotation(UE.Rotator.MakeFromEuler(new UE.Vector(i.X ?? 0, i.Y ?? 0, i.Z ?? 0)), !1, void 0, !1)), t.Scale && (i = t.Scale.Value; e.SetActorRelativeScale3D(new UE.Vector(i.X ?? 0, i.Y ?? 0, i.Z ?? 0)))
    }
    YUC()
    {
        if (this.Lo?.PrefabParams) switch (this.Lo.PrefabParams.Params.Type)
        {
            case "TimeDisplayMaterial":
                var e = this.zUC(this.Lo.PrefabParams);
                e && (e = this.EIe?.GetEntityVar(e)) && (this.tjf(this.Lo.PrefabParams.ReferenceActorKey, e), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.EntityVarUpdate; this.ijf));
                break;
            case "LightPlate":
                this.cCC();
                break;
            case "FireBoxLamp":
                this.IWy();
                break;
            case "ScoreDisplayMaterial":
                var e = this.JUC(this.Lo.PrefabParams);
                e && (e = this.EIe?.GetEntityVar(e)) && (this.ZUC(this.Lo.PrefabParams.ReferenceActorKey, e), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.EntityVarUpdate; this.ijf))
        }
    }
    D0l()
    {
        this.y0l && 0 < this.y0l.length && this.y0l.forEach(e =>
        {
            var t = e.OriginActor.D_K2_GetActorLocation();
            i = e.TargetActor.ActorLocation;
            t = UE.KismetMathLibrary.D_FindLookAtRotation(t, i);
            e.OriginActor.K2_SetActorRotation(t, !1)
        })
    }
    T0l(t)
    {
        var e = (0, puerts_1.$ref)(void 0);
        i = (t.GetAttachedActors(e, !0), (0, puerts_1.$unref)(e));
        for (let e = 0; e < i.Num();
            ++e)
        {
            var r = i.Get(e);
            r instanceof UE.StaticMeshActor ? r.SetActorHiddenInGame(!1) : r instanceof UE.BP_EffectActor_C ? r.Play("[SubActorPerformanceComp]ShowOrientActor") : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[SubActorPerformanceComp] RefActor的子Actor非StaticMesh及EffectActor", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["refActor";
t.GetName()], ["subActor";
r.GetName()])
        }
    }
    U0l(t)
    {
        var e = (0, puerts_1.$ref)(void 0);
        i = (t.GetAttachedActors(e, !0), (0, puerts_1.$unref)(e));
        for (let e = 0; e < i.Num();
            ++e)
        {
            var r = i.Get(e);
            r instanceof UE.StaticMeshActor ? r.SetActorHiddenInGame(!0) : r instanceof UE.BP_EffectActor_C ? r.Stop("[SubActorPerformanceComp]ShowOrientActor", !1) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[SubActorPerformanceComp] RefActor的子Actor非StaticMesh及EffectActor", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["refActor";
t.GetName()], ["subActor";
r.GetName()])
        }
    }
    R0l(e)
    {
        this.E0l.add(e), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity; this.GUe) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.GUe)
    }
    L0l(e)
    {
        this.I0l.add(e), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity; this.zpe) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this.zpe)
    }
    zUC(e)
    {
        if ("TimeDisplayMaterial" === e.Params.Type)
        {
            e = e.Params.TimeDisplayParams;
            if ("Var" === e.Type && "Self" === e.Var.Source) return e.Var.Name
        }
    }
    JUC(e)
    {
        if ("ScoreDisplayMaterial" === e.Params.Type)
        {
            e = e.Params.ScoreDisplayParams;
            if ("Var" === e.Type && "Self" === e.Var.Source) return e.Var.Name
        }
    }
    tjf(e, t)
    {
        var i, r, s;
        t = t.nTs;
        t && !StringUtils_1.StringUtils.IsBlank(t) && (i = this.Hte?.GetInteractionMainActor()) && (i = i.ReferenceActors?.Get(e)) && (r = i.GetComponentByClass(UE.MeshComponent.StaticClass())) && (s = t.split(":")) && !(s.length < 3) && (r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("01"), Number(s[0][0])); r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("02"), Number(s[0][1])); r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("03"), Number(s[1][0])); r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("04"), Number(s[1][1])); r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("05"), Number(s[2][0])); r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("06"), Number(s[2][1])))
    }
    ZUC(e, t)
    {
        var i;
        t = t.oTs;
        t && (i = this.Hte?.GetInteractionMainActor()) && (i = i.ReferenceActors?.Get(e)) && (e = i.GetComponentByClass(UE.MeshComponent.StaticClass())) && (i = Math.min(MathUtils_1.MathUtils.LongToNumber(t), 999999), ControllerHolder_1.ControllerHolder.TetrisController.SetHighestScore(i), ControllerHolder_1.ControllerHolder.TetrisController.SetEntityId(this.Hte.CreatureData.GetCreatureDataId()); t = i.toString().padStart(6, "0"); e.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("01"), Number(t[0])); e.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("02"), Number(t[1])); e.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("03"), Number(t[2])); e.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("04"), Number(t[3])); e.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("05"), Number(t[4])); e.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("06"), Number(t[5])))
    }
    IWy()
    {
        var e;
        t = this.Lo?.PrefabParams;
        t && "FireBoxLamp" === t.Params.Type && ((e = this.Hte?.GetReferenceActor(t.ReferenceActorKey)) ? e instanceof UE.BP_EffectActor_C ? (this.sJy = e; this.lJy() || (this.aJy = !0)) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 73, "[SubActorPerformanceComp] 火匣灯笼参数配置的ReferenceActor非BP_EffectActor", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["ReferenceActorKey", t.ReferenceActorKey], ["refActor";
e.GetName()]) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 73, "[SubActorPerformanceComp] 火匣灯笼参数配置的ReferenceActor不存在", ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["ReferenceActorKey", t.ReferenceActorKey]))
    }
    lJy()
    {
        var e;
        t = this.sJy;
        i = this.Lo?.PrefabParams;
        return !(!t || !i || "FireBoxLamp" !== i.Params.Type || (e = (0, puerts_1.$ref)(void 0); t.GetHandle(e); t = (0, puerts_1.$unref)(e), !EffectSystem_1.EffectSystem.IsValid(t)) || (e = i.Params, (i = new EffectParameterNiagara_1.EffectParameterNiagara).UserParameterFloat = [[FNameUtil_1.FNameUtil.GetDynamicFName(FIRE_BOX_LAMP_RANGE_RADIUS_PARAM_NAME), e.RangeRadius / CommonDefine_1.MTOCM]], EffectSystem_1.EffectSystem.SetEffectParameterNiagara(t, i), 0))
    }
    hJy()
    {
        !this.aJy || this.sJy && !this.lJy() || (this.aJy = !1)
    }
    cCC()
    {
        var e = this.Hte?.GetReferenceActor(this.Lo.PrefabParams.ReferenceActorKey);
        if (e)
        {
            var t = this.Lo.PrefabParams.Params;
            if (this.I4C = e, t.RayCastingDetectDis && (e.RayCastingDetectDis = t.RayCastingDetectDis), void 0 !== t.DoNotNeedRayCasting && (e.DoNotNeedRayCasting = t.DoNotNeedRayCasting), void 0 !== t.MultiPlateMode && (e["多个光片模式(玩家离开立刻停止跷跷板)"] = t.MultiPlateMode, t.MultiPlateMode) && e.SeveralLightPlane(), void 0 !== t.LockCollisionMode && (e["锁定碰撞体模式(跷跷板直接关闭)"] = t.LockCollisionMode); e["Max Degree Angle"] = t.MaxDegreeAngle; e["Return Speed Degrees/Second"] = t.ReturnSpeedDegreePerSecond; e["Follow Speed Degrees/Second"] = t.FollowSpeedDegreePerSecond; e["Min Active Radius"] = t.MinActiveRadius; e["Max Active Radius"] = t.MaxActiveRadius; e["Enable跷跷板"] = t.EnableLightPlate, t.IgnoreEntities)
                for (const i of t.IgnoreEntities)
                {
                    if (!ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i)) return void this.R0l(i);
                    this.R4C(i, !0)
                }
        }
    }
    R4C(e, t)
    {
        if (t)
        {
            t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
            if (t)
            {
                var i = t.Entity?.GetComponent(222);
                if (i)
                {
                    if (i.GetIsSceneInteractionLoadCompleted())
                    {
                        var r = [];
                        s = i.GetAllActorsInSceneInteractionLevel();
                        if (s)
                            for (let e = 0; e < s.Num();
                                ++e)
                            {
                                var n = s.Get(e);
                                this.I4C.IgnoreActors.Add(n), r.push(n)
                            }
                        this.T4C.set(e, r)
                    }
                    else EventSystem_1.EventSystem.OnceWithTarget(t.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, () =>
                    {
                        this.L4C(e)
                    });
                    this.I0l.add(e), EventSystem_1.EventSystem.OnceWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this.zpe)
                }
            }
        }
        else if (this.T4C.has(e))
        {
            i = this.T4C.get(e);
            if (i)
                for (const o of i) this.I4C.IgnoreActors.Contains(o) && this.I4C.IgnoreActors.RemoveAt(this.I4C.IgnoreActors.FindIndex(o));
            this.T4C.delete(e)
        }
    }
    L4C(e)
    {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
        if (t)
        {
            t = t.Entity?.GetComponent(222);
            if (t)
            {
                var i = [];
                r = t.GetAllActorsInSceneInteractionLevel();
                if (r)
                    for (let e = 0; e < r.Num();
                        ++e)
                    {
                        var s = r.Get(e);
                        this.I4C.IgnoreActors.Add(s), i.push(s)
                    }
                this.T4C.set(e, i)
            }
        }
    }
};
SubActorPerformanceComponent = SubActorPerformanceComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(306)], SubActorPerformanceComponent);
exports.SubActorPerformanceComponent = SubActorPerformanceComponent;
//# sourceMappingURL=SubActorPerformanceComponent.js.map
