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
        this.stS = i;
        this.YWy = [];
        this.heS = [];
        this.atS = void 0;
        this.htS = void 0;
        this.lcS = void 0;
        this.leS = !1;
        this.ltS = () =>
        {
            this._tS()
        }
    }
    GetInteractPoints()
    {
        return this.YWy
    }
    Activate()
    {
        this.k_();
        this._tS()
    }
    Dispose()
    {
        this.IQn();
        this.mYi()
    }
    k_()
    {
        var t = this.sDe.Entity;
        t && (EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnPathDrivenActorBatchSpawnedChanged; this.ltS), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnPathDrivenActorRunStateChanged; this.ltS))
    }
    IQn()
    {
        var t = this.sDe.Entity;
        t && (EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnPathDrivenActorBatchSpawnedChanged; this.ltS), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnPathDrivenActorRunStateChanged; this.ltS))
    }
    _tS()
    {
        var t = this.sDe.Entity?.GetComponent(379);
        t?.IsBatchSpawned() && !t.IsRunning() ? this.yut() : this.mYi()
    }
    yut()
    {
        this.leS || (this._eS(), SceneInteractPointManager_1.SceneInteractPointManager.Register(this); this.leS = !0)
    }
    mYi()
    {
        this.leS && (SceneInteractPointManager_1.SceneInteractPointManager.Unregister(this); this.YWy.length = 0; this.ueS(); this.leS = !1)
    }
    _eS()
    {
        this.YWy.length = 0;
        this.ueS();
        var t = this.sDe.Entity?.GetComponent(379);
        if (t)
            for (const e of t.GetDetectableActors()) e?.IsValid() && this.ceS(e)
    }
    ceS(i)
    {
        var r = Vector_1.Vector.Create(i.D_K2_GetActorLocation());
        s = Rotator_1.Rotator.Create(i.K2_GetActorRotation()).Quaternion();
        n = InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.RegisterSnapshot(r, s, [this.utS()])[0];
        e = (this.heS.push(n); this.ctS());
        a = InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.RegisterSnapshot(r, s, e);
        o = Vector_1.Vector.Create();
        h = this._cS();
        for (let t = 0; t < e.length; t++)
        {
            var c = e[t];
            _ = a[t];
            v = (this.heS.push(_), c.PointLocationOffsets);
            l = Math.max(v.length, 1);
            for (let e = 0; e < l; e++)
            {
                var u = e < v.length ? v[e] : void 0;
                f = Vector_1.Vector.Create();
                u ? (s.RotateVector(u, o), r.Addition(o, f)) : f.DeepCopy(r);
                let t = void 0;
                h && (t = Vector_1.Vector.Create(), s.RotateVector(h, o), f.Addition(o, t));
                u = SceneInteractPointFactoryRegistry_1.SceneInteractPointFactoryRegistry.Create(new PlacedExploreInteractSkillPointContext_1.PlacedExploreInteractSkillPointContext(this.Lo; this.sDe, i, f, _, n, t, c.LandingSplineEntityId));
                u && this.YWy.push(u)
            }
        }
    }
    _cS()
    {
        var t = this.stS.RaycastDestOffset;
        if (t) return this.lcS || (this.lcS = this.mtS(t));
        this.lcS
    }
    ueS()
    {
        for (const t of this.heS) InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.Release(t);
        this.heS.length = 0
    }
    ctS()
    {
        return this.atS || (this.atS = [this.dtS(this.stS.TopParams, void 0);
this.dtS(this.stS.BottomParams; this.stS.BottomRangeSplineEntityId)]);
        this.atS
    }
    dtS(t, e)
    {
        return {
            LocationOffset: this.mtS(t.BoxShape.Center),
            HalfExtent: this.mtS(t.BoxShape.Size),
            PointLocationOffsets: t.PointOffsets.map(t => this.mtS(t)),
            LandingSplineEntityId: e
        }
    }
    utS()
    {
        var t;
        return this.htS || (t = this.stS.HollowShape; this.htS = {
            LocationOffset: this.mtS(t.Center),
            HalfExtent: this.mtS(t.Size)
        });
        this.htS
    }
    mtS(t)
    {
        return Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t.Z ?? 0)
    }
}
exports.PathDrivenPlaceExploreInteractSource = PathDrivenPlaceExploreInteractSource;
//# sourceMappingURL=PathDrivenPlaceExploreInteractSource.js.map
