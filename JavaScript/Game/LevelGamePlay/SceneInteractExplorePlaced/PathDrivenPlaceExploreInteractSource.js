"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PathDrivenPlaceExploreInteractSource = void 0;
const Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
InteractBoxQueryManager_1 = require("../SceneInteract/InteractBoxQueryManager");
SceneInteractPointFactoryRegistry_1 = require("../SceneInteract/Point/SceneInteractPointFactoryRegistry");
SceneInteractPointManager_1 = require("../SceneInteract/SceneInteractPointManager");
PlacedExploreInteractSkillPointContext_1 = require("./PlacedExploreInteractSkillPointContext");
class PathDrivenPlaceExploreInteractSource
{
    constructor(t, e, i)
    {
        this.sDe = t;
        this.Lo = e;
        this.x_S = i;
        this.ErS = [];
        this.k1S = [];
        this.B_S = void 0;
        this.k_S = void 0;
        this.PMS = void 0;
        this.G1S = !1;
        this.G_S = () =>
        {
            this.q_S()
        }
    }
    GetInteractPoints()
    {
        return this.ErS
    }
    Activate()
    {
        this.k_();
        this.q_S()
    }
    Dispose()
    {
        this.IQn();
        this.mYi()
    }
    k_()
    {
        var t = this.sDe.Entity;
        t && (EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnPathDrivenActorBatchSpawnedChanged; this.G_S), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnPathDrivenActorRunStateChanged; this.G_S))
    }
    IQn()
    {
        var t = this.sDe.Entity;
        t && (EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnPathDrivenActorBatchSpawnedChanged; this.G_S), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnPathDrivenActorRunStateChanged; this.G_S))
    }
    q_S()
    {
        var t = this.sDe.Entity?.GetComponent(381);
        t?.IsBatchSpawned() && !t.IsRunning() ? this.yut() : this.mYi()
    }
    yut()
    {
        this.G1S || (this.q1S(), SceneInteractPointManager_1.SceneInteractPointManager.Register(this); this.G1S = !0)
    }
    mYi()
    {
        this.G1S && (SceneInteractPointManager_1.SceneInteractPointManager.Unregister(this); this.ErS.length = 0; this.O1S(); this.G1S = !1)
    }
    q1S()
    {
        this.ErS.length = 0;
        this.O1S();
        var t = this.sDe.Entity?.GetComponent(381);
        if (t)
            for (const e of t.GetDetectableActors()) e?.IsValid() && this.F1S(e)
    }
    F1S(i)
    {
        var r = Vector_1.Vector.Create(i.D_K2_GetActorLocation());
        s = Rotator_1.Rotator.Create(i.K2_GetActorRotation()).Quaternion();
        n = InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.RegisterSnapshot(r, s, [this.O_S()])[0];
        e = (this.k1S.push(n); this.F_S());
        a = InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.RegisterSnapshot(r, s, e);
        o = Vector_1.Vector.Create();
        h = this.AMS();
        for (let t = 0; t < e.length; t++)
        {
            var c = e[t];
            _ = a[t];
            v = (this.k1S.push(_), c.PointLocationOffsets);
            l = Math.max(v.length, 1);
            for (let e = 0; e < l; e++)
            {
                var u = e < v.length ? v[e] : void 0;
                f = Vector_1.Vector.Create();
                u ? (s.RotateVector(u, o), r.Addition(o, f)) : f.DeepCopy(r);
                let t = void 0;
                h && (t = Vector_1.Vector.Create(), s.RotateVector(h, o), f.Addition(o, t));
                u = SceneInteractPointFactoryRegistry_1.SceneInteractPointFactoryRegistry.Create(new PlacedExploreInteractSkillPointContext_1.PlacedExploreInteractSkillPointContext(this.Lo; this.sDe, i, f, _, n, t, c.LandingSplineEntityId));
                u && this.ErS.push(u)
            }
        }
    }
    AMS()
    {
        var t = this.x_S.RaycastDestOffset;
        if (t) return this.PMS || (this.PMS = this.V_S(t));
        this.PMS
    }
    O1S()
    {
        for (const t of this.k1S) InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.Release(t);
        this.k1S.length = 0
    }
    F_S()
    {
        return this.B_S || (this.B_S = [this.N_S(this.x_S.TopParams, void 0);
this.N_S(this.x_S.BottomParams; this.x_S.BottomRangeSplineEntityId)]);
        this.B_S
    }
    N_S(t, e)
    {
        return {
            LocationOffset: this.V_S(t.BoxShape.Center),
            HalfExtent: this.V_S(t.BoxShape.Size),
            PointLocationOffsets: t.PointOffsets.map(t => this.V_S(t)),
            LandingSplineEntityId: e
        }
    }
    O_S()
    {
        var t;
        return this.k_S || (t = this.x_S.HollowShape; this.k_S = {
            LocationOffset: this.V_S(t.Center),
            HalfExtent: this.V_S(t.Size)
        });
        this.k_S
    }
    V_S(t)
    {
        return Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t.Z ?? 0)
    }
}
exports.PathDrivenPlaceExploreInteractSource = PathDrivenPlaceExploreInteractSource;
//# sourceMappingURL=PathDrivenPlaceExploreInteractSource.js.map
