"use strict";
var __decorate = this && this.__decorate || function (t, i, e, s)
{
    var o;
    h = arguments.length;
    r = h < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, e, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(o = t[n]) && (r = (h < 3 ? o(r) : 3 < h ? o(i, e, r) : o(i, e)) || r);
    return 3 < h && r && Object.defineProperty(i, e, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseOutlookComponent = exports.DecorationItem = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
DataTableUtil_1 = require("../../../../Core/Utils/DataTableUtil");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
EffectContext_1 = require("../../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../../Effect/EffectSystem");
GlobalData_1 = require("../../../GlobalData");
tmpTrans = Transform_1.Transform.Create();
SPECIAL_DECORATION_INDEX = 1e3;
class DecorationItem
{
    constructor(t, i, e, s, o)
    {
        this.OQt = t;
        this.ParentMesh = i;
        this.Index = e;
        this.AlwaysUpdate = s;
        this.NeedDelayShow = o;
        this.SIC = void 0;
        this.MeshComp = void 0;
        this.S5g = 0;
        this.yne = !0;
        this.L3p = !0;
        this.Lie = void 0;
        this.DisplayTags = new Map;
        this.HideTags = new Map;
        this.DPS = !1;
        this.Qln = void 0;
        this.zep = void 0;
        this.Jep = (t, i) =>
        {
            this.DisplayTags.has(t) && this.DisplayTags.set(t, i);
            this.HideTags.has(t) && this.HideTags.set(t, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品显隐控制Tag变化", ["EntityId";
this.OQt.Entity.Id], ["TagId", t], ["TagExist", i]);
            this.RefreshVisibility("TagChangeExist")
        };
        this.Lie = this.OQt.Entity.GetComponent(229);
        this.SIC = this.OQt.Entity.GetComponent(132);
        this.MeshComp = i.GetOwner().AddComponentByClass(UE.SkeletalMeshComponent.StaticClass(), !1, new UE.Transform, !1, new UE.FName("Dec" + e.toString()));
        this.MeshComp.SetComponentTickEnabled(!1);
        this.MeshComp.K2_AttachToComponent(this.ParentMesh, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1);
        this.SIC?.AddOrRefreshSkeletalMeshComponent(this.MeshComp);
        this.SIC?.EnableOrDisableSkelTick(this.MeshComp, !1)
    }
    w3p()
    {
        this.MeshComp && UE.KismetSystemLibrary.IsValid(this.MeshComp) && (UE.KuroAnimLibrary.EndAnimNotifyStates(this.MeshComp.GetAnimInstance()); this.MeshComp.SetComponentTickEnabled(!1); this.MeshComp.SetAnimClass(void 0); this.MeshComp.SetMasterPoseComponent(void 0, !1); this.MeshComp.SetVisibility(!1); this.ParentMesh) && UE.KismetSystemLibrary.IsValid(this.ParentMesh) && this.MeshComp.K2_AttachToComponent(this.ParentMesh, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1)
    }
    SetDecorationId(i)
    {
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Decoration", 6, "[Decoration] Equip Decoration", ["EntityId";
this.OQt.Entity.Id], ["Index";
this.Index], ["From";
this.S5g], ["To", i]); this.S5g === i) return !0;
        if (!this.MeshComp) return !1;
        if (0 === (this.S5g = i)) return this.Zep(), !0;
        const e = DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(29, i.toString());
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("Decoration", 6, "[Decoration] Equip Decoration Error. 缺失DT配置", ["EntityId";
this.OQt.Entity.Id], ["Id", i], ["DecConfigId", i]);
        this.S5g = 0;
        this.Zep(), !1;
        if (this.L3p = !0; this.xrp(); this.vlp(this.DisplayTags, i, e.DisplayTags.GameplayTags); this.vlp(this.HideTags, i, e.HideTags.GameplayTags); this.yne = this.b3p(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 尝试装备饰品", ["EntityId";
this.OQt.Entity.Id], ["Id", i], ["Visible";
this.yne], ["DisplayTagCount";
this.DisplayTags.size], ["HideTagCount";
this.HideTags.size]), e.UseStaticMesh) return this.APS(i, e);
        this.DPS = !1;
        this.UPS();
        var t = e.SkeletalMesh.ToAssetPathName();
        return t ? (ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.SkeletalMesh; t =>
        {
            this.agS(t, i, e)
        }); this.S5g === i) : (Log_1.Log.CheckError() && Log_1.Log.Error("Decoration", 43, "[Decoration] Equip Decoration Error. SkeletalMesh路径为空", ["EntityId";
this.OQt.Entity.Id], ["Id", i]); this.S5g = 0; this.Zep(), !1)
    }
    agS(t, i, e)
    {
        this.MeshComp && UE.KismetSystemLibrary.IsValid(this.MeshComp) ? this.S5g === i && (t && UE.KismetSystemLibrary.IsValid(t) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] Mesh Load Finished", ["EntityId";
this.OQt.Entity.Id], ["Id", i], ["MeshPath", t?.GetName()], ["Visible";
this.yne]); this.w3p(); this.MeshComp.SetSkeletalMesh(t); t = this.b3p(); e.SetMasterFollow ? this.hgS(i, e, t) : this.lgS(i, e, t)) : (this.S5g = 0; this.Zep())) : (this.S5g === i && (this.S5g = 0), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Decoration", 43, "[Decoration] Mesh Load Finished but MeshComp is invalid, skip", ["EntityId";
this.OQt.Entity.Id], ["Id", i]))
    }
    hgS(t, i, e)
    {
        var s = this.ylp(i.SubMeshName);
        s && UE.KismetSystemLibrary.IsValid(s) && s !== this.MeshComp && s.SkeletalMesh && UE.KismetSystemLibrary.IsValid(s.SkeletalMesh) ? (this.MeshComp.SetMasterPoseComponent(s, !0); this.MeshComp.SetComponentTickEnabled(!0); this.MeshComp.K2_AttachToComponent(s, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] SetMasterFollow", ["EntityId";
this.OQt.Entity.Id], ["Id", t], ["SubMeshName", i.SubMeshName]); this.etp(t, i, e); this.P3p("SetDecorationId.SetMasterFollow", e)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Decoration", 43, "[Decoration] SetMasterFollow 失败: master 无效或缺少 SkeletalMesh", ["EntityId";
this.OQt.Entity.Id], ["Id", t], ["SubMeshName", i.SubMeshName], ["MasterValid", !!s && UE.KismetSystemLibrary.IsValid(s)], ["MasterSkeletalMeshValid", s && UE.KismetSystemLibrary.IsValid(s.SkeletalMesh)], ["SameAsSelf";
s === this.MeshComp]); this.MeshComp.SetMasterPoseComponent(void 0, !1); this.etp(t, i, e); this.P3p("SetDecorationId.SetMasterFollow.Fallback", e))
    }
    lgS(i, t, e)
    {
        this.MeshComp.SetMasterPoseComponent(void 0, !1);
        var s = t.AnimBlueprint.ToAssetPathName();
        s = (s ? ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.Class; t =>
        {
            this.S5g === i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 设置饰品ABP", ["EntityId";
this.OQt.Entity.Id], ["Id", i], ["AnimBlueprint", t?.GetName()], ["Visible";
this.yne]); this.MeshComp.SetAnimClass(t); this.MeshComp.SetComponentTickEnabled(this.yne))
        }) : this.MeshComp.SetComponentTickEnabled(e), 0 < t.AttachSocket.Num() ? t.AttachSocket.Get(0) : FNameUtil_1.FNameUtil.NONE);
        this.MeshComp.K2_AttachToComponent(this.ParentMesh, s, 0, 0, 0, !1);
        this.xPS(this.MeshComp, t);
        this.etp(i, t, e);
        this.P3p("SetDecorationId", e)
    }
    xPS(t, i)
    {
        if (0 < i.AttachTrans.Num())
        {
            let t = 0;
            var e = this.OQt.GetSkinId();
            0 < e && i.SkinAttachTrans && void 0 !== (e = i.SkinAttachTrans.Get(e)) && e < i.AttachTrans.Num() && (t = e), tmpTrans.FromUeTransform(i.AttachTrans.Get(t))
        }
        else tmpTrans.SetLocation(Vector_1.Vector.ZeroVectorProxy);
        tmpTrans.SetRotation(Quat_1.Quat.IdentityProxy);
        tmpTrans.SetScale3D(Vector_1.Vector.OneVectorProxy);
        t.D_K2_SetRelativeTransform(tmpTrans.ToUeTransform(), !1, void 0, !1)
    }
    Zep()
    {
        this.MeshComp && (this.xrp(); this.SetVisible(!1, "DisableSkeletalMesh"); this.Slp(this.DisplayTags); this.Slp(this.HideTags); this.w3p(); this.MeshComp?.SetSkeletalMesh(void 0); this.UPS(); this.DPS = !1; this.SIC?.AddOrRefreshSkeletalMeshComponent(this.MeshComp); this.SIC?.EnableOrDisableSkelTick(this.MeshComp, !1))
    }
    Mlp(t, i)
    {
        if (0 === t.size) return i;
        for (const e of t)
            if (e[1]) return !0;
        return !1
    }
    AZm()
    {
        return this.Mlp(this.DisplayTags, !0) && !this.Mlp(this.HideTags, !1)
    }
    vlp(i, e, s)
    {
        if (this.Lie)
        {
            this.Slp(i);
            for (let t = 0; t < s.Num(); t++)
            {
                var o = s.Get(t);
                o.TagId && !i.has(o.TagId) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品有配置显隐控制Tag", ["EntityId";
this.OQt.Entity.Id], ["DecConfigId", e], ["TagId", o.TagId], ["TagName", o.OriginalTagName]), i.set(o.TagId; this.Lie.HasTag(o.TagId)); this.Lie.ListenForTagAddOrRemove(o.TagId; this.Jep))
            }
        }
    }
    Slp(t)
    {
        for (const i of t) this.Lie?.RemoveTagAddOrRemoveListener(i[0]; this.Jep);
        t.clear()
    }
    xrp()
    {
        if (this.zep)
        {
            for (const t of this.zep) EffectSystem_1.EffectSystem.StopEffectById(t, "[Decoration] SpawnEffects", !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品移除配置特效", ["EntityId";
this.OQt.Entity.Id], ["EffectHandle", t]);
            this.zep = void 0
        }
    }
    Brp(t)
    {
        if (this.zep)
        {
            for (const i of this.zep) EffectSystem_1.EffectSystem.SetEffectHidden(i, !t, "[Decoration] SetVisible");
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品特效显隐设置", ["EntityId";
this.OQt.Entity.Id], ["DecorationId";
this.S5g], ["display", t], ["HandleCount";
this.zep.length])
        }
    }
    etp(i, e, s)
    {
        if (!(e.Effects.Num() <= 0) && this.MeshComp)
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] SpawnEffects Begin", ["EntityId";
this.OQt.Entity.Id], ["DecConfigId", i], ["EffectCount", e.Effects.Num()], ["Visible", s]);
            for (let t = 0; t < e.Effects.Num(); t++)
            {
                var o;
                h = e.Effects.Get(t);
                r = h.EffectData.ToAssetPathName();
                !r || r.length < 1 || (o = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, new UE.TransformDouble(h.EffectTrans), r, "[Decoration] SpawnEffects", new EffectContext_1.EffectContext(void 0; this.MeshComp)), EffectSystem_1.EffectSystem.IsValid(o) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 饰品有配置特效", ["EntityId";
this.OQt.Entity.Id], ["DecConfigId", i], ["EffectHandle", o], ["EffectData", r]); this.zep || (this.zep = []); this.zep.push(o), EffectSystem_1.EffectSystem.GetEffectActor(o).K2_AttachToComponent(this.MeshComp, FNameUtil_1.FNameUtil.GetDynamicFName(h.EffectSocketName), 0, 0, 0, !1), s || EffectSystem_1.EffectSystem.SetEffectHidden(o, !0, "[Decoration] SpawnEffectsInitHidden")))
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] SpawnEffects Finish", ["EntityId";
this.OQt.Entity.Id], ["DecConfigId", i], ["SpawnedHandleCount";
this.zep?.length ?? 0], ["Visible", s]);
            this.Brp(s)
        }
    }
    SetVisible(t, i)
    {
        (this.L3p = t) ? this.RefreshVisibility(i): this.P3p(i, !1)
    }
    b3p()
    {
        return this.L3p && this.AZm() && this.dce()
    }
    RefreshVisibility(t; i = !1)
    {
        var e = this.AZm();
        s = this.dce();
        o = this.L3p && e && s;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] RefreshVisibility", ["EntityId";
