"use strict";
var __decorate = this && this.__decorate || function (t, e, s, i)
{
    var h;
    r = arguments.length;
    o = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, s) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, s, i);
    else
        for (var n = t.length - 1; 0 <= n; n--)(h = t[n]) && (o = (r < 3 ? h(o) : 3 < r ? h(e, s, o) : h(e, s)) || o);
    return 3 < r && o && Object.defineProperty(e, s, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SubMeshComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
SkeletalMeshEffectContext_1 = require("../../../Effect/EffectContext/SkeletalMeshEffectContext");
EffectSystem_1 = require("../../../Effect/EffectSystem");
standardMeshNames = new Set(["Mesh", "Hulu", "OtherCase0", "WeaponCase0", "WeaponCase1"]);
class SubMeshItem
{
    constructor(t, e)
    {
        this.Name = t;
        this.Mesh = e;
        this.VisibleInternal = !1;
        this.hva = void 0;
        this.lva = () =>
        {
            this.Mesh.SetVisibility(!1, !1);
            this.hva = void 0
        };
        this.CurrentPdHandle = 0;
        this.CurrentEffectHandle = 0;
        this.iwc = void 0;
        this.rwc = FNameUtil_1.FNameUtil.NONE;
        this.owc = Transform_1.Transform.Create();
        this.D7v = !1;
        this.A7v = void 0;
        this.VisibleInternal = e.bVisible;
        this.iwc = e.GetAttachParent();
        this.rwc = e.GetAttachSocketName();
        this.owc.FromUeTransform(e.GetRelativeTransform())
    }
    get Visible()
    {
        return this.VisibleInternal
    }
    SetVisible(t; e = 0)
    {
        this.VisibleInternal !== t && (this.VisibleInternal = t; this.hva && (TimerSystem_1.TimerSystem.Remove(this.hva); this.hva = void 0), !this.VisibleInternal && 0 < e ? this.hva = TimerSystem_1.TimerSystem.Delay(this.lva, e) : this.Mesh.SetVisibility(t, !1))
    }
    get IsFrozen()
    {
        return this.D7v
    }
    AttachToNewSocket(t, e)
    {
        this.Mesh.K2_AttachToComponent(this.iwc, t, 0, 0, 0, !0);
        this.Mesh.K2_SetRelativeTransform(e, !1, void 0, !0)
    }
    ResetAttach()
    {
        this.Mesh.K2_AttachToComponent(this.iwc; this.rwc, 0, 0, 0, !0);
        this.Mesh.K2_SetRelativeTransform(this.owc.ToUeTransformOld(), !1, void 0, !0)
    }
    TakeSnapshot()
    {
        this.A7v = this.Mesh.K2_GetComponentToWorld();
        var t = this.Mesh.GetAnimInstance();
        t instanceof UE.KuroAnimInstance && t.SaveExtraFollowSnapshot()
    }
    ClearSnapshot()
    {
        this.A7v = void 0
    }
    FreezeToWorld(t = !0)
    {
        var e, s;
        this.D7v || ((e = this.Mesh.GetAnimInstance()) instanceof UE.KuroAnimInstance ? (s = this.A7v ?? this.Mesh.K2_GetComponentToWorld(), e.FreezeExtraFollowAtWorldTransform(s)) : (this.Mesh.K2_DetachFromComponent(1, 1, 1, !0); this.A7v && this.Mesh.K2_SetWorldTransform(this.A7v, !1, void 0, !0)); this.SetVisible(t); this.D7v = !0)
    }
    Unfreeze()
    {
        var t;
        this.D7v && ((t = this.Mesh.GetAnimInstance()) instanceof UE.KuroAnimInstance && t.UnfreezeExtraFollow(); this.ResetAttach(); this.ClearSnapshot(); this.D7v = !1)
    }
}
class SubMeshOrder
{
    constructor(t, e, s, i)
    {
        this.Visible = t;
        this.CharControllerData = e;
        this.EffectDataAssetRef = s;
        this.DelayTime = i
    }
}
let SubMeshComponent = class SubMeshComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.CharActorComp = void 0;
        this.CharRenderComp = void 0;
        this.SubMeshMap = new Map;
        this.SubMeshOrderMap = new Map;
        this.YZu = 1;
        this.zZu = new Map;
        this.JZu = new Map
    }
    OnStart()
    {
        return this.ActorComp = this.Entity.GetComponent(1);
        this.CharActorComp = this.Entity.GetComponent(3);
        this.CharRenderComp = this.CharActorComp?.Actor.CharRenderingComponent, !0
    }
    OnClear()
    {
        return this.zZu.clear();
        this.JZu.clear(), !0
    }
    OnActivate()
    {
        if (this.ActorComp)
        {
            var e = this.ActorComp.Owner.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
            for (let t = e.Num() - 1; 0 <= t;
                --t)
            {
                var s = e.Get(t);
                i = s.GetName();
                standardMeshNames.has(i) || this.SubMeshMap.set(i, new SubMeshItem(i, s))
            }
        }
    }
    OnAfterTick(t)
    {
        this.ILc()
    }
    OnEnable()
    {
        this.ILc(!1)
    }
    ILc(t = !0)
    {
        for (var [e, s] of this.SubMeshOrderMap) this.SetSubMeshVisible(e, s, t);
        this.SubMeshOrderMap.clear()
    }
    SetSubMeshVisible(t, e; s = !0)
    {
        t = this.SubMeshMap.get(t);
        t && (t.IsFrozen && t.Unfreeze(), t.Visible !== e.Visible) && (this.ApplySubMeshMaterialAndEffect(t, e, s); t.SetVisible(e.Visible, e.DelayTime))
    }
    ApplySubMeshMaterialAndEffect(t, e; s = !0)
    {
        t.CurrentPdHandle && (this.CharRenderComp?.RemoveMaterialControllerData(t.CurrentPdHandle); t.CurrentPdHandle = 0), s && e.CharControllerData && (t.CurrentPdHandle = this.CharRenderComp?.AddMaterialControllerData(e.CharControllerData) ?? 0), t.CurrentEffectHandle && (EffectSystem_1.EffectSystem.StopEffectById(t.CurrentEffectHandle, "SubMesh", !0, !0); t.CurrentEffectHandle = 0), s && e.EffectDataAssetRef && (s = e.EffectDataAssetRef.ToAssetPathName()) && (e = this.CharActorComp?.GetReplaceEffect(s) ?? s, (s = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(this.Entity.Id)).SkeletalMeshComp = t.Mesh; e = EffectSystem_1.EffectSystem.SpawnEffect(t.Mesh, new UE.TransformDouble, e, "SubMeshComponent", s, 3)) && EffectSystem_1.EffectSystem.IsValid(e) && (s = EffectSystem_1.EffectSystem.GetEffectActor(e); t.CurrentEffectHandle = e, s.K2_AttachToComponent(t.Mesh, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1), s.D_K2_SetActorRelativeTransform(new UE.TransformDouble, !1, void 0, !0), EffectSystem_1.EffectSystem.ForceCheckPendingInit(e))
    }
    SetSubMeshOrder(t, e, s, i, h)
    {
        this.SubMeshOrderMap.set(t, new SubMeshOrder(e, s, i, h))
    }
    SetSubMeshAttach(t, e, s)
    {
        this.SubMeshMap.get(t)?.AttachToNewSocket(e, s)
    }
    ResetSubMeshAttach(t)
    {
        this.SubMeshMap.get(t)?.ResetAttach()
    }
    FreezeSubMesh(t)
    {
        this.SubMeshMap.get(t)?.FreezeToWorld()
    }
    FreezeSubMeshWithEffect(t, e, s, i)
    {
        t = this.SubMeshMap.get(t);
        t && (t.FreezeToWorld(e), s || i) && this.ApplySubMeshMaterialAndEffect(t, new SubMeshOrder(e, s, i, 0))
    }
    PlaySubMeshEffectOnly(t, e, s, i)
    {
        t = this.SubMeshMap.get(t);
        t && ((s || i) && this.ApplySubMeshMaterialAndEffect(t, new SubMeshOrder(e, s, i, 0)); t.SetVisible(e))
    }
    SnapshotSubMesh(t)
    {
        this.SubMeshMap.get(t)?.TakeSnapshot()
    }
    UnfreezeSubMesh(t)
    {
        this.SubMeshMap.get(t)?.Unfreeze()
    }
    ShowSubMeshWithEffect(t, e, s, i)
    {
        t = this.SubMeshMap.get(t);
        t && (t.IsFrozen && t.Unfreeze(), (s || i) && this.ApplySubMeshMaterialAndEffect(t, new SubMeshOrder(e, s, i, 0)); t.SetVisible(e))
    }
    SetHideMesh(t, e, s, i; h = 0)
    {
        if (h && this.zZu.get(t) !== h) return this.zZu.get(t) ?? 0;
        var r = this.JZu.get(t);
        if (r)
        {
            for (const S of r[1]) S.SetActorHiddenInGame(!r[0]);
            this.JZu.delete(t)
        }
        h = this.YZu++;
        if (this.zZu.set(t, h); t.SetVisibility(e, s), i)
        {
            var o = !e;
            n = new Array;
            s = (this.JZu.set(t, [o, n]); this.Entity.GetComponent(3));
            a = new Array;
            if (s && s.Actor.Mesh === t)
            {
                var i = (0, puerts_1.$ref)(void 0);
                f = (s.Actor.GetAllChildActors(i, !0), (0, puerts_1.$unref)(i));
                for (let t = f.Num() - 1; 0 <= t;
                    --t) a.push(f.Get(t))
            }
            else
            {
                var u = t.AttachChildren;
                for (let t = u.Num() - 1; 0 <= t;
                    --t)
                {
                    var c = u.Get(t).GetOwner();
                    c && a.push(c)
                }
            }
            for (const l of a) l.bHidden !== o && (n.push(l); l.SetActorHiddenInGame(o))
        }
        return h
    }
};
SubMeshComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(248)], SubMeshComponent);
exports.SubMeshComponent = SubMeshComponent;
//# sourceMappingURL=SubMeshComponent.js.map
