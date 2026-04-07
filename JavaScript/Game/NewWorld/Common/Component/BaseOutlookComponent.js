"use strict";
var __decorate = this && this.__decorate || function(t, e, i, o) {
    var s, r = arguments.length,
        a = r < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (a = (r < 3 ? s(a) : 3 < r ? s(e, i, a) : s(e, i)) || a);
    return 3 < r && a && Object.defineProperty(e, i, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BaseOutlookComponent = exports.DecorationItem = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    DataTableUtil_1 = require("../../../../Core/Utils/DataTableUtil"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EffectContext_1 = require("../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    tmpTrans = Transform_1.Transform.Create();
class DecorationItem {
    constructor(t, e, i, o, s) {
        this.ParentMesh = e, this.Index = i, this.AlwaysUpdate = o, this.NeedDelayShow = s, this.xyC = void 0, this.MeshComp = void 0, this.S5g = 0, this.yne = !0, this.Lie = void 0, this.DisplayTags = new Map, this.HideTags = new Map, this.lQC = void 0, this._QC = (t, e) => {
            this.DisplayTags.has(t) && this.DisplayTags.set(t, e), this.HideTags.has(t) && this.HideTags.set(t, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品显隐控制Tag变化", ["TagId", t], ["TagExist", e]), this.SetVisible(this.AZm())
        }, this.Lie = t.GetComponent(220), this.xyC = t.GetComponent(127), this.MeshComp = e.GetOwner().AddComponentByClass(UE.SkeletalMeshComponent.StaticClass(), !1, new UE.Transform, !1, new UE.FName("Dec" + i.toString())), this.MeshComp.SetComponentTickEnabled(!1), this.MeshComp.K2_AttachToComponent(this.ParentMesh, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1), this.xyC?.AddOrRefreshSkeletalMeshComponent(this.MeshComp), this.xyC?.EnableOrDisableSkelTick(this.MeshComp, !1)
    }
    SetDecorationId(e) {
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Decoration", 6, "[Decoration] Equip Decoration", ["Index", this.Index], ["From", this.S5g], ["To", e]), this.S5g !== e) {
            if (!this.MeshComp) return !1;
            if (0 === (this.S5g = e)) this.uQC();
            else {
                const i = DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(29, e.toString());
                if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("Decoration", 6, "[Decoration] Equip Decoration Error. 缺失DT配置", ["Id", e], ["DecConfigId", e]), this.uQC(), !1;
                this.kJC(), this.GZC(this.DisplayTags, e, i.DisplayTags.GameplayTags), this.GZC(this.HideTags, e, i.HideTags.GameplayTags), this.SetVisible(this.AZm()), this.cQC(e, i);
                var t = i.SkeletalMesh.ToAssetPathName();
                ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.SkeletalMesh, t => {
                    this.S5g === e && (this.MeshComp.SetSkeletalMesh(t), this.MeshComp.SetComponentTickEnabled(!0), i.SetMasterFollow ? (t = this.OZC(i.SubMeshName), this.MeshComp.SetMasterPoseComponent(t, !0), this.MeshComp.K2_AttachToComponent(t, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] SetMasterFollow", ["Id", e], ["SubMeshName", i.SubMeshName], ["ParentMesh", t])) : (this.MeshComp.SetMasterPoseComponent(void 0, !1), (t = i.AnimBlueprint.ToAssetPathName()) && ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Class, t => {
                        this.S5g === e && this.MeshComp.SetAnimClass(t)
                    }), 0 < i.AttachSocket.Num() ? this.MeshComp.K2_AttachToComponent(this.ParentMesh, i.AttachSocket.Get(0), 0, 0, 0, !1) : this.MeshComp.K2_AttachToComponent(this.ParentMesh, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1), 0 < i.AttachTrans.Num() ? tmpTrans.FromUeTransform(i.AttachTrans.Get(0)) : (tmpTrans.SetLocation(Vector_1.Vector.ZeroVectorProxy), tmpTrans.SetRotation(Quat_1.Quat.IdentityProxy), tmpTrans.SetLocation(Vector_1.Vector.OneVectorProxy)), this.MeshComp.D_K2_SetRelativeTransform(tmpTrans.ToUeTransform(), !1, void 0, !1), this.xyC?.AddOrRefreshSkeletalMeshComponent(this.MeshComp), this.xyC?.EnableOrDisableSkelTick(this.MeshComp, this.AlwaysUpdate || this.yne)))
                })
            }
        }
        return !0
    }
    uQC() {
        this.MeshComp && (this.kJC(), this.FZC(this.DisplayTags), this.FZC(this.HideTags), this.MeshComp.SetSkeletalMesh(void 0), this.xyC?.AddOrRefreshSkeletalMeshComponent(this.MeshComp), this.xyC?.EnableOrDisableSkelTick(this.MeshComp, !1))
    }
    NZC(t, e) {
        if (0 === t.size) return e;
        for (const i of t)
            if (i[1]) return !0;
        return !1
    }
    AZm() {
        return this.NZC(this.DisplayTags, !0) && !this.NZC(this.HideTags, !1)
    }
    GZC(e, i, o) {
        if (this.Lie) {
            this.FZC(e);
            for (let t = 0; t < o.Num(); t++) {
                var s = o.Get(t);
                s.TagId && !e.has(s.TagId) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品有配置显隐控制Tag", ["DecConfigId", i], ["TagId", s.TagId], ["TagName", s.OriginalTagName]), e.set(s.TagId, this.Lie.HasTag(s.TagId)), this.Lie.ListenForTagAddOrRemove(s.TagId, this._QC))
            }
        }
    }
    FZC(t) {
        for (const e of t) this.Lie?.RemoveTagAddOrRemoveListener(e[0], this._QC), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品移除显隐控制Tag监听", ["TagId", e[0]]);
        t.clear()
    }
    kJC() {
        if (this.lQC) {
            for (const t of this.lQC) EffectSystem_1.EffectSystem.StopEffectById(t, "[Decoration] SpawnEffects", !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品移除配置特效", ["EffectHandle", t]);
            this.lQC.length = 0
        }
    }
    qJC(t) {
        if (this.lQC)
            for (const e of this.lQC) EffectSystem_1.EffectSystem.SetEffectHidden(e, !t, "[Decoration] SetVisible");
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品特效显隐设置", ["display", t])
    }
    cQC(e, i) {
        if (0 < i.Effects.Num()) {
            this.lQC || (this.lQC = []);
            for (let t = 0; t < i.Effects.Num(); t++) {
                var o = i.Effects.Get(t),
                    s = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, new UE.TransformDouble(o.EffectTrans), o.EffectData.ToAssetPathName(), "[Decoration] SpawnEffects", new EffectContext_1.EffectContext(void 0, this.MeshComp));
                EffectSystem_1.EffectSystem.IsValid(s) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品有配置特效", ["DecConfigId", e], ["EffectHandle", s], ["Trans", o.EffectTrans], ["EffectData", o.EffectData.ToAssetPathName()]), this.lQC.push(s), EffectSystem_1.EffectSystem.GetEffectActor(s).K2_AttachToComponent(this.MeshComp, FNameUtil_1.FNameUtil.GetDynamicFName(o.EffectSocketName), 0, 0, 0, !1))
            }
            this.qJC(this.yne)
        }
    }
    SetVisible(t) {
        this.yne !== t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "[Decoration] Decoration.SetVisible", ["DecorationId", this.S5g], ["Visible", t]), this.yne = t, UE.KuroAnimLibrary.EndAnimNotifyStates(this.MeshComp?.GetAnimInstance()), !this.AlwaysUpdate && (this.MeshComp?.SkeletalMesh && this.xyC?.EnableOrDisableSkelTick(this.MeshComp, this.yne), this.NeedDelayShow) ? TimerSystem_1.TimerSystem.Next(() => {
            this.MeshComp?.SetVisibility(this.yne)
        }) : this.MeshComp?.SetVisibility(this.yne), this.qJC(this.yne))
    }
    OZC(e) {
        if (this.ParentMesh.GetOwner() && 0 !== e.length) {
            var t = (0, puerts_1.$ref)(void 0),
                i = (this.ParentMesh.GetChildrenComponents(!0, t), (0, puerts_1.$unref)(t)),
                o = i.Num();
            for (let t = 0; t < o; t++) {
                var s = i.Get(t),
                    r = s.GetName();
                if (s.IsA(UE.SkeletalMeshComponent.StaticClass()) && r === e) return s
            }
        }
        return this.ParentMesh
    }
}
exports.DecorationItem = DecorationItem;
let BaseOutlookComponent = class BaseOutlookComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.SkelMeshComp = void 0, this.CurrentDecoration = new Array, this.AddRenderMesh = void 0
    }
    CreateDecorationItem(t) {
        if (this.SkelMeshComp) return this.NewDecorationItem(this.Entity, this.SkelMeshComp, t)
    }
    NewDecorationItem(t, e, i, o = !1, s = !1) {
        t = new DecorationItem(t, e, i, o, s);
        return this.AddRenderMesh?.(t), t
    }
    GetDecorationModelId(t) {}
    EquipDecoration(t) {
        var e = t ?? [];
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Decoration", 6, "[Decoration] Equip Decorations", ["length", e.length]), this.SkelMeshComp) {
            for (let t = 0; t < e.length; ++t) {
                this.CurrentDecoration.length <= t && this.CurrentDecoration.push(this.NewDecorationItem(this.Entity, this.SkelMeshComp, t));
                var i, o = this.CurrentDecoration[t],
                    s = e[t];
                s ? (i = this.GetDecorationModelId(s)) ? o.SetDecorationId(i) : (Log_1.Log.CheckError() && Log_1.Log.Error("Decoration", 6, "[Decoration] Equip Decoration Error. 缺失Excel配置", ["Id", s]), o.SetDecorationId(0)) : (o.SetDecorationId(0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] Equip Decoration. 饰品配置0", ["Id", s]))
            }
            for (let t = e.length; t < this.CurrentDecoration.length; ++t) this.CurrentDecoration[t].SetDecorationId(0)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Decoration", 6, "[Decoration] No Mesh to Equip.")
    }
};
BaseOutlookComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(340)], BaseOutlookComponent), exports.BaseOutlookComponent = BaseOutlookComponent;
//# sourceMappingURL=BaseOutlookComponent.js.map