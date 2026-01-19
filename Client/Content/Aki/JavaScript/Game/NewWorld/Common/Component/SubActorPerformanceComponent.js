"use strict";
var SubActorPerformanceComponent_1, __decorate = this && this.__decorate || function(t, e, i, n) {
    var r, s = arguments.length,
        o = s < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, n);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (o = (s < 3 ? r(o) : 3 < s ? r(e, i, o) : r(e, i)) || o);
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
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager");
class OrientActorData {
    constructor(t, e) {
        this.OriginActor = t, this.TargetActor = e
    }
}
let SubActorPerformanceComponent = SubActorPerformanceComponent_1 = class SubActorPerformanceComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.Lo = void 0, this.Hte = void 0, this.EIe = void 0, this.y0l = [], this.E0l = new Set, this.I0l = new Set, this.o3f = new UE.FName("01"), this.n3f = new UE.FName("02"), this.s3f = new UE.FName("03"), this.a3f = new UE.FName("04"), this.h3f = new UE.FName("05"), this.l3f = new UE.FName("06"), this.Rnn = () => {
            var t, e = this.Hte?.GetInteractionMainActor();
            if (e) {
                if (this.Lo?.TowardEntity && 0 < this.Lo.TowardEntity.length)
                    for (const r of this.Lo.TowardEntity) {
                        var i, n = e.ReferenceActors?.Get(r.ReferenceActorKey);
                        n && ((i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(r.TargetEntityId)) ? (i = i?.Entity?.GetComponent(1)) && (this.y0l.push(new OrientActorData(n, i)), this.T0l(n), this.L0l(r.TargetEntityId)) : this.R0l(r.TargetEntityId))
                    }
                this.Lo?.PrefabParams && (t = this._3f(this.Lo.PrefabParams)) && (t = this.EIe?.GetEntityVar(t)) && (this.u3f(this.Lo.PrefabParams.ReferenceActorKey, t), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.EntityVarUpdate, this.c3f))
            }
        }, this.GUe = (t, e, i) => {
            const n = e.PbDataId;
            this.E0l.has(n) && (this.E0l.delete(n), this.Lo.TowardEntity?.forEach(t => {
                var e;
                t.TargetEntityId === n && (e = (this.Hte?.GetInteractionMainActor()).ReferenceActors?.Get(t.ReferenceActorKey), t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.TargetEntityId)?.Entity?.GetComponent(1), e) && t && (this.T0l(e), this.y0l.push(new OrientActorData(e, t)), this.L0l(n))
            }), 0 === this.E0l.size) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.GUe)
        }, this.zpe = (t, e) => {
            var i;
            this.I0l.has(e.PbDataId) && (this.I0l.delete(e.PbDataId), i = this.y0l.find(t => t.TargetActor.CreatureData.GetPbDataId() === e.PbDataId && (this.U0l(t.OriginActor), !0)), this.y0l.splice(this.y0l.indexOf(i), 1), this.R0l(e.PbDataId))
        }, this.c3f = (t, e) => {
            var i = this.Lo?.PrefabParams;
            i && this._3f(i) === t && this.u3f(i.ReferenceActorKey, e)
        }
    }
    OnInitData(t) {
        t = t.GetParam(SubActorPerformanceComponent_1)[0];
        return this.Lo = t, !0
    }
    OnStart() {
        return this.Hte = this.Entity.GetComponent(212), this.EIe = this.Entity.GetComponent(0), EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn), !0
    }
    OnTick(t) {
        this.D0l()
    }
    OnEnd() {
        return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity, this.zpe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity, this.zpe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.GUe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.GUe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.EntityVarUpdate, this.c3f) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EntityVarUpdate, this.c3f), !0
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
            var n = i.Get(t);
            n instanceof UE.StaticMeshActor ? n.SetActorHiddenInGame(!1) : n instanceof UE.BP_EffectActor_C ? n.Play("[SubActorPerformanceComp]ShowOrientActor") : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31, "[SubActorPerformanceComp] RefActor的子Actor非StaticMesh及EffectActor", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()], ["refActor", e.GetName()], ["subActor", n.GetName()])
        }
    }
    U0l(e) {
        var t = (0, puerts_1.$ref)(void 0),
            i = (e.GetAttachedActors(t, !0), (0, puerts_1.$unref)(t));
        for (let t = 0; t < i.Num(); ++t) {
            var n = i.Get(t);
            n instanceof UE.StaticMeshActor ? n.SetActorHiddenInGame(!0) : n instanceof UE.BP_EffectActor_C ? n.Stop("[SubActorPerformanceComp]ShowOrientActor", !1) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31, "[SubActorPerformanceComp] RefActor的子Actor非StaticMesh及EffectActor", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()], ["refActor", e.GetName()], ["subActor", n.GetName()])
        }
    }
    R0l(t) {
        this.E0l.add(t), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.GUe) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity, this.GUe)
    }
    L0l(t) {
        this.I0l.add(t), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity, this.zpe) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, this.zpe)
    }
    _3f(t) {
        if ("TimeDisplayMaterial" === t.Params.Type) {
            t = t.Params.TimeDisplayParams;
            if ("Var" === t.Type && "Self" === t.Var.Source) return t.Var.Name
        }
    }
    u3f(t, e) {
        var i, n, r, e = e.nTs;
        e && !StringUtils_1.StringUtils.IsBlank(e) && (i = this.Hte?.GetInteractionMainActor()) && (i = i.ReferenceActors?.Get(t)) && (n = i.GetComponentByClass(UE.MeshComponent.StaticClass())) && (r = e.split(":")) && !(r.length < 3) && (n.SetScalarParameterValueOnMaterials(this.o3f, Number(r[0][0])), n.SetScalarParameterValueOnMaterials(this.n3f, Number(r[0][1])), n.SetScalarParameterValueOnMaterials(this.s3f, Number(r[1][0])), n.SetScalarParameterValueOnMaterials(this.a3f, Number(r[1][1])), n.SetScalarParameterValueOnMaterials(this.h3f, Number(r[2][0])), n.SetScalarParameterValueOnMaterials(this.l3f, Number(r[2][1])))
    }
};
SubActorPerformanceComponent = SubActorPerformanceComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(291)], SubActorPerformanceComponent), exports.SubActorPerformanceComponent = SubActorPerformanceComponent;
//# sourceMappingURL=SubActorPerformanceComponent.js.map