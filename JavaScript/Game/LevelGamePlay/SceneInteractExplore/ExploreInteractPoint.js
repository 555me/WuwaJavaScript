"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExploreInteractPoint = void 0;
const UE = require("ue");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
ActorUtils_1 = require("../../Utils/ActorUtils");
EntitySceneInteractPointBase_1 = require("../SceneInteract/Point/EntitySceneInteractPointBase");
SplineLandingResolver_1 = require("../SceneInteract/Point/SplineLandingResolver");
class ExploreInteractPoint extends EntitySceneInteractPointBase_1.EntitySceneInteractPointBase
{
    constructor(t)
    {
        super();
        this.nx = t;
        this.S1S = 0;
        this.b1n = !1;
        this.TMS = void 0;
        this.RMS = Vector_1.Vector.Create();
        this.LMS = Quat_1.Quat.Create();
        this.dAS = new SplineLandingResolver_1.SplineLandingResolver;
        this.aln = void 0;
        this.Rhl = void 0;
        this._sr = new Set;
        this.d4l = new Set;
        this.m4l = new Set;
        this.C4l = new Set;
        this.E1S = t =>
        {
            this.b1n = t
        };
        this.GUe = (t, e, i) =>
        {
            (0 === this.C4l.size || e?.Valid && (this.C4l.has(e.PbDataId) && (this.m4l.add(e.Entity); this.C4l.delete(e.PbDataId)); 0 === this.C4l.size)) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.GUe)
        };
        this.S1S = this.nx.GetInteractTagId() ?? 0
    }
    GetPointStrategyType()
    {
        return 0
    }
    GetInteractType()
    {
        return this.nx.GetInteractType()
    }
    Init()
    {
        super.Init();
        var t;
        e = this.GetEntityHandle()?.Entity;
        e && (t = e.GetComponent(95)) && (this.b1n = t.IsOverlappingPlayer(), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.E1S); this.p4l())
    }
    Clear()
    {
        this.b1n = !1;
        this.dAS.Clear();
        this.I1S();
        this.nx.Dispose();
        var t = this.GetEntityHandle()?.Entity;
        t && (EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.E1S), super.Clear())
    }
    GetEntityHandle()
    {
        return this.nx.GetEntityHandle()
    }
    GetLocation()
    {
        return this.dAS.GetResolvedLocation() ?? super.GetLocation()
    }
    CheckEntityCondition()
    {
        return !!this.b1n && this.nx.CheckEntityCondition(this.GetOwnerActor())
    }
    GetLockWeight(t)
    {
        return this.nx.GetLockWeight(this.GetLocation(), t)
    }
    BuildLockWeightDebugText(t)
    {
        return this.nx.BuildLockWeightDebugText(this.GetLocation(), t)
    }
    GetInteractTagId()
    {
        return this.S1S
    }
    UseTwoPhaseBlockCheck()
    {
        return this.nx.UseTwoPhaseBlockCheck()
    }
    ClearResolvedSplineLanding()
    {
        this.dAS.Clear()
    }
    TryResolveSplineLanding(t)
    {
        this.dAS.TryResolve(this.nx.TryGetLandingSpline(); super.GetLocation(), t)
    }
    GetRaycastDestLocation()
    {
        var t, e;
        i = this.GetLocation();
        if (i) return (t = this.nx.GetRaycastDestOffset()) && (e = this.GetEntityHandle()?.Entity?.GetComponent(1))?.Owner ? (this.TMS || (this.TMS = Vector_1.Vector.Create()); this.RMS.Set(t.X ?? 0, t.Y ?? 0, t.Z ?? 0), e.ActorRotationProxy.Quaternion(this.LMS); this.LMS.RotateVector(this.RMS; this.RMS); this.TMS.DeepCopy(i); this.TMS.AdditionEqual(this.RMS); this.TMS) : i
    }
    p4l()
    {
        var t = this.nx.GetIgnoresCollisionCfg();
        if (t)
        {
            this.aln = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroActorSubsystem.StaticClass());
            for (const n of t.IgnoreEntitys)
            {
                var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(n);
                e && e.Valid && e.Entity && e.Entity.Valid ? this.m4l.add(e.Entity) : this.C4l.add(n)
            }
            0 < this.C4l.size && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity; this.GUe) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.GUe));
            for (const r of t.IgnoreActors)
            {
                var i = r.PathName.split(".")[1] + "." + r.PathName.split(".")[2];
                s = this.aln.GetActor(new UE.FName(i));
                s ? this._sr.add(s) : this.d4l.add(i)
            }
            0 < this.d4l.size && (this.Rhl = t =>
            {
                var e = t?.toString();
                e && this.d4l.has(e) && (this.d4l.delete(e); e = this.aln?.GetActor(t)) && this._sr.add(e);
                0 === this.d4l.size && (this.aln?.OnAddToSubsystem.Remove(this.Rhl); this.Rhl = void 0)
            }; this.aln.OnAddToSubsystem.Add(this.Rhl))
        }
    }
    I1S()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity; this.GUe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.GUe);
        this.Rhl && (this.aln?.OnAddToSubsystem.Remove(this.Rhl); this.Rhl = void 0);
        this.aln = void 0;
        this._sr.clear();
        this.d4l.clear();
        this.m4l.clear();
        this.C4l.clear()
    }
    FilterTraceResult(t, e)
    {
        if (t)
        {
            var i = e.HitResult?.Actors;
            if (i)
            {
                var s = this.GetEntityHandle()?.Entity;
                for (let t = 0; t < i.Num(); t++)
                {
                    var n = i.Get(t);
                    if (void 0 !== n && !this._sr.has(n))
                    {
                        let t = void 0;
                        if (!((t = (UE.KuroStaticLibrary.IsImplementInterface(n.GetClass(), UE.BPI_CreatureInterface_C.StaticClass()) ? ActorUtils_1.ActorUtils : ModelManager_1.ModelManager.SceneInteractionModel).GetEntityByActor(n))?.Entity && this.m4l.has(t.Entity) || t?.Entity === s)) return !0
                    }
                }
            }
        }
        return !1
    }
}
exports.ExploreInteractPoint = ExploreInteractPoint;
//# sourceMappingURL=ExploreInteractPoint.js.map
