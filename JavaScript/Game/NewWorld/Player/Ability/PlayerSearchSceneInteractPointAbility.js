"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerSearchSceneInteractPointAbility = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
LevelEntityAbilityBase_1 = require("../../../LevelEntityAbility/LevelEntityAbilityBase");
SceneInteractPointManager_1 = require("../../../LevelGamePlay/SceneInteract/SceneInteractPointManager");
SceneInteractSearchStrategyRegistry_1 = require("../../../LevelGamePlay/SceneInteract/SearchStrategy/SceneInteractSearchStrategyRegistry");
ModelManager_1 = require("../../../Manager/ModelManager");
class PlayerSearchSceneInteractPointAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.FWy = void 0;
        this.nlt = 0;
        this.NWy = void 0;
        this.feS = void 0;
        this.Kxr = Vector_1.Vector.Create();
        this.LYe = Vector_1.Vector.Create();
        this.CeS = Vector_1.Vector.Create();
        this.Azy = new Map;
        this.Uzy = void 0;
        this.xzy = t => this.Uzy?.IsInteractingPoint(t) ?? !1;
        this.Bzy = {
            CameraLocation: this.Kxr,
            CameraForward: this.LYe,
            CurrentRoleLocation: this.CeS,
            CurrentRoleEntityHandle: void 0,
            IsInteractingPoint: this.xzy
        }
    }
    ShouldActivate(t)
    {
        return 0 < SceneInteractPointManager_1.SceneInteractPointManager.PointSize
    }
    ShouldDeactivate(t)
    {
        return 0 === SceneInteractPointManager_1.SceneInteractPointManager.PointSize
    }
    OnActivated(t)
    {
        t.GetComponent(113)?.SetBestInteractPoint(void 0)
    }
    OnTick(t, e)
    {
        var i = t.GetComponent(113);
        this.HWy() ? i?.SetBestInteractPoint(this.jWy(t)) : i?.SetBestInteractPoint(void 0)
    }
    OnDeactivated(t)
    {
        t.GetComponent(113)?.SetBestInteractPoint(void 0);
        this.$Wy();
        this.Azy.clear()
    }
    jWy(i)
    {
        var r = this.NWy;
        a = ModelManager_1.ModelManager.CameraModel?.MainModel.CurrentCameraActor;
        if (r?.Owner && a?.IsValid() && this.FWy)
        {
            this.Kxr.FromUeVector(a.D_K2_GetActorLocation());
            this.LYe.FromUeVector(a.GetActorForwardVector());
            this.CeS.DeepCopy(r.ActorLocationProxy);
            this.Uzy = i.GetComponent(113);
            this.kzy();
            this.Bzy.CurrentRoleEntityHandle = this.feS;
            let t = void 0;
            e = Number.NEGATIVE_INFINITY;
            for (var [n, s] of this.Azy) 0 === s.length || (n = SceneInteractSearchStrategyRegistry_1.SceneInteractSearchStrategyRegistry.GetStrategyByType(n)).Priority < e || (s = n.SelectBest(s; this.Bzy)) && n.Priority > e && (e = n.Priority; t = s);
            return t
        }
    }
    kzy()
    {
        for (const t of this.Azy.values()) t.length = 0;
        for (const i of SceneInteractPointManager_1.SceneInteractPointManager.GetSources())
            for (const r of i.GetInteractPoints())
            {
                var e = r.GetPointStrategyType();
                if (void 0 !== e)
                {
                    let t = this.Azy.get(e);
                    t || (t = []; this.Azy.set(e, t)), t.push(r)
                }
            }
    }
    HWy()
    {
        var t;
        e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        i = e?.Entity;
        return e && i ? this.nlt === i.Id ? void 0 !== this.NWy && void 0 !== this.FWy : (t = i.GetComponent(3))?.Owner && t.Actor.CapsuleComponent ? (this.NWy = t; this.FWy = t.Actor.CapsuleComponent; this.feS = e; this.nlt = i.Id, !0) : (this.$Wy(), !1) : (this.$Wy(), !1)
    }
    $Wy()
    {
        this.nlt = 0;
        this.NWy = void 0;
        this.FWy = void 0;
        this.feS = void 0;
        this.Uzy = void 0
    }
}
exports.PlayerSearchSceneInteractPointAbility = PlayerSearchSceneInteractPointAbility;
//# sourceMappingURL=PlayerSearchSceneInteractPointAbility.js.map