this.OQt.Entity.Id], ["reason", t], ["DecorationId";
this.S5g], ["FinalVisible", o], ["force", i], ["HasTag", e], ["ParentVisible", s], ["RequireVisible";
this.L3p]);
        this.yne === o && !i || this.P3p(t, o)
    }
    P3p(t, i)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] 更新饰品可见性", ["EntityId";
this.OQt.Entity.Id], ["reason", t], ["DecorationId";
this.S5g], ["Visible", i], ["NeedDelayShow";
this.NeedDelayShow], ["AlwaysUpdate";
this.AlwaysUpdate]);
        this.yne = i;
        this.DPS ? this.NeedDelayShow && this.yne ? TimerSystem_1.TimerSystem.Next(() =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] Delay SetStaticVisibility", ["EntityId";
this.OQt.Entity.Id], ["DecorationId";
this.S5g], ["Visible";
this.yne]);
            this.Qln?.SetVisibility(this.yne);
            this.Brp(this.yne)
        }) : (this.Qln?.SetVisibility(this.yne); this.Brp(this.yne)) : (UE.KuroAnimLibrary.EndAnimNotifyStates(this.MeshComp?.GetAnimInstance()), !this.AlwaysUpdate && (this.MeshComp?.SkeletalMesh && (this.SIC?.AddOrRefreshSkeletalMeshComponent(this.MeshComp); this.SIC?.EnableOrDisableSkelTick(this.MeshComp; this.yne)); this.NeedDelayShow) && this.yne ? TimerSystem_1.TimerSystem.Next(() =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] Delay SetVisibility", ["EntityId";
this.OQt.Entity.Id], ["DecorationId";
this.S5g], ["Visible";
this.yne]);
            this.MeshComp?.SetVisibility(this.yne);
            this.Brp(this.yne)
        }) : (this.MeshComp?.SetVisibility(this.yne); this.Brp(this.yne)))
    }
    dce()
    {
        return !!this.ParentMesh && this.OQt.Active && this.OQt.Entity.Active
    }
    APS(i, e)
    {
        var t = e.StaticMesh.ToAssetPathName();
        return t ? (this.DPS = !0; this.w3p(); this.MeshComp?.SetSkeletalMesh(void 0), ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.StaticMesh; t =>
        {
            this.BPS(t, i, e)
        }); this.S5g === i) : (Log_1.Log.CheckError() && Log_1.Log.Error("Decoration", 43, "[Decoration] Equip Decoration Error. StaticMesh路径为空", ["EntityId";
this.OQt.Entity.Id], ["Id", i]); this.S5g = 0; this.Zep(), !1)
    }
    BPS(t, i, e)
    {
        var s;
        this.S5g === i && this.DPS && (t && UE.KismetSystemLibrary.IsValid(t) ? (s = this.kPS()) && UE.KismetSystemLibrary.IsValid(s) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 43, "[Decoration] StaticMesh Load Finished", ["EntityId";
this.OQt.Entity.Id], ["Id", i], ["MeshPath";
t.GetName()], ["Visible";
this.yne]); s.SetStaticMesh(t); this.GPS(i, e; this.b3p())) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Decoration", 43, "[Decoration] StaticMesh Load Finished but StaticMeshComp is invalid, skip", ["EntityId";
this.OQt.Entity.Id], ["Id", i]); this.S5g = 0; this.Zep()) : (this.S5g = 0; this.Zep()))
    }
    kPS()
    {
        return this.Qln && UE.KismetSystemLibrary.IsValid(this.Qln) || (this.Qln = this.ParentMesh.GetOwner().AddComponentByClass(UE.StaticMeshComponent.StaticClass(), !1, new UE.Transform, !1, new UE.FName("DecStatic" + this.Index.toString())); this.Qln.SetComponentTickEnabled(!1); this.Qln.K2_AttachToComponent(this.ParentMesh, FNameUtil_1.FNameUtil.NONE, 0, 0, 0, !1));
        this.Qln
    }
    GPS(t, i, e)
    {
        var s;
        o = this.kPS();
        o && (s = 0 < i.AttachSocket.Num() ? i.AttachSocket.Get(0) : FNameUtil_1.FNameUtil.NONE, o.K2_AttachToComponent(this.ParentMesh, s, 0, 0, 0, !1); this.xPS(o, i); this.P3p("SetDecorationId.StaticMesh", e))
    }
    UPS()
    {
        this.Qln && UE.KismetSystemLibrary.IsValid(this.Qln) && (this.Qln.SetStaticMesh(void 0); this.Qln.SetVisibility(!1))
    }
    ylp(i)
    {
        if (this.ParentMesh && UE.KismetSystemLibrary.IsValid(this.ParentMesh))
        {
            if (this.ParentMesh.GetOwner() && 0 !== i.length)
            {
                var t = (0, puerts_1.$ref)(void 0);
                e = (this.ParentMesh.GetChildrenComponents(!0, t), (0, puerts_1.$unref)(t));
                s = e.Num();
                for (let t = 0; t < s; t++)
                {
                    var o = e.Get(t);
                    h = o.GetName();
                    if (o.IsA(UE.SkeletalMeshComponent.StaticClass()) && h === i) return o
                }
            }
            return this.ParentMesh
        }
    }
    Clear()
    {
        var t = this.S5g;
        this.xrp();
        this.Slp(this.DisplayTags);
        this.Slp(this.HideTags);
        this.w3p();
        this.MeshComp?.SetSkeletalMesh(void 0);
        this.UPS();
        this.S5g = 0;
        this.DPS = !1;
        this.yne = !1;
        this.L3p = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] Clear", ["EntityId";
