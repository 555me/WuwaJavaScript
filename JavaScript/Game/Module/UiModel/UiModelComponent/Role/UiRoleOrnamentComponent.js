"use strict";
var __decorate = this && this.__decorate || function(t, e, i, s) {
    var o, n = arguments.length,
        r = n < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(o = t[h]) && (r = (n < 3 ? o(r) : 3 < n ? o(e, i, r) : o(e, i)) || r);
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
        super(...arguments), this.mBr = void 0, this.ywr = void 0, this.n$t = void 0, this.m1t = void 0, this.Xte = void 0, this.ysp = new Map, this.JqC = new Map, this.ZqC = new Map, this.hrp = new Map, this.Ssp = new Map, this.dfp = new Map, this.mfp = new Map, this.hpp = new Map, this.lpp = new Map, this._pp = new Map, this.Nfp = !1, this.LCp = void 0, this.upp = (t, e) => {
            for (const i of this.hpp.values()) i.has(t) && i.set(t, e);
            for (const s of this.lpp.values()) s.has(t) && s.set(t, e);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp Tag变化", ["tagId", t], ["tagExist", e]), this.crp()
        }, this.lrp = () => {
            this.Nfp = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 角色模型开始加载", ["handles", [...this.ZqC.keys()]]), this._rp(!1), this.Msp(), this.Esp();
            var t = this.LCp;
            this.LCp = void 0, this.RefreshModels(t)
        }, this.urp = () => {
            this.Nfp = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 角色模型加载完成", ["handles", [...this.ZqC.keys()]]), this.eOC(), this.crp();
            for (var [t, e] of this.ysp) e.HideInUi ? this.Isp(t, e.OrnamentUiBuff) : this.ZqC.has(t) && (this.Crp(t), this.Isp(t, e.OrnamentUiBuff))
        }
    }
    OnInit() {
        this.mBr = this.Owner.CheckGetComponent(13), this.ywr = this.Owner.CheckGetComponent(0), this.n$t = this.Owner.CheckGetComponent(1), this.m1t = this.Owner.CheckGetComponent(23), this.Xte = this.Owner.GetComponent(7)
    }
    OnStart() {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart, this.lrp), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete, this.urp), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelSetMorphTypeComplete, this.urp)
    }
    OnEnd() {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart, this.lrp), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete, this.urp), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelSetMorphTypeComplete, this.urp), this.mrp()
    }
    SetPendingContexts(t) {
        this.LCp = t
    }
    ConsumePendingContexts() {
        var t = this.LCp;
        return this.LCp = void 0, t
    }
    HasPendingContexts() {
        return void 0 !== this.LCp
    }
    RefreshModels(t, e = !1) {
        t = t?.length ? t : UiModelUtil_1.UiModelUtil.GetSkinWearingOrnamentContexts(this.mBr.RoleDataId, this.mBr.RoleSkinId);
        if (t?.length) {
            if (e || !this.Tsp(t)) {
                var i = t.map(t => t.ModelId),
                    s = [...this.ZqC.keys()],
                    o = this.frp();
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 更新饰品", ["oldHandles", s], ["newList", i], ["roleModelLoaded", o], ["forceRefresh", e], ["ownerMeshName", this.n$t?.MainMeshComponent?.SkeletalMesh?.GetName()]), this.ysp.clear();
                for (const h of t) this.ysp.set(h.ModelId, h);
                var n, r = new Set;
                for (const a of [...this.ZqC.keys()]) this.ysp.has(a) ? r.add(a) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 销毁饰品", ["modelId", a]), this.grp(a));
                for (const [l, f] of this.ysp) f.HideInUi ? o && this.Isp(l, f.OrnamentUiBuff) : (this.JqC.set(l, 1), r.has(l) || (this.ZqC.get(l) ? o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 复用已有Handle", ["modelId", l]), this.tOC(l), this.iOC(l), this.Crp(l), this.Isp(l, f.OrnamentUiBuff)) : (n = SkeletalObserverManager_1.SkeletalObserverManager.NewSkeletalObserver(24), this.ZqC.set(l, n), this.cpp(l), (n = n.Model.CheckGetComponent(41)).SetAttachActorComponent(this.n$t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 开始加载饰品", ["modelId", l]), n.LoadModelByModelId(l, 0, !1, () => {
                    var t;
                    this.ZqC.has(l) ? (t = this.frp(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 饰品加载回调", ["modelId", l], ["roleModelLoaded", t], ["ownerMeshName", this.n$t?.MainMeshComponent?.SkeletalMesh?.GetName()]), t && (this.tOC(l), this.iOC(l), this.Crp(l), this.Isp(l, f.OrnamentUiBuff))) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 饰品加载回调-Handle已销毁", ["modelId", l])
                }, void 0, !0))))
            }
        } else this.mrp()
    }
    GetActorByModelId(t) {
        return this.ZqC.get(t)?.Model?.CheckGetComponent(1)?.Actor
    }
    OnModelDitherEffectChange(t) {
        for (const e of this.ZqC.values())(e.Model?.CheckGetComponent(0))?.SetDitherEffect(t)
    }
    OnRenderingMaterialAdd(t, e, i, s) {
        this.dfp.set(t, {
            Data: e,
            IsGroup: i,
            WithAnimObject: s
        });
        for (var [o, n] of this.ZqC) this.gfp(o, n, t, e, i, s)
    }
    OnRenderingMaterialRemove(t, e, i) {
        this.dfp.delete(t);
        for (var [s, o] of this.ZqC) this.ffp(s, o, t, e, i)
    }
    OnModelVisibleChange(t) {
        t ? this.crp() : this._rp(!1)
    }
    iOC(t) {
        var e = 1 === this.JqC.get(t);
        this.prp(t, e && this.dpp(t))
    }
    crp() {
        for (const t of this.ZqC.keys()) this.iOC(t)
    }
    _rp(t) {
        for (const e of this.ZqC.keys()) this.prp(e, t), t && this.tOC(e)
    }
    prp(t, e) {
        var t = this.ZqC.get(t);
        t && e !== (t = t.Model.CheckGetComponent(0))?.GetVisible() && t?.SetVisible(e)
    }
    Tsp(t) {
        if (t.length !== this.ysp.size) return !1;
        for (const e of t)
            if (!this.ysp.has(e.ModelId)) return !1;
        return !0
    }
    frp() {
        return 2 === this.ywr.GetModelLoadState()
    }
    tOC(t) {
        var e;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 饰品AttachToRole", ["modelId", t], ["defer", this.Nfp], ["roleModelLoaded", this.frp()], ["ownerMeshName", this.n$t?.MainMeshComponent?.SkeletalMesh?.GetName()]), !this.Nfp && this.frp() && (e = this.ZqC.get(t)) && ((e.Model?.CheckGetComponent(41))?.AttachToTarget(), this.Cfp(t, e))
    }
    eOC() {
        for (const t of this.ZqC.keys()) this.tOC(t)
    }
    oOC(t) {
        return DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(29, t.toString())
    }
    grp(t) {
        this.mfp.delete(t), this.mpp(t), this.Rsp(t), this.yrp(t);
        var e = this.ZqC.get(t);
        e && SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(e), this.ZqC.delete(t), this.JqC.delete(t), this.ysp.delete(t)
    }
    mrp() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "OrnamentComp 销毁所有饰品", ["handles", [...this.ZqC.keys()]]), this.mfp.clear(), this.gpp(), this.Esp(), this.Msp();
        for (const t of this.ZqC.values()) SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(t);
        this.ZqC.clear(), this.JqC.clear(), this.ysp.clear()
    }
    Isp(t, e) {
        if (this.m1t && 0 !== e.length) {
            for (const i of e) this.m1t.AddBuffByBuffId(i);
            this.Ssp.set(t, e)
        }
    }
    Rsp(t) {
        var e = this.Ssp.get(t);
        if (e && this.m1t) {
            for (const i of e) this.m1t.RemoveBuffByBuffId(i);
            this.Ssp.delete(t)
        }
    }
    Esp() {
        if (this.m1t)
            for (const t of this.Ssp.values())
                for (const e of t) this.m1t.RemoveBuffByBuffId(e);
        this.Ssp.clear()
    }
    cpp(t) {
        var e, i, s;
        this.Xte && (e = this.oOC(t), i = new Map, s = new Map, this.fpp(i, e.UIDisplayTags.GameplayTags), this.fpp(s, e.UIHideTags.GameplayTags), this.hpp.set(t, i), this.lpp.set(t, s))
    }
    fpp(e, i) {
        if (this.Xte)
            for (let t = 0; t < i.Num(); t++) {
                var s, o = i.Get(t);
                o.TagId && !e.has(o.TagId) && (e.set(o.TagId, this.Xte.ContainsTagById(o.TagId)), 0 === (s = this._pp.get(o.TagId) ?? 0) && this.Xte.AddTagListener(o.TagId, this.upp), this._pp.set(o.TagId, s + 1))
            }
    }
    mpp(t) {
        var e = this.hpp.get(t),
            e = (e && (this.Cpp(e), this.hpp.delete(t)), this.lpp.get(t));
        e && (this.Cpp(e), this.lpp.delete(t))
    }
    Cpp(t) {
        if (this.Xte) {
            for (const i of t.keys()) {
                var e = this._pp.get(i) ?? 0;
                e <= 1 ? (this.Xte.RemoveTagListener(i, this.upp), this._pp.delete(i)) : this._pp.set(i, e - 1)
            }
            t.clear()
        }
    }
    gpp() {
        if (this.Xte)
            for (const t of this._pp.keys()) this.Xte.RemoveTagListener(t, this.upp);
        this._pp.clear(), this.hpp.clear(), this.lpp.clear()
    }
    dpp(t) {
        return this.NZC(this.hpp.get(t), !0) && !this.NZC(this.lpp.get(t), !1)
    }
    NZC(t, e) {
        if (!t || 0 === t.size) return e;
        for (const i of t.values())
            if (i) return !0;
        return !1
    }
    Crp(e) {
        let i = this.hrp.get(e);
        if (!(i && 0 < i.size)) {
            var s = this.oOC(e);
            if (!(s.Effects.Num() <= 0)) {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "饰品有配置常驻特效", ["Id", e]);
                var t = this.ZqC.get(e);
                if (t) {
                    var o = t.Model?.CheckGetComponent(1)?.MainMeshComponent;
                    if (o) {
                        var n = t.Model?.CheckGetComponent(4);
                        if (n) {
                            i || (i = new Set, this.hrp.set(e, i));
                            for (let t = 0; t < s.Effects.Num(); t++) {
                                var r = s.Effects.Get(t),
                                    h = new UiModelEffectComponent_1.UiModelEffectPlayContext,
                                    r = (h.EffectPath = r.EffectData.ToAssetPathName(), h.AttachTargetComponent = o, h.Transform = MathUtils_1.MathUtils.DefaultTransformDouble, h.SocketName = FNameUtil_1.FNameUtil.GetDynamicFName(r.EffectSocketName) ?? FNameUtil_1.FNameUtil.EMPTY, n.PlayEffectByContext(h));
                                i.add(r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "加载饰品常驻特效", ["Id", e], ["EffectHandle", r], ["EffectPath", h.EffectPath])
                            }
                        }
                    }
                }
            }
        }
    }
    yrp(t) {
        var e = this.hrp.get(t);
        if (e) {
            var i = this.ZqC.get(t);
            if (i) {
                var s = i.Model?.CheckGetComponent(4);
                if (s) {
                    for (const o of e) s.StopEffect(o, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "移除饰品常驻特效", ["Id", t], ["EffectHandle", o]);
                    e.clear()
                }
            }
        }
    }
    Msp() {
        for (const t of this.hrp.keys()) this.yrp(t);
        this.hrp.clear()
    }
    Cfp(t, e) {
        for (var [i, s] of this.dfp) this.gfp(t, e, i, s.Data, s.IsGroup, s.WithAnimObject)
    }
    gfp(e, i, s, o, n, r) {
        var i = i.Model?.CheckGetComponent(1),
            h = i?.CharRenderingComponent;
        if (h) {
            r = r ? h.AddMaterialControllerDataWithAnimObject(o, i.MainMeshComponent, void 0) : n ? h.AddMaterialControllerDataGroup(o) : h.AddMaterialControllerData(o);
            let t = this.mfp.get(e);
            t || (t = new Map, this.mfp.set(e, t)), t.set(s, r)
        }
    }
    ffp(t, e, i, s, o) {
        var t = this.mfp.get(t),
            n = t?.get(i);
        void 0 !== n && (t.delete(i), t = (e.Model?.CheckGetComponent(1))?.CharRenderingComponent) && (o ? s ? t.RemoveMaterialControllerDataGroupWithEnding(n) : t.RemoveMaterialControllerDataWithEnding(n) : s ? t.RemoveMaterialControllerDataGroup(n) : t.RemoveMaterialControllerData(n))
    }
};
UiRoleOrnamentComponent = __decorate([(0, UiModelComponentInterface_1.RegisterUiModelComponentImplements)(0, 1, 2), (0, UiModelComponentDefine_1.RegisterUiModelComponent)(24)], UiRoleOrnamentComponent), exports.UiRoleOrnamentComponent = UiRoleOrnamentComponent;
//# sourceMappingURL=UiRoleOrnamentComponent.js.map