"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s) {
    var o, n = arguments.length,
        r = n < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(o = t[h]) && (r = (n < 3 ? o(r) : 3 < n ? o(e, i, r) : o(e, i)) ||
            r);
    return 3 < n && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiRoleOrnamentComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    SkeletalObserverManager_1 = require("../../../SkeletalObserver/SkeletalObserverManager"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelUtil_1 = require("../../UiModelUtil"),
    UiModelEffectComponent_1 = require("../Common/UiModelEffectComponent"),
    UiModelComponentBase_1 = require("../UiModelComponentBase"),
    UiModelComponentInterface_1 = require("../UiModelComponentInterface");
let UiRoleOrnamentComponent = class UiRoleOrnamentComponent extends UiModelComponentBase_1.UiModelComponentBase {
    constructor() {
        super(...arguments), this.mBr = void 0, this.ywr = void 0, this.n$t = void 0, this.m1t = void 0, this
            .Xte = void 0, this.Yfp = new Map, this.f4C = new Map, this.C4C = new Map, this.Icp = new Map, this
            .zfp = new Map, this.T4p = new Map, this.R4p = new Map, this.xXp = new Map, this.BXp = new Map, this
            .kXp = new Map, this.f9p = !1, this.K$p = void 0, this.qXp = (t, e) => {
                for (const i of this.xXp.values()) i.has(t) && i.set(t, e);
                for (const s of this.BXp.values()) s.has(t) && s.set(t, e);
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp Tag变化", ["tagId", t], [
                    "tagExist", e
                ]), this.bcp()
            }, this.Tcp = () => {
                this.f9p = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 角色模型开始加载",
                    ["handles", [...this.C4C.keys()]]), this.Rcp(!1), this.Jfp(), this.Zfp();
                var t = this.K$p;
                this.K$p = void 0, this.RefreshModels(t)
            }, this.Lcp = () => {
                this.f9p = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 角色模型加载完成",
                    ["handles", [...this.C4C.keys()]]), this.p4C(), this.bcp();
                for (var [t, e] of this.Yfp) e.HideInUi ? this.eCp(t, e.OrnamentUiBuff) : this.C4C.has(t) && (
                    this.Dcp(t), this.eCp(t, e.OrnamentUiBuff))
            }
    }
    OnInit() {
        this.mBr = this.Owner.CheckGetComponent(13), this.ywr = this.Owner.CheckGetComponent(0), this.n$t = this
            .Owner.CheckGetComponent(1), this.m1t = this.Owner.CheckGetComponent(23), this.Xte = this.Owner
            .GetComponent(7)
    }
    OnStart() {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart,
            this.Tcp), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName
            .OnUiModelLoadComplete, this.Lcp), EventSystem_1.EventSystem.AddWithTarget(this.Owner,
            EventDefine_1.EEventName.OnUiModelSetMorphTypeComplete, this.Lcp)
    }
    OnEnd() {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart,
            this.Tcp), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName
            .OnUiModelLoadComplete, this.Lcp), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner,
            EventDefine_1.EEventName.OnUiModelSetMorphTypeComplete, this.Lcp), this.Pcp()
    }
    SetPendingContexts(t) {
        this.K$p = t
    }
    ConsumePendingContexts() {
        var t = this.K$p;
        return this.K$p = void 0, t
    }
    HasPendingContexts() {
        return void 0 !== this.K$p
    }
    RefreshModels(t, e = !1) {
        t = t?.length ? t : UiModelUtil_1.UiModelUtil.GetSkinWearingOrnamentContexts(this.mBr.RoleDataId, this
            .mBr.RoleSkinId);
        if (t?.length) {
            if (e || !this.tCp(t)) {
                var i = t.map(t => t.ModelId),
                    s = [...this.C4C.keys()],
                    o = this.Ucp();
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 更新饰品", ["oldHandles", s],
                    ["newList", i], ["roleModelLoaded", o], ["forceRefresh", e], ["ownerMeshName", this.n$t
                        ?.MainMeshComponent?.SkeletalMesh?.GetName()
                    ]), this.Yfp.clear();
                for (const h of t) this.Yfp.set(h.ModelId, h);
                var n, r = new Set;
                for (const a of [...this.C4C.keys()]) this.Yfp.has(a) ? r.add(a) : (Log_1.Log.CheckDebug() &&
                    Log_1.Log.Debug("UiModel", 97, "OrnamentComp 销毁饰品", ["modelId", a]), this.Acp(a));
                for (const [l, f] of this.Yfp) f.HideInUi ? o && this.eCp(l, f.OrnamentUiBuff) : (this.f4C.set(
                    l, 1), r.has(l) || (this.C4C.get(l) ? o && (Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("UiModel", 97, "OrnamentComp 复用已有Handle", ["modelId", l]), this.v4C(l),
                    this.y4C(l), this.Dcp(l), this.eCp(l, f.OrnamentUiBuff)) : (n =
                    SkeletalObserverManager_1.SkeletalObserverManager.NewSkeletalObserver(24), this
                    .C4C.set(l, n), this.GXp(l), (n = n.Model.CheckGetComponent(42))
                    .SetAttachActorComponent(this.n$t), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "UiModel", 97, "OrnamentComp 开始加载饰品", ["modelId", l]), n.LoadModelByModelId(
                        l, 0, !1, () => {
                            var t;
                            this.C4C.has(l) ? (t = this.Ucp(), Log_1.Log.CheckDebug() && Log_1.Log
                                    .Debug("UiModel", 97, "OrnamentComp 饰品加载回调", ["modelId", l], [
                                        "roleModelLoaded", t
                                    ], ["ownerMeshName", this.n$t?.MainMeshComponent
                                        ?.SkeletalMesh?.GetName()
                                    ]), t && (this.v4C(l), this.y4C(l), this.Dcp(l), this.eCp(l, f
                                        .OrnamentUiBuff))) : Log_1.Log.CheckDebug() && Log_1.Log
                                .Debug("UiModel", 97, "OrnamentComp 饰品加载回调-Handle已销毁", ["modelId",
                                    l])
                        }, void 0, !0))))
            }
        } else this.Pcp()
    }
    GetActorByModelId(t) {
        return this.C4C.get(t)
            ?.Model?.CheckGetComponent(1)
            ?.Actor
    }
    OnModelDitherEffectChange(t) {
        for (const e of this.C4C.values())(e.Model?.CheckGetComponent(0))
            ?.SetDitherEffect(t)
    }
    OnRenderingMaterialAdd(t, e, i, s) {
        this.T4p.set(t, {
            Data: e,
            IsGroup: i,
            WithAnimObject: s
        });
        for (var [o, n] of this.C4C) this.L4p(o, n, t, e, i, s)
    }
    OnRenderingMaterialRemove(t, e, i) {
        this.T4p.delete(t);
        for (var [s, o] of this.C4C) this.w4p(s, o, t, e, i)
    }
    OnModelVisibleChange(t) {
        t ? this.bcp() : this.Rcp(!1)
    }
    y4C(t) {
        var e = 1 === this.f4C.get(t);
        this.xcp(t, e && this.OXp(t))
    }
    bcp() {
        for (const t of this.C4C.keys()) this.y4C(t)
    }
    Rcp(t) {
        for (const e of this.C4C.keys()) this.xcp(e, t), t && this.v4C(e)
    }
    xcp(t, e) {
        var t = this.C4C.get(t);
        t && e !== (t = t.Model.CheckGetComponent(0))
            ?.GetVisible() && t?.SetVisible(e)
    }
    tCp(t) {
        if (t.length !== this.Yfp.size) return !1;
        for (const e of t)
            if (!this.Yfp.has(e.ModelId)) return !1;
        return !0
    }
    Ucp() {
        return 2 === this.ywr.GetModelLoadState()
    }
    v4C(t) {
        var e;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 饰品AttachToRole", ["modelId", t],
            ["defer", this.f9p], ["roleModelLoaded", this.Ucp()], ["ownerMeshName", this.n$t
                ?.MainMeshComponent?.SkeletalMesh?.GetName()
            ]), !this.f9p && this.Ucp() && (e = this.C4C.get(t)) && ((e.Model?.CheckGetComponent(42))
            ?.AttachToTarget(), this.b4p(t, e))
    }
    p4C() {
        for (const t of this.C4C.keys()) this.v4C(t)
    }
    M4C(t) {
        return DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(29, t.toString())
    }
    Acp(t) {
        this.R4p.delete(t), this.FXp(t), this.iCp(t), this.kcp(t);
        var e = this.C4C.get(t);
        e && SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(e), this.C4C.delete(t),
            this.f4C.delete(t), this.Yfp.delete(t)
    }
    Pcp() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 销毁所有饰品", ["handles", [...this.C4C
            .keys()
        ]]), this.R4p.clear(), this.NXp(), this.Zfp(), this.Jfp();
        for (const t of this.C4C.values()) SkeletalObserverManager_1.SkeletalObserverManager
            .DestroySkeletalObserver(t);
        this.C4C.clear(), this.f4C.clear(), this.Yfp.clear()
    }
    eCp(t, e) {
        if (this.m1t && 0 !== e.length) {
            for (const i of e) this.m1t.AddBuffByBuffId(i);
            this.zfp.set(t, e)
        }
    }
    iCp(t) {
        var e = this.zfp.get(t);
        if (e && this.m1t) {
            for (const i of e) this.m1t.RemoveBuffByBuffId(i);
            this.zfp.delete(t)
        }
    }
    Zfp() {
        if (this.m1t)
            for (const t of this.zfp.values())
                for (const e of t) this.m1t.RemoveBuffByBuffId(e);
        this.zfp.clear()
    }
    GXp(t) {
        var e, i, s;
        this.Xte && (e = this.M4C(t), i = new Map, s = new Map, this.VXp(i, e.UIDisplayTags.GameplayTags), this
            .VXp(s, e.UIHideTags.GameplayTags), this.xXp.set(t, i), this.BXp.set(t, s))
    }
    VXp(e, i) {
        if (this.Xte)
            for (let t = 0; t < i.Num(); t++) {
                var s, o = i.Get(t);
                o.TagId && !e.has(o.TagId) && (e.set(o.TagId, this.Xte.ContainsTagById(o.TagId)), 0 === (s =
                        this.kXp.get(o.TagId) ?? 0) && this.Xte.AddTagListener(o.TagId, this.qXp), this.kXp
                    .set(o.TagId, s + 1))
            }
    }
    FXp(t) {
        var e = this.xXp.get(t),
            e = (e && (this.HXp(e), this.xXp.delete(t)), this.BXp.get(t));
        e && (this.HXp(e), this.BXp.delete(t))
    }
    HXp(t) {
        if (this.Xte) {
            for (const i of t.keys()) {
                var e = this.kXp.get(i) ?? 0;
                e <= 1 ? (this.Xte.RemoveTagListener(i, this.qXp), this.kXp.delete(i)) : this.kXp.set(i, e - 1)
            }
            t.clear()
        }
    }
    NXp() {
        if (this.Xte)
            for (const t of this.kXp.keys()) this.Xte.RemoveTagListener(t, this.qXp);
        this.kXp.clear(), this.xXp.clear(), this.BXp.clear()
    }
    OXp(t) {
        return this.Mlp(this.xXp.get(t), !0) && !this.Mlp(this.BXp.get(t), !1)
    }
    Mlp(t, e) {
        if (!t || 0 === t.size) return e;
        for (const i of t.values())
            if (i) return !0;
        return !1
    }
    Dcp(e) {
        let i = this.Icp.get(e);
        if (!(i && 0 < i.size)) {
            var s = this.M4C(e);
            if (!(s.Effects.Num() <= 0)) {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "饰品有配置常驻特效", ["Id", e]);
                var t = this.C4C.get(e);
                if (t) {
                    var o = t.Model?.CheckGetComponent(1)
                        ?.MainMeshComponent;
                    if (o) {
                        var n = t.Model?.CheckGetComponent(4);
                        if (n) {
                            i || (i = new Set, this.Icp.set(e, i));
                            for (let t = 0; t < s.Effects.Num(); t++) {
                                var r = s.Effects.Get(t),
                                    h = new UiModelEffectComponent_1.UiModelEffectPlayContext,
                                    r = (h.EffectPath = r.EffectData.ToAssetPathName(), h
                                        .AttachTargetComponent = o, h.Transform = MathUtils_1.MathUtils
                                        .DefaultTransformDouble, h.SocketName = FNameUtil_1.FNameUtil
                                        .GetDynamicFName(r.EffectSocketName) ?? FNameUtil_1.FNameUtil.EMPTY, n
                                        .PlayEffectByContext(h));
                                i.add(r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "加载饰品常驻特效", [
                                    "Id", e
                                ], ["EffectHandle", r], ["EffectPath", h.EffectPath])
                            }
                        }
                    }
                }
            }
        }
    }
    kcp(t) {
        var e = this.Icp.get(t);
        if (e) {
            var i = this.C4C.get(t);
            if (i) {
                var s = i.Model?.CheckGetComponent(4);
                if (s) {
                    for (const o of e) s.StopEffect(o, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel",
                        97, "移除饰品常驻特效", ["Id", t], ["EffectHandle", o]);
                    e.clear()
                }
            }
        }
    }
    Jfp() {
        for (const t of this.Icp.keys()) this.kcp(t);
        this.Icp.clear()
    }
    b4p(t, e) {
        for (var [i, s] of this.T4p) this.L4p(t, e, i, s.Data, s.IsGroup, s.WithAnimObject)
    }
    L4p(e, i, s, o, n, r) {
        var i = i.Model?.CheckGetComponent(1),
            h = i?.CharRenderingComponent;
        if (h) {
            r = r ? h.AddMaterialControllerDataWithAnimObject(o, i.MainMeshComponent, void 0) : n ? h
                .AddMaterialControllerDataGroup(o) : h.AddMaterialControllerData(o);
            let t = this.R4p.get(e);
            t || (t = new Map, this.R4p.set(e, t)), t.set(s, r)
        }
    }
    w4p(t, e, i, s, o) {
        var t = this.R4p.get(t),
            n = t?.get(i);
        void 0 !== n && (t.delete(i), t = (e.Model?.CheckGetComponent(1))
            ?.CharRenderingComponent) && (o ? s ? t.RemoveMaterialControllerDataGroupWithEnding(n) : t
            .RemoveMaterialControllerDataWithEnding(n) : s ? t.RemoveMaterialControllerDataGroup(n) : t
            .RemoveMaterialControllerData(n))
    }
};
UiRoleOrnamentComponent = __decorate([(0, UiModelComponentInterface_1.RegisterUiModelComponentImplements)(0, 1, 2), (0,
        UiModelComponentDefine_1.RegisterUiModelComponent)(24)], UiRoleOrnamentComponent), exports
    .UiRoleOrnamentComponent = UiRoleOrnamentComponent;
//# sourceMappingURL=UiRoleOrnamentComponent.js.map
