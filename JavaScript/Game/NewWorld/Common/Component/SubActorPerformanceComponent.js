"use strict";
var SubActorPerformanceComponent_1, __decorate = this && this.__decorate || function(t, e, i, r) {
    var n, s = arguments.length,
        o = s < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, r);
    else
        for (var a = t.length - 1; 0 <= a; a--)(n = t[a]) && (o = (s < 3 ? n(o) : 3 < s ? n(e, i, o) : n(e, i)) || o);
    return 3 < s && o && Object.defineProperty(e, i, o), o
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
let SubActorPerformanceComponent = SubActorPerformanceComponent_1 = class SubActorPerformanceComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.Lo = void 0, this.Hte = void 0, this.EIe = void 0, this.y0l = [], this.E0l = new Set, this.I0l = new Set, this.Rnn = () => {
            var t = this.Hte?.GetInteractionMainActor();
            if (t) {
                if (this.Lo?.TowardEntity && 0 < this.Lo.TowardEntity.length)
                    for (const r of this.Lo.TowardEntity) {
                        var e, i = t.ReferenceActors?.Get(r.ReferenceActorKey);
                        i && ((e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(r.TargetEntityId)) ? (e = e?.Entity?.GetComponent(1)) && (this.y0l.push(new OrientActorData(i, e)), this.T0l(i), this.L0l(r.TargetEntityId)) : this.R0l(r.TargetEntityId))
                    }
                this.MpC()
            }
        }, this.GUe = (t, e, i) => {
            const r = e.PbDataId;
            this.E0l.has(r) && (this.E0l.delete(r), this.Lo.TowardEntity?.forEach(t => {
                var e;
                t.TargetEntityId === r && (e = (this.Hte?.GetInteractionMainActor()).ReferenceActors?.Get(t.ReferenceActorKey), t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.TargetEntityId)?.Entity?.GetComponent(1), e) && t && (this.T0l(e), this.y0l.push(new OrientActorData(e, t)), this.L0l(r))
            }), 0 === this.E0l.size) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.GUe)
        }, this.zpe = (t, e) => {
            var i;
            this.I0l.has(e.PbDataId) && (this.I0l.delete(e.PbDataId), i = this.y0l.find(t => t.TargetActor.CreatureData.GetPbDataId() === e.PbDataId && (this.U0l(t.OriginActor), !0)), this.y0l.splice(this.y0l.indexOf(i), 1), this.R0l(e.PbDataId))
        }, this.ijf = (t, e) => {
            var i, r, n = this.Lo?.PrefabParams;
            n && (i = this.EpC(n), r = this.IpC(n), i !== t && r !== t || (i === t ? this.tjf(n.ReferenceActorKey, e) : r === t && this.TpC(n.ReferenceActorKey, e)))
        }
    }
    OnInitData(t) {
        t = t.GetParam(SubActorPerformanceComponent_1)[0];
        return this.Lo = t, !0
    }
    OnStart() {
        return this.Hte = this.Entity.GetComponent(215), this.EIe = this.Entity.GetComponent(0), EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn), !0
    }
    OnTick(t) {
        this.D0l()
    }
    OnEnd() {
        return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity, this.zpe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity, this.zpe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.GUe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.GUe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.EntityVarUpdate, this.ijf) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EntityVarUpdate, this.ijf), !0
    }
    MpC() {
        var t;
        this.Lo?.PrefabParams && ((t = this.EpC(this.Lo.PrefabParams)) && (t = this.EIe?.GetEntityVar(t)) && (this.tjf(this.Lo.PrefabParams.ReferenceActorKey, t), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.EntityVarUpdate, this.ijf)), t = this.IpC(this.Lo.PrefabParams)) && (t = this.EIe?.GetEntityVar(t)) && (this.TpC(this.Lo.PrefabParams.ReferenceActorKey, t), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.EntityVarUpdate, this.ijf))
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
            r instanceof UE.StaticMeshActor ? r.SetActorHiddenInGame(!1) : r instanceof UE.BP_EffectActor_C ? r.Play("[SubActorPerformanceComp]ShowOrientActor") : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31, "[SubActorPerformanceComp] RefActor的子Actor非StaticMesh及EffectActor", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()], ["refActor", e.GetName()], ["subActor", r.GetName()])
        }
    }
    U0l(e) {
        var t = (0, puerts_1.$ref)(void 0),
            i = (e.GetAttachedActors(t, !0), (0, puerts_1.$unref)(t));
        for (let t = 0; t < i.Num(); ++t) {
            var r = i.Get(t);
            r instanceof UE.StaticMeshActor ? r.SetActorHiddenInGame(!0) : r instanceof UE.BP_EffectActor_C ? r.Stop("[SubActorPerformanceComp]ShowOrientActor", !1) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31, "[SubActorPerformanceComp] RefActor的子Actor非StaticMesh及EffectActor", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()], ["refActor", e.GetName()], ["subActor", r.GetName()])
        }
    }
    R0l(t) {
        this.E0l.add(t), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.GUe) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity, this.GUe)
    }
    L0l(t) {
        this.I0l.add(t), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity, this.zpe) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, this.zpe)
    }
    EpC(t) {
        if ("TimeDisplayMaterial" === t.Params.Type) {
            t = t.Params.TimeDisplayParams;
            if ("Var" === t.Type && "Self" === t.Var.Source) return t.Var.Name
        }
    }
    IpC(t) {
        if ("ScoreDisplayMaterial" === t.Params.Type) {
            t = t.Params.ScoreDisplayParams;
            if ("Var" === t.Type && "Self" === t.Var.Source) return t.Var.Name
        }
    }
    tjf(t, e) {
        var i, r, n, e = e.nTs;
        e && !StringUtils_1.StringUtils.IsBlank(e) && (i = this.Hte?.GetInteractionMainActor()) && (i = i.ReferenceActors?.Get(t)) && (r = i.GetComponentByClass(UE.MeshComponent.StaticClass())) && (n = e.split(":")) && !(n.length < 3) && (r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("01"), Number(n[0][0])), r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("02"), Number(n[0][1])), r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("03"), Number(n[1][0])), r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("04"), Number(n[1][1])), r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("05"), Number(n[2][0])), r.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("06"), Number(n[2][1])))
    }
    TpC(t, e) {
        var i, e = e.oTs;
        e && (i = this.Hte?.GetInteractionMainActor()) && (i = i.ReferenceActors?.Get(t)) && (t = i.GetComponentByClass(UE.MeshComponent.StaticClass())) && (i = Math.min(MathUtils_1.MathUtils.LongToNumber(e), 999999), ControllerHolder_1.ControllerHolder.TetrisController.SetHighestScore(i), ControllerHolder_1.ControllerHolder.TetrisController.SetEntityId(this.Hte.CreatureData.GetCreatureDataId()), e = i.toString().padStart(6, "0"), t.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("01"), Number(e[0])), t.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("02"), Number(e[1])), t.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("03"), Number(e[2])), t.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("04"), Number(e[3])), t.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("05"), Number(e[4])), t.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName("06"), Number(e[5])))
    }
};
SubActorPerformanceComponent = SubActorPerformanceComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(295)], SubActorPerformanceComponent), exports.SubActorPerformanceComponent = SubActorPerformanceComponent;
//# sourceMappingURL=SubActorPerformanceComponent.js.map