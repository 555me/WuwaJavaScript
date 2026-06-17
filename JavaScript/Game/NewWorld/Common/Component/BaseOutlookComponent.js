"use strict";
var __decorate = this && this.__decorate || function (t, i, e, o) {
    var s, r = arguments.length,
        n = r < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, e) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, e, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (n = (r < 3 ? s(n) : 3 < r ? s(i, e, n) : s(i, e)) ||
            n);
    return 3 < r && n && Object.defineProperty(i, e, n), n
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
    constructor(t, i, e, o, s) {
        this.OQt = t, this.ParentMesh = i, this.Index = e, this.AlwaysUpdate = o, this.NeedDelayShow = s, this.SIC =
            void 0, this.MeshComp = void 0, this.S5g = 0, this.yne = !0, this.E3p = !0, this.Lie = void 0, this
            .DisplayTags = new Map, this.HideTags = new Map, this.zep = void 0, this.Jep = (t, i) => {
                this.DisplayTags.has(t) && this.DisplayTags.set(t, i), this.HideTags.has(t) && this.HideTags.set(t,
                    i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品显隐控制Tag变化", [
                    "EntityId", this.OQt.Entity.Id
                ], ["TagId", t], ["TagExist", i]), this.RefreshVisibility("TagChangeExist")
            }, this.Lie = this.OQt.Entity.GetComponent(221), this.SIC = this.OQt.Entity.GetComponent(128), this
            .MeshComp = i.GetOwner()
            .AddComponentByClass(UE.SkeletalMeshComponent.StaticClass(), !1, new UE.Transform, !1, new UE.FName(
                "Dec" + e.toString())), this.MeshComp.SetComponentTickEnabled(!1), this.MeshComp
            .K2_AttachToComponent(this.ParentMesh, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1), this.SIC
            ?.AddOrRefreshSkeletalMeshComponent(this.MeshComp), this.SIC?.EnableOrDisableSkelTick(this.MeshComp, !1)
    }
    I3p() {
        this.MeshComp && (UE.KuroAnimLibrary.EndAnimNotifyStates(this.MeshComp.GetAnimInstance()), this.MeshComp
            .SetComponentTickEnabled(!1), this.MeshComp.SetAnimClass(void 0), this.MeshComp
            .SetMasterPoseComponent(void 0, !1), this.MeshComp.SetVisibility(!1))
    }
    SetDecorationId(e) {
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Decoration", 6, "[Decoration] Equip Decoration", ["EntityId",
                this.OQt.Entity.Id
            ], ["Index", this.Index], ["From", this.S5g], ["To", e]), this.S5g !== e) {
            if (!this.MeshComp) return !1;
            if (0 === (this.S5g = e)) this.Zep();
            else {
                const o = DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(29, e.toString());
                if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("Decoration", 6,
                    "[Decoration] Equip Decoration Error. 缺失DT配置", ["EntityId", this.OQt.Entity.Id], ["Id",
                        e
                    ], ["DecConfigId", e]), this.Zep(), !1;
                this.E3p = !0, this.xrp(), this.vlp(this.DisplayTags, e, o.DisplayTags.GameplayTags), this.vlp(this
                        .HideTags, e, o.HideTags.GameplayTags), this.yne = this.T3p(), Log_1.Log.CheckDebug() &&
                    Log_1.Log.Debug("Decoration", 6, "[Decoration] 尝试装备饰品", ["EntityId", this.OQt.Entity.Id], ["Id",
                        e
                    ], ["Visible", this.yne], ["DisplayTagCount", this.DisplayTags.size], ["HideTagCount", this
                        .HideTags.size
                    ]);
                var t = o.SkeletalMesh.ToAssetPathName();
                ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.SkeletalMesh, t => {
                    var i;
                    this.S5g === e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6,
                            "[Decoration] Mesh Load Finished", ["EntityId", this.OQt.Entity.Id], ["Id",
                                e
                            ], ["MeshPath", t?.GetName()], ["Visible", this.yne]), this.I3p(), this
                        .MeshComp.SetSkeletalMesh(t), t = this.T3p(), o.SetMasterFollow ? (i = this.ylp(
                                o.SubMeshName), this.MeshComp.SetMasterPoseComponent(i, !0), this
                            .MeshComp.SetComponentTickEnabled(!0), this.MeshComp.K2_AttachToComponent(i,
                                FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1), Log_1.Log.CheckDebug() &&
                            Log_1.Log.Debug("Decoration", 6, "[Decoration] SetMasterFollow", [
                                "EntityId", this.OQt.Entity.Id
                            ], ["Id", e], ["SubMeshName", o.SubMeshName]), this.etp(e, o, t), this.R3p(
                                "SetDecorationId.SetMasterFollow", t)) : (this.MeshComp
                            .SetMasterPoseComponent(void 0, !1), (i = o.AnimBlueprint
                        .ToAssetPathName()) ? ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.Class,
                                t => {
                                    this.S5g === e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                            "Decoration", 6, "[Decoration] 设置饰品ABP", ["EntityId",
                                                this.OQt.Entity.Id
                                            ], ["Id", e], ["AnimBlueprint", t?.GetName()], [
                                                "Visible", this.yne
                                            ]), this.MeshComp.SetAnimClass(t), this.MeshComp
                                        .SetComponentTickEnabled(this.yne))
                                }) : this.MeshComp.SetComponentTickEnabled(t), i = 0 < o.AttachSocket
                            .Num() ? o.AttachSocket.Get(0) : FNameUtil_1.FNameUtil.NONE, this.MeshComp
                            .K2_AttachToComponent(this.ParentMesh, i, 0, 0, 0, !1), 0 < o.AttachTrans
                            .Num() ? tmpTrans.FromUeTransform(o.AttachTrans.Get(0)) : (tmpTrans
                                .SetLocation(Vector_1.Vector.ZeroVectorProxy), tmpTrans.SetRotation(
                                    Quat_1.Quat.IdentityProxy), tmpTrans.SetLocation(Vector_1.Vector
                                    .OneVectorProxy)), this.MeshComp.D_K2_SetRelativeTransform(tmpTrans
                                .ToUeTransform(), !1, void 0, !1), this.etp(e, o, t), this.R3p(
                                "SetDecorationId", t)))
                })
            }
        }
        return !0
    }
    Zep() {
        this.MeshComp && (this.xrp(), this.SetVisible(!1, "DisableSkeletalMesh"), this.Slp(this.DisplayTags), this
            .Slp(this.HideTags), this.I3p(), this.MeshComp?.SetSkeletalMesh(void 0), this.SIC
            ?.AddOrRefreshSkeletalMeshComponent(this.MeshComp), this.SIC?.EnableOrDisableSkelTick(this.MeshComp,
                !1))
    }
    Mlp(t, i) {
        if (0 === t.size) return i;
        for (const e of t)
            if (e[1]) return !0;
        return !1
    }
    AZm() {
        return this.Mlp(this.DisplayTags, !0) && !this.Mlp(this.HideTags, !1)
    }
    vlp(i, e, o) {
        if (this.Lie) {
            this.Slp(i);
            for (let t = 0; t < o.Num(); t++) {
                var s = o.Get(t);
                s.TagId && !i.has(s.TagId) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6,
                        "[Decoration] 饰品有配置显隐控制Tag", ["EntityId", this.OQt.Entity.Id], ["DecConfigId", e], [
                            "TagId", s.TagId
                        ], ["TagName", s.OriginalTagName]), i.set(s.TagId, this.Lie.HasTag(s.TagId)), this.Lie
                    .ListenForTagAddOrRemove(s.TagId, this.Jep))
            }
        }
    }
    Slp(t) {
        for (const i of t) this.Lie?.RemoveTagAddOrRemoveListener(i[0], this.Jep);
        t.clear()
    }
    xrp() {
        if (this.zep) {
            for (const t of this.zep) EffectSystem_1.EffectSystem.StopEffectById(t, "[Decoration] SpawnEffects", !
                0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品移除配置特效", ["EntityId",
                    this.OQt.Entity.Id
                ], ["EffectHandle", t]);
            this.zep = void 0
        }
    }
    Brp(t) {
        if (this.zep) {
            for (const i of this.zep) EffectSystem_1.EffectSystem.SetEffectHidden(i, !t, "[Decoration] SetVisible");
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品特效显隐设置", ["EntityId", this
                .OQt.Entity.Id
            ], ["DecorationId", this.S5g], ["display", t], ["HandleCount", this.zep.length])
        }
    }
    etp(i, e, o) {
        if (!(e.Effects.Num() <= 0)) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] SpawnEffects Begin", [
                "EntityId", this.OQt.Entity.Id
            ], ["DecConfigId", i], ["EffectCount", e.Effects.Num()], ["Visible", o]);
            for (let t = 0; t < e.Effects.Num(); t++) {
                var s, r = e.Effects.Get(t),
                    n = r.EffectData.ToAssetPathName();
                !n || n.length < 1 || (s = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World,
                        new UE.TransformDouble(r.EffectTrans), n, "[Decoration] SpawnEffects",
                        new EffectContext_1.EffectContext(void 0, this.MeshComp)), EffectSystem_1.EffectSystem
                    .IsValid(s) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6,
                            "[Decoration] 饰品有配置特效", ["EntityId", this.OQt.Entity.Id], ["DecConfigId", i], [
                                "EffectHandle", s
                            ], ["EffectData", n]), this.zep || (this.zep = []), this.zep.push(s), EffectSystem_1
                        .EffectSystem.GetEffectActor(s)
                        .K2_AttachToComponent(this.MeshComp, FNameUtil_1.FNameUtil.GetDynamicFName(r
                            .EffectSocketName), 0, 0, 0, !1), o || EffectSystem_1.EffectSystem.SetEffectHidden(
                            s, !0, "[Decoration] SpawnEffectsInitHidden")))
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] SpawnEffects Finish", [
                "EntityId", this.OQt.Entity.Id
            ], ["DecConfigId", i], ["SpawnedHandleCount", this.zep?.length ?? 0], ["Visible", o]), this.Brp(o)
        }
    }
    SetVisible(t, i) {
        (this.E3p = t) ? this.RefreshVisibility(i): this.R3p(i, !1)
    }
    T3p() {
        return this.E3p && this.AZm() && this.dce()
    }
    RefreshVisibility(t, i = !1) {
        var e = this.AZm(),
            o = this.dce(),
            s = this.E3p && e && o;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] RefreshVisibility", ["EntityId",
            this.OQt.Entity.Id
        ], ["reason", t], ["DecorationId", this.S5g], ["FinalVisible", s], ["force", i], ["HasTag", e], [
            "ParentVisible", o
        ], ["RequireVisible", this.E3p]), this.yne === s && !i || this.R3p(t, s)
    }
    R3p(t, i) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 更新饰品可见性", ["EntityId", this.OQt
                .Entity.Id
            ], ["reason", t], ["DecorationId", this.S5g], ["Visible", i], ["NeedDelayShow", this.NeedDelayShow],
            ["AlwaysUpdate", this.AlwaysUpdate]), this.yne = i, UE.KuroAnimLibrary.EndAnimNotifyStates(this
            .MeshComp?.GetAnimInstance()), !this.AlwaysUpdate && (this.MeshComp?.SkeletalMesh && (this.SIC
            ?.AddOrRefreshSkeletalMeshComponent(this.MeshComp), this.SIC?.EnableOrDisableSkelTick(this
                .MeshComp, this.yne)), this.NeedDelayShow) && this.yne ? TimerSystem_1.TimerSystem.Next(() => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] Delay SetVisibility", [
                "EntityId", this.OQt.Entity.Id
            ], ["DecorationId", this.S5g], ["Visible", this.yne]), this.MeshComp?.SetVisibility(this
                .yne), this.Brp(this.yne)
        }) : (this.MeshComp?.SetVisibility(this.yne), this.Brp(this.yne))
    }
    dce() {
        return !!this.ParentMesh && this.OQt.Active && this.OQt.Entity.Active
    }
    ylp(i) {
        if (this.ParentMesh.GetOwner() && 0 !== i.length) {
            var t = (0, puerts_1.$ref)(void 0),
                e = (this.ParentMesh.GetChildrenComponents(!0, t), (0, puerts_1.$unref)(t)),
                o = e.Num();
            for (let t = 0; t < o; t++) {
                var s = e.Get(t),
                    r = s.GetName();
                if (s.IsA(UE.SkeletalMeshComponent.StaticClass()) && r === i) return s
            }
        }
        return this.ParentMesh
    }
    Clear() {
        var t = this.S5g;
        this.xrp(), this.Slp(this.DisplayTags), this.Slp(this.HideTags), this.I3p(), this.MeshComp?.SetSkeletalMesh(
            void 0), this.S5g = 0, this.yne = !1, this.E3p = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "Decoration", 6, "[Decoration] Clear", ["EntityId", this.OQt.Entity.Id], ["DecorationId", t])
    }
}
exports.DecorationItem = DecorationItem;
let BaseOutlookComponent = class BaseOutlookComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.L3p = 0, this.SkelMeshComp = void 0, this.AllDecoration = new Map, this
            .CurrentDecoration = new Map, this.AddRenderMesh = void 0
    }
    OnClear() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 42, "[Decoration] 清理当前组件持有的全部 DecorationItem", [
            "EntityId", this.Entity.Id
        ], ["AllDecorationCount", this.AllDecoration.size], ["CurrentDecorationCount", this
            .CurrentDecoration.size
        ]);
        for (const t of this.AllDecoration) t[1]?.Clear();
        return this.AllDecoration.clear(), this.CurrentDecoration.clear(), !0
    }
    OnEnable() {
        this.RefreshDecorationVisibility("BaseOutlookComponent.OnEnable")
    }
    OnDisable() {
        this.RefreshDecorationVisibility("BaseOutlookComponent.OnDisable")
    }
    RefreshDecorationVisibility(t) {
        for (const i of this.AllDecoration.values()) i?.RefreshVisibility(t, !0)
    }
    CreateDecorationItem(t, i, e = !1, o = !1) {
        return this.CreateDecorationPair(t, i, e, o)[1]
    }
    CreateDecorationPair(t, i, e = !1, o = !1) {
        t = new DecorationItem(this, t, i, e, o), this.AddRenderMesh?.(t), e = ++this.L3p;
        return this.AllDecoration.set(e, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6,
            "[Decoration] BaseOutlookComponent.CreateDecorationPair", ["EntityId", this.Entity.Id], ["Uid",
                e
            ], ["Index", i], ["AllDecorationCount", this.AllDecoration.size]), [e, t]
    }
    GetDecorationModelId(t) {}
    EquipDecoration(t) {
        var e, o, s, r = t ?? [];
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Decoration", 6, "[Decoration] Equip Decorations", [
                "EntityId", this.Entity.Id
            ], ["length", r.length]), this.SkelMeshComp) {
            for (let i = 0; i < r.length; ++i) {
                let t = void 0;
                this.CurrentDecoration.has(i) ? (e = this.CurrentDecoration.get(i), t = this.AllDecoration.get(
                    e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6,
                    "[Decoration] BindDecorationSlot Reuse", ["EntityId", this.Entity.Id], ["Index", i],
                    ["Uid", e], ["CurrentDecorationCount", this.CurrentDecoration.size], [
                        "AllDecorationCount", this.AllDecoration.size
                    ])) : (e = this.CreateDecorationPair(this.SkelMeshComp, i), this.CurrentDecoration.set(
                    i, e[0]), t = e[1], Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6,
                    "[Decoration] BindDecorationSlot Create", ["EntityId", this.Entity.Id], ["Index",
                    i], ["Uid", e[0]], ["CurrentDecorationCount", this.CurrentDecoration.size], [
                        "AllDecorationCount", this.AllDecoration.size
                    ])), t && ((o = r[i]) ? (s = this.GetDecorationModelId(o)) ? t.SetDecorationId(s) : (
                    Log_1.Log.CheckError() && Log_1.Log.Error("Decoration", 6,
                        "[Decoration] Equip Decoration Error. 缺失Excel配置", ["EntityId", this.Entity.Id],
                        ["Id", o]), t.SetDecorationId(0)) : t.SetDecorationId(0))
            }
            var i = this.CurrentDecoration.size;
            for (let t = r.length; t < i; ++t) {
                var n = this.CurrentDecoration.get(t);
                n && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6,
                        "[Decoration] UnbindDecorationSlot", ["EntityId", this.Entity.Id], ["Index", t], [
                            "Uid", n
                        ], ["CurrentDecorationCountBefore", this.CurrentDecoration.size], [
                            "AllDecorationCountBefore", this.AllDecoration.size
                        ]), this.AllDecoration.get(n)
                    ?.SetDecorationId(0))
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Decoration", 6, "[Decoration] No Mesh to Equip.")
    }
};
BaseOutlookComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(346)], BaseOutlookComponent), exports
    .BaseOutlookComponent = BaseOutlookComponent;
//# sourceMappingURL=BaseOutlookComponent.js.map
