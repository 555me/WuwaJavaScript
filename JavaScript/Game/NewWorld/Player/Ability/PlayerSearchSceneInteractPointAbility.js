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
        this.csS = void 0;
        this.nlt = 0;
        this.dsS = void 0;
        this.udS = void 0;
        this.Kxr = Vector_1.Vector.Create();
        this.LYe = Vector_1.Vector.Create();
        this.cdS = Vector_1.Vector.Create();
        this.ucS = new Map;
        this.ccS = void 0;
        this.dcS = t => this.ccS?.IsInteractingPoint(t) ?? !1;
        this.mcS = {
            CameraLocation: this.Kxr,
            CameraForward: this.LYe,
            CurrentRoleLocation: this.cdS,
            CurrentRoleEntityHandle: void 0,
            IsInteractingPoint: this.dcS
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
        this.gsS() ? i?.SetBestInteractPoint(this.fsS(t)) : i?.SetBestInteractPoint(void 0)
    }
    OnDeactivated(t)
    {
        t.GetComponent(114)?.SetBestInteractPoint(void 0);
        this.CsS();
        this.ucS.clear()
    }
    fsS(i)
    {
        var r = this.dsS;
        a = ModelManager_1.ModelManager.CameraModel?.MainModel.CurrentCameraActor;
        if (r?.Owner && a?.IsValid() && this.csS)
        {
            this.Kxr.FromUeVector(a.D_K2_GetActorLocation());
            this.LYe.FromUeVector(a.GetActorForwardVector());
            this.cdS.DeepCopy(r.ActorLocationProxy);
            this.ccS = i.GetComponent(114);
            this.gcS();
            this.mcS.CurrentRoleEntityHandle = this.udS;
            let t = void 0;
            e = Number.NEGATIVE_INFINITY;
            for (var [n, s] of this.ucS) 0 === s.length || (n = SceneInteractSearchStrategyRegistry_1.SceneInteractSearchStrategyRegistry.GetStrategyByType(n)).Priority < e || (s = n.SelectBest(s; this.mcS)) && n.Priority > e && (e = n.Priority; t = s);
            return t
        }
    }
    gcS()
    {
        for (const t of this.ucS.values()) t.length = 0;
        for (const i of SceneInteractPointManager_1.SceneInteractPointManager.GetSources())
            for (const r of i.GetInteractPoints())
            {
                var e = r.GetPointStrategyType();
                if (void 0 !== e)
                {
                    let t = this.ucS.get(e);
                    t || (t = []; this.ucS.set(e, t)), t.push(r)
                }
            }
    }
    gsS()
    {
        var t;
        e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        i = e?.Entity;
        return e && i ? this.nlt === i.Id ? void 0 !== this.dsS && void 0 !== this.csS : (t = i.GetComponent(3))?.Owner && t.Actor.CapsuleComponent ? (this.dsS = t; this.csS = t.Actor.CapsuleComponent; this.udS = e; this.nlt = i.Id, !0) : (this.CsS(), !1) : (this.CsS(), !1)
    }
    CsS()
    {
        this.nlt = 0;
        this.dsS = void 0;
        this.csS = void 0;
        this.udS = void 0;
        this.ccS = void 0
    }
}
exports.PlayerSearchSceneInteractPointAbility = PlayerSearchSceneInteractPointAbility;
//# sourceMappingURL=PlayerSearchSceneInteractPointAbility.js.map
