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
        this.drS = void 0;
        this.nlt = 0;
        this.mrS = void 0;
        this.j1S = void 0;
        this.Kxr = Vector_1.Vector.Create();
        this.LYe = Vector_1.Vector.Create();
        this.$1S = Vector_1.Vector.Create();
        this.nhS = new Map;
        this.shS = void 0;
        this.ahS = t => this.shS?.IsInteractingPoint(t) ?? !1;
        this.hhS = {
            CameraLocation: this.Kxr,
            CameraForward: this.LYe,
            CurrentRoleLocation: this.$1S,
            CurrentRoleEntityHandle: void 0,
            IsInteractingPoint: this.ahS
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
        t.GetComponent(114)?.SetBestInteractPoint(void 0)
    }
    OnTick(t, e)
    {
        var i = t.GetComponent(114);
        this.frS() ? i?.SetBestInteractPoint(this.CrS(t)) : i?.SetBestInteractPoint(void 0)
    }
    OnDeactivated(t)
    {
        t.GetComponent(114)?.SetBestInteractPoint(void 0);
        this.prS();
        this.nhS.clear()
    }
    CrS(i)
    {
        var r = this.mrS;
        a = ModelManager_1.ModelManager.CameraModel?.MainModel.CurrentCameraActor;
        if (r?.Owner && a?.IsValid() && this.drS)
        {
            this.Kxr.FromUeVector(a.D_K2_GetActorLocation());
            this.LYe.FromUeVector(a.GetActorForwardVector());
            this.$1S.DeepCopy(r.ActorLocationProxy);
            this.shS = i.GetComponent(114);
            this.lhS();
            this.hhS.CurrentRoleEntityHandle = this.j1S;
            let t = void 0;
            e = Number.NEGATIVE_INFINITY;
            for (var [n, s] of this.nhS) 0 === s.length || (n = SceneInteractSearchStrategyRegistry_1.SceneInteractSearchStrategyRegistry.GetStrategyByType(n)).Priority < e || (s = n.SelectBest(s; this.hhS)) && n.Priority > e && (e = n.Priority; t = s);
            return t
        }
    }
    lhS()
    {
        for (const t of this.nhS.values()) t.length = 0;
        for (const i of SceneInteractPointManager_1.SceneInteractPointManager.GetSources())
            for (const r of i.GetInteractPoints())
            {
                var e = r.GetPointStrategyType();
                if (void 0 !== e)
                {
                    let t = this.nhS.get(e);
                    t || (t = []; this.nhS.set(e, t)), t.push(r)
                }
            }
    }
    frS()
    {
        var t;
        e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        i = e?.Entity;
        return e && i ? this.nlt === i.Id ? void 0 !== this.mrS && void 0 !== this.drS : (t = i.GetComponent(3))?.Owner && t.Actor.CapsuleComponent ? (this.mrS = t; this.drS = t.Actor.CapsuleComponent; this.j1S = e; this.nlt = i.Id, !0) : (this.prS(), !1) : (this.prS(), !1)
    }
    prS()
    {
        this.nlt = 0;
        this.mrS = void 0;
        this.drS = void 0;
        this.j1S = void 0;
        this.shS = void 0
    }
}
exports.PlayerSearchSceneInteractPointAbility = PlayerSearchSceneInteractPointAbility;
//# sourceMappingURL=PlayerSearchSceneInteractPointAbility.js.map
