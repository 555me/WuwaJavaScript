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
        this.gmS = i;
        this.MsS = [];
        this.HcS = [];
        this.fmS = void 0;
        this.CmS = void 0;
        this.QwS = void 0;
        this.jcS = !1;
        this.pmS = () =>
        {
            this.vmS()
        }
    }
    GetInteractPoints()
    {
        return this.MsS
    }
    Activate()
    {
        this.k_();
        this.vmS()
    }
    Dispose()
    {
        this.IQn();
        this.mYi()
    }
    k_()
    {
        var t = this.sDe.Entity;
        t && (EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnPathDrivenActorBatchSpawnedChanged; this.pmS), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnPathDrivenActorRunStateChanged; this.pmS))
    }
    IQn()
    {
        var t = this.sDe.Entity;
        t && (EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnPathDrivenActorBatchSpawnedChanged; this.pmS), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnPathDrivenActorRunStateChanged; this.pmS))
    }
    vmS()
    {
        var t = this.sDe.Entity?.GetComponent(383);
        t?.IsBatchSpawned() && !t.IsRunning() ? this.yut() : this.mYi()
    }
    yut()
    {
        this.jcS || (this.$cS(), SceneInteractPointManager_1.SceneInteractPointManager.Register(this); this.jcS = !0)
    }
    mYi()
    {
        this.jcS && (SceneInteractPointManager_1.SceneInteractPointManager.Unregister(this); this.MsS.length = 0; this.WcS(); this.jcS = !1)
    }
    $cS()
    {
        this.MsS.length = 0;
        this.WcS();
        var t = this.sDe.Entity?.GetComponent(383);
        if (t)
            for (const e of t.GetDetectableActors()) e?.IsValid() && this.KcS(e)
    }
    KcS(i)
    {
        var r = Vector_1.Vector.Create(i.D_K2_GetActorLocation());
        s = Rotator_1.Rotator.Create(i.K2_GetActorRotation()).Quaternion();
        n = InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.RegisterSnapshot(r, s, [this.ymS()])[0];
        e = (this.HcS.push(n); this.SmS());
        a = InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.RegisterSnapshot(r, s, e);
        o = Vector_1.Vector.Create();
        h = this.XwS();
        for (let t = 0; t < e.length; t++)
        {
            var c = e[t];
            _ = a[t];
            v = (this.HcS.push(_), c.PointLocationOffsets);
            l = Math.max(v.length, 1);
            for (let e = 0; e < l; e++)
            {
                var u = e < v.length ? v[e] : void 0;
                f = Vector_1.Vector.Create();
                u ? (s.RotateVector(u, o), r.Addition(o, f)) : f.DeepCopy(r);
                let t = void 0;
                h && (t = Vector_1.Vector.Create(), s.RotateVector(h, o), f.Addition(o, t));
                u = SceneInteractPointFactoryRegistry_1.SceneInteractPointFactoryRegistry.Create(new PlacedExploreInteractSkillPointContext_1.PlacedExploreInteractSkillPointContext(this.Lo; this.sDe, i, f, _, n, t, c.LandingSplineEntityId));
                u && this.MsS.push(u)
            }
        }
    }
    XwS()
    {
        var t = this.gmS.RaycastDestOffset;
        if (t) return this.QwS || (this.QwS = this.EmS(t));
        this.QwS
    }
    WcS()
    {
        for (const t of this.HcS) InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.Release(t);
        this.HcS.length = 0
    }
    SmS()
    {
        return this.fmS || (this.fmS = [this.MmS(this.gmS.TopParams, void 0);
this.MmS(this.gmS.BottomParams; this.gmS.BottomRangeSplineEntityId)]);
        this.fmS
    }
    MmS(t, e)
    {
        return {
            LocationOffset: this.EmS(t.BoxShape.Center),
            HalfExtent: this.EmS(t.BoxShape.Size),
            PointLocationOffsets: t.PointOffsets.map(t => this.EmS(t)),
            LandingSplineEntityId: e
        }
    }
    ymS()
    {
        var t;
        return this.CmS || (t = this.gmS.HollowShape; this.CmS = {
            LocationOffset: this.EmS(t.Center),
            HalfExtent: this.EmS(t.Size)
        });
        this.CmS
    }
    EmS(t)
    {
        return Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t.Z ?? 0)
    }
}
exports.PathDrivenPlaceExploreInteractSource = PathDrivenPlaceExploreInteractSource;
//# sourceMappingURL=PathDrivenPlaceExploreInteractSource.js.map
