"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var o;
    n = arguments.length;
    r = n < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(o = t[a]) && (r = (n < 3 ? o(r) : 3 < n ? o(e, i, r) : o(e, i)) || r);
    return 3 < n && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiRoleOrnamentComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
SkeletalObserverManager_1 = require("../../../SkeletalObserver/SkeletalObserverManager");
UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelUtil_1 = require("../../UiModelUtil");
UiModelEffectComponent_1 = require("../Common/UiModelEffectComponent");
UiModelComponentBase_1 = require("../UiModelComponentBase");
UiModelComponentInterface_1 = require("../UiModelComponentInterface");
let UiRoleOrnamentComponent = class UiRoleOrnamentComponent extends UiModelComponentBase_1.UiModelComponentBase
{
    constructor()
    {
        super(...arguments);
        this.FollowRoleVisibility = !1;
        this.mBr = void 0;
        this.ywr = void 0;
        this.n$t = void 0;
        this.m1t = void 0;
        this.Xte = void 0;
        this.Yfp = new Map;
        this.f4C = new Map;
        this.C4C = new Map;
        this.Icp = new Map;
        this.zfp = new Map;
        this.P4p = new Map;
        this.U4p = new Map;
        this.OXp = new Map;
        this.FXp = new Map;
        this.NXp = new Map;
        this.P0S = new Map;
        this.y9p = !1;
        this.z$p = void 0;
        this.VXp = (t, e) =>
        {
            for (const i of this.OXp.values()) i.has(t) && i.set(t, e);
            for (const s of this.FXp.values()) s.has(t) && s.set(t, e);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp Tag变化", ["tagId", t], ["tagExist", e]);
            this.bcp()
        };
        this.Tcp = () =>
        {
            this.y9p = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 角色模型开始加载", ["handles", [...this.C4C.keys()]]);
            this.Rcp(!1);
            this.Jfp();
            this.Zfp();
            var t = this.z$p;
            this.z$p = void 0;
            this.RefreshModels(t)
        };
        this.Lcp = () =>
        {
            this.y9p = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 角色模型加载完成", ["handles", [...this.C4C.keys()]]);
            this.p4C();
            this.bcp();
            for (var [t, e] of this.Yfp) e.HideInUi ? this.eCp(t, e.OrnamentUiBuff) : this.C4C.has(t) && (this.Dcp(t); this.eCp(t, e.OrnamentUiBuff))
        }
    }
    OnInit()
    {
        this.mBr = this.Owner.CheckGetComponent(13);
        this.ywr = this.Owner.CheckGetComponent(0);
        this.n$t = this.Owner.CheckGetComponent(1);
        this.m1t = this.Owner.CheckGetComponent(23);
        this.Xte = this.Owner.GetComponent(7)
    }
    OnStart()
    {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart; this.Tcp), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete; this.Lcp), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelSetMorphTypeComplete; this.Lcp)
    }
    OnEnd()
    {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart; this.Tcp), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete; this.Lcp), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelSetMorphTypeComplete; this.Lcp);
        this.Pcp()
    }
    SetPendingContexts(t)
    {
        this.z$p = t
    }
    ConsumePendingContexts()
    {
        var t = this.z$p;
        return this.z$p = void 0, t
    }
    HasPendingContexts()
    {
        return void 0 !== this.z$p
    }
    RefreshModels(t; e = !1)
    {
        t = t?.length ? t : UiModelUtil_1.UiModelUtil.GetSkinWearingOrnamentContexts(this.mBr.RoleDataId; this.mBr.RoleSkinId);
        if (t?.length)
        {
            if (e || !this.tCp(t))
            {
                var i = t.map(t => t.ModelId);
                s = [...this.C4C.keys()];
                o = this.Ucp();
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 更新饰品", ["oldHandles", s], ["newList", i], ["roleModelLoaded", o], ["forceRefresh", e], ["ownerMeshName";
this.n$t?.MainMeshComponent?.SkeletalMesh?.GetName()]);
                this.Yfp.clear();
                for (const a of t) this.Yfp.set(a.ModelId, a);
                this.A0S(t);
                var n;
                r = new Set;
                for (const h of [...this.C4C.keys()]) this.Yfp.has(h) ? r.add(h) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 销毁饰品", ["modelId", h]); this.Acp(h));
                for (const [l, _] of this.Yfp) _.HideInUi ? o && this.eCp(l, _.OrnamentUiBuff) : (this.f4C.set(l, 1), r.has(l) || (this.C4C.get(l) ? o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 复用已有Handle", ["modelId", l]); this.v4C(l); this.y4C(l); this.Dcp(l); this.eCp(l, _.OrnamentUiBuff)) : (n = SkeletalObserverManager_1.SkeletalObserverManager.NewSkeletalObserver(24); this.C4C.set(l, n); this.HXp(l), (n = n.Model.CheckGetComponent(42)).SetAttachActorComponent(this.n$t); n.SetAttachSkinId(this.mBr.RoleSkinId), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 开始加载饰品", ["modelId", l]), n.LoadModelByModelId(l, 0, !1, () =>
                {
                    var t;
                    this.C4C.has(l) ? (this.oVy(l); t = this.Ucp(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 饰品加载回调", ["modelId", l], ["roleModelLoaded", t], ["ownerMeshName";
this.n$t?.MainMeshComponent?.SkeletalMesh?.GetName()]), t && (this.v4C(l); this.y4C(l); this.Dcp(l); this.eCp(l, _.OrnamentUiBuff))) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 饰品加载回调-Handle已销毁", ["modelId", l])
                }, void 0, !0))))
            }
        }
        else this.Pcp()
    }
    GetActorByModelId(t)
    {
        return this.C4C.get(t)?.Model?.CheckGetComponent(1)?.Actor
    }
    OnModelPlanarReflectionRenderOffsetChange(t, e)
    {
        for (const i of this.C4C.keys())(this.C4C.get(i)?.Model?.CheckGetComponent(0))?.SetPlanarReflectionRenderOffset(t, e)
    }
    oVy(t)
    {
        var e = this.ywr?.GetPlanarReflectionRenderOffsetEnabled();
        void 0 !== e && (this.C4C.get(t)?.Model?.CheckGetComponent(0))?.SetPlanarReflectionRenderOffset(e; this.ywr?.GetPlanarReflectionRenderOffset())
    }
    OnModelDitherEffectChange(t)
    {
        for (const e of this.C4C.values())(e.Model?.CheckGetComponent(0))?.SetDitherEffect(t)
    }
    OnRenderingMaterialAdd(t, e, i, s)
    {
        this.P4p.set(t,
        {
            Data: e,
            IsGroup: i,
            WithAnimObject: s
        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 角色材质控制器添加", ["materialId", t], ["handles", [...this.C4C.keys()]]);
        for (var [o, n] of this.C4C) this.A4p(o, n, t, e, i, s)
    }
    OnRenderingMaterialRemove(t, e, i)
    {
        this.P4p.delete(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 角色材质控制器移除", ["materialId", t], ["handles", [...this.C4C.keys()]]);
        for (var [s, o] of this.C4C) this.D4p(s, o, t, e, i)
    }
    OnModelVisibleChange(t)
    {
        t ? this.bcp() : this.Rcp(!1)
    }
    y4C(t)
    {
        var e = !this.FollowRoleVisibility || (this.ywr?.GetVisible() ?? !1);
        i = 1 === this.f4C.get(t);
        this.xcp(t, e && i && this.jXp(t))
    }
    bcp()
    {
        for (const t of this.C4C.keys()) this.y4C(t)
    }
    Rcp(t)
    {
        for (const e of this.C4C.keys()) this.xcp(e, t), t && this.v4C(e)
    }
    xcp(t, e)
    {
        var t = this.C4C.get(t);
        t && e !== (t = t.Model.CheckGetComponent(0))?.GetVisible() && t?.SetVisible(e)
    }
    tCp(t)
    {
        if (t.length !== this.Yfp.size) return !1;
        for (const e of t)
            if (!this.Yfp.has(e.ModelId)) return !1;
        return !0
    }
    Ucp()
    {
        return 2 === this.ywr.GetModelLoadState()
    }
    v4C(t)
    {
        var e, i;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 饰品AttachToRole", ["modelId", t], ["defer";
this.y9p], ["roleModelLoaded";
this.Ucp()], ["ownerMeshName";
this.n$t?.MainMeshComponent?.SkeletalMesh?.GetName()]), !this.y9p && this.Ucp() && (e = this.C4C.get(t)) && ((i = e.Model?.CheckGetComponent(42))?.SetAttachSkinId(this.mBr.RoleSkinId), i?.AttachToTarget(); this.x4p(t, e))
    }
    p4C()
    {
        for (const t of this.C4C.keys()) this.v4C(t)
    }
    M4C(t)
    {
        return DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(29, t.toString())
    }
    Acp(t)
    {
        this.U4p.delete(t);
        this.$Xp(t);
        this.iCp(t);
        this.kcp(t);
        var e = this.C4C.get(t);
        e && SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(e);
        this.C4C.delete(t);
        this.f4C.delete(t);
        this.Yfp.delete(t)
    }
    Pcp()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 销毁所有饰品", ["handles", [...this.C4C.keys()]]);
        this.U4p.clear();
        this.WXp();
        this.D0S();
        this.Zfp();
        this.Jfp();
        for (const t of this.C4C.values()) SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(t);
        this.C4C.clear();
        this.f4C.clear();
        this.Yfp.clear()
    }
    eCp(t, e)
    {
        if (this.m1t && 0 !== e.length)
        {
            for (const i of e) this.m1t.AddBuffByBuffId(i);
            this.zfp.set(t, e)
        }
    }
    iCp(t)
    {
        var e = this.zfp.get(t);
        if (e && this.m1t)
        {
            for (const i of e) this.m1t.RemoveBuffByBuffId(i);
            this.zfp.delete(t)
        }
    }
    Zfp()
    {
        if (this.m1t)
            for (const t of this.zfp.values())
                for (const e of t) this.m1t.RemoveBuffByBuffId(e);
        this.zfp.clear()
    }
    A0S(t)
    {
        if (this.Xte)
        {
            var e = new Set(t.map(t => t.ModelId));
            for (const i of [...this.P0S.keys()]) e.has(i) || this.U0S(i);
            for (const s of t) this.x0S(s.ModelId, s.EquipTags)
        }
    }
    x0S(t, e)
    {
        if (this.Xte && !this.P0S.has(t))
        {
            var i = [];
            for (const o of e)
            {
                var s = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(o);
                GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(s) ? (this.Xte.AddTagById(s), i.push(s)) : Log_1.Log.CheckError() && Log_1.Log.Error("UiModel", 99, "OrnamentComp EquipTag不存在", ["tagName", o])
            }
            0 < i.length && (this.P0S.set(t, i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 添加装配Tag", ["modelId", t], ["tagNames", i.map(t => GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t))])
        }
    }
    U0S(t)
    {
        var e = this.P0S.get(t);
        if (e && this.Xte)
        {
            for (const i of e) this.Xte.ReduceTagById(i);
            this.P0S.delete(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 移除装配Tag", ["modelId", t], ["tagNames", e.map(t => GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t))])
        }
        else this.P0S.delete(t)
    }
    D0S()
    {
        if (this.Xte)
            for (var [t, e] of this.P0S)
            {
                for (const i of e) this.Xte.ReduceTagById(i);
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 移除装配Tag", ["modelId", t], ["tagNames", e.map(t => GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t))])
            }
        this.P0S.clear()
    }
    HXp(t)
    {
        var e, i, s;
        this.Xte && (e = this.M4C(t); i = new Map; s = new Map; this.KXp(i, e.UIDisplayTags.GameplayTags); this.KXp(s, e.UIHideTags.GameplayTags); this.OXp.set(t, i); this.FXp.set(t, s))
    }
    KXp(e, i)
    {
        if (this.Xte)
            for (let t = 0; t < i.Num(); t++)
            {
                var s;
                o = i.Get(t);
                o.TagId && !e.has(o.TagId) && (e.set(o.TagId; this.Xte.ContainsTagById(o.TagId)); 0 === (s = this.NXp.get(o.TagId) ?? 0) && this.Xte.AddTagListener(o.TagId; this.VXp); this.NXp.set(o.TagId, s + 1))
            }
    }
    $Xp(t)
    {
        var e = this.OXp.get(t);
        e = (e && (this.QXp(e); this.OXp.delete(t)); this.FXp.get(t));
        e && (this.QXp(e); this.FXp.delete(t))
    }
    QXp(t)
    {
        if (this.Xte)
        {
            for (const i of t.keys())
            {
                var e = this.NXp.get(i) ?? 0;
                e <= 1 ? (this.Xte.RemoveTagListener(i; this.VXp); this.NXp.delete(i)) : this.NXp.set(i, e - 1)
            }
            t.clear()
        }
    }
    WXp()
    {
        if (this.Xte)
            for (const t of this.NXp.keys()) this.Xte.RemoveTagListener(t; this.VXp);
        this.NXp.clear();
        this.OXp.clear();
        this.FXp.clear()
    }
    jXp(t)
    {
        return this.Mlp(this.OXp.get(t), !0) && !this.Mlp(this.FXp.get(t), !1)
    }
    Mlp(t, e)
    {
        if (!t || 0 === t.size) return e;
        for (const i of t.values())
            if (i) return !0;
        return !1
    }
    Dcp(t)
    {
        let e = this.Icp.get(t);
        var i, s, o, n;
        e && 0 < e.size || (i = this.M4C(t)).Effects.Num() <= 0 && i.UIEffects.Num() <= 0 || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 饰品有配置常驻特效", ["Id", t]), (s = this.C4C.get(t)) && (o = s.Model?.CheckGetComponent(1)?.MainMeshComponent) && (n = s.Model?.CheckGetComponent(4)) && (e || (e = new Set; this.Icp.set(t, e)); this.j1M(t, i.Effects, o, n, e, "Effects"); this.j1M(t, i.UIEffects, o, n, e, "UIEffects"), s.Model?.CheckGetComponent(0)?.GetVisible() || n.OnModelVisibleChange(!1)))
    }
    j1M(e, i, s, o, n, r)
    {
        for (let t = 0; t < i.Num(); t++)
        {
            var a = i.Get(t);
            h = new UiModelEffectComponent_1.UiModelEffectPlayContext;
            a = (h.EffectPath = a.EffectData.ToAssetPathName(); h.AttachTargetComponent = s; h.Transform = MathUtils_1.MathUtils.DefaultTransformDouble; h.SocketName = FNameUtil_1.FNameUtil.GetDynamicFName(a.EffectSocketName) ?? FNameUtil_1.FNameUtil.EMPTY; h.IsForceShow = !1, o.PlayEffectByContext(h));
            n.add(a), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 加载饰品常驻特效", ["Id", e], ["EffectSource", r], ["EffectHandle", a], ["EffectPath", h.EffectPath])
        }
    }
    kcp(t)
    {
        var e = this.Icp.get(t);
        if (e)
        {
            var i = this.C4C.get(t);
            if (i)
            {
                var s = i.Model?.CheckGetComponent(4);
                if (s)
                {
                    for (const o of e) s.StopEffect(o, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 移除饰品常驻特效", ["Id", t], ["EffectHandle", o]);
                    e.clear()
                }
            }
        }
    }
    Jfp()
    {
        for (const t of this.Icp.keys()) this.kcp(t);
        this.Icp.clear()
    }
    x4p(t, e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 同步材质到饰品", ["modelId", t], ["activeMaterialCount";
this.P4p.size], ["materialIds", [...this.P4p.keys()]]);
        for (var [i, s] of this.P4p) this.A4p(t, e, i, s.Data, s.IsGroup, s.WithAnimObject)
    }
    A4p(e, i, s, o, n, r)
    {
        var i = i.Model?.CheckGetComponent(1);
        a = i?.CharRenderingComponent;
        if (a)
        {
            r = r ? a.AddMaterialControllerDataWithAnimObject(o, i.MainMeshComponent, void 0) : n ? a.AddMaterialControllerDataGroup(o) : a.AddMaterialControllerData(o);
            let t = this.U4p.get(e);
            t || (t = new Map; this.U4p.set(e, t)), t.set(s, r)
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 99, "OrnamentComp 饰品材质添加失败-CharRendering未就绪", ["modelId", e], ["materialId", s], ["hasActorComp", void 0 !== i])
    }
    D4p(t, e, i, s, o)
    {
        var t = this.U4p.get(t);
        n = t?.get(i);
        void 0 !== n && (t.delete(i); t = (e.Model?.CheckGetComponent(1))?.CharRenderingComponent) && (o ? s ? t.RemoveMaterialControllerDataGroupWithEnding(n) : t.RemoveMaterialControllerDataWithEnding(n) : s ? t.RemoveMaterialControllerDataGroup(n) : t.RemoveMaterialControllerData(n))
    }
};
UiRoleOrnamentComponent = __decorate([(0, UiModelComponentInterface_1.RegisterUiModelComponentImplements)(0, 1, 2, 3), (0, UiModelComponentDefine_1.RegisterUiModelComponent)(24)], UiRoleOrnamentComponent);
exports.UiRoleOrnamentComponent = UiRoleOrnamentComponent;
//# sourceMappingURL=UiRoleOrnamentComponent.js.map