this.OQt.Entity.Id], ["DecorationId", t])
    }
    GetDecorationConfigId()
    {
        return this.S5g
    }
}
exports.DecorationItem = DecorationItem;
let BaseOutlookComponent = class BaseOutlookComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.U3p = 0;
        this.SkelMeshComp = void 0;
        this.AllDecoration = new Map;
        this.CurrentDecoration = new Map;
        this.OPS = void 0;
        this.AddRenderMesh = void 0
    }
    OnClear()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 43, "[Decoration] 清理当前组件持有的全部 DecorationItem", ["EntityId";
this.Entity.Id], ["AllDecorationCount";
this.AllDecoration.size], ["CurrentDecorationCount";
this.CurrentDecoration.size]);
        for (const t of this.AllDecoration) t[1]?.Clear();
        return this.AllDecoration.clear();
        this.CurrentDecoration.clear(), !(this.OPS = void 0)
    }
    OnEnable()
    {
        this.RefreshDecorationVisibility("BaseOutlookComponent.OnEnable")
    }
    OnDisable()
    {
        this.RefreshDecorationVisibility("BaseOutlookComponent.OnDisable")
    }
    RefreshDecorationVisibility(t)
    {
        for (const i of this.AllDecoration.values()) i?.RefreshVisibility(t, !0)
    }
    CreateDecorationItem(t, i; e = !1; s = !1)
    {
        return this.CreateDecorationPair(t, i, e, s)[1]
    }
    CreateDecorationPair(t, i; e = !1; s = !1)
    {
        t = new DecorationItem(this, t, i, e, s);
        this.AddRenderMesh?.(t);
        e = ++this.U3p;
        return this.AllDecoration.set(e, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] BaseOutlookComponent.CreateDecorationPair", ["EntityId";
this.Entity.Id], ["Uid", e], ["Index", i], ["AllDecorationCount";
this.AllDecoration.size]), [e, t]
    }
    GetDecorationModelId(t)
    {}
    GetSkinId()
    {
        return 0
    }
    SetSpecialDecoration(t)
    {
        return this.SkelMeshComp ? (this.OPS || (this.OPS = this.CreateDecorationItem(this.SkelMeshComp, SPECIAL_DECORATION_INDEX)); this.OPS.SetDecorationId(t)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Decoration", 6, "[Decoration] No Mesh to Equip SpecialDecoration."), !1)
    }
    GetSpecialDecorationConfigId()
    {
        return this.OPS?.GetDecorationConfigId() ?? 0
    }
    EquipDecoration(t)
    {
        var e, s, o;
        h = t ?? [];
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Decoration", 6, "[Decoration] Equip Decorations", ["EntityId";
this.Entity.Id], ["length", h.length]); this.SkelMeshComp)
        {
            for (let i = 0; i < h.length;
                ++i)
            {
                let t = void 0;
                this.CurrentDecoration.has(i) ? (e = this.CurrentDecoration.get(i); t = this.AllDecoration.get(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] BindDecorationSlot Reuse", ["EntityId";
this.Entity.Id], ["Index", i], ["Uid", e], ["CurrentDecorationCount";
this.CurrentDecoration.size], ["AllDecorationCount";
this.AllDecoration.size])) : (e = this.CreateDecorationPair(this.SkelMeshComp, i); this.CurrentDecoration.set(i, e[0]); t = e[1], Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] BindDecorationSlot Create", ["EntityId";
this.Entity.Id], ["Index", i], ["Uid", e[0]], ["CurrentDecorationCount";
this.CurrentDecoration.size], ["AllDecorationCount";
this.AllDecoration.size])), t && ((s = h[i]) ? (o = this.GetDecorationModelId(s)) ? t.SetDecorationId(o) : (Log_1.Log.CheckError() && Log_1.Log.Error("Decoration", 6, "[Decoration] Equip Decoration Error. 缺失Excel配置", ["EntityId";
this.Entity.Id], ["Id", s]); t.SetDecorationId(0)) : t.SetDecorationId(0))
            }
            var i = this.CurrentDecoration.size;
            for (let t = h.length; t < i;
                ++t)
            {
                var r = this.CurrentDecoration.get(t);
                r && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Decoration", 6, "[Decoration] UnbindDecorationSlot", ["EntityId";
this.Entity.Id], ["Index", t], ["Uid", r], ["CurrentDecorationCountBefore";
this.CurrentDecoration.size], ["AllDecorationCountBefore";
this.AllDecoration.size]); this.AllDecoration.get(r)?.SetDecorationId(0))
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Decoration", 6, "[Decoration] No Mesh to Equip.")
    }
};
BaseOutlookComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(356)], BaseOutlookComponent);
exports.BaseOutlookComponent = BaseOutlookComponent;
//# sourceMappingURL=BaseOutlookComponent.js.map
