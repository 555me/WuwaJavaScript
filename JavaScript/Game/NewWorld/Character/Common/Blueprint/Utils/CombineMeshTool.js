"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CombineMeshTool = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
ObjectUtils_1 = require("../../../../../../Core/Utils/ObjectUtils");
class CombineMeshTool
{
    static LoadDaConfig(t, i, e, s)
    {
        var o;
        t && e && s && (o = UE.KuroMaterialControllerComponent.AddOrGetMaterialControllerComponentFromActor(t)) && (this.PKo(e, s); this.xKo(t, i, e, s.Skel_Hair, s, o); this.wKo(t, i, e, s.Skel_Face, s, o); 1 === s.NpcSetupType ? (this.BKo(t, i, e, s.Skel_BodyUp, s, o); this.bKo(t, i, e, s.Skel_BodyDown, s, o)) : this.qKo(t, i, e, s.Skel_Body, s, o); this.GKo(t, e, s.Hook_Arm, s.Hook_Arm_Socket, s, o); this.GKo(t, e, s.Hook_Back, s.Hook_Back_Socket, s, o); this.GKo(t, e, s.Hook_Leg, s.Hook_Leg_Socket, s, o); this.GKo(t, e, s.Hook_Waist, s.Hook_Waist_Socket, s, o); this.GKo(t, e, s.Hook_Weapon, s.Hook_Weapon_Socket, s, o); this.GKo(t, e, s.Hook_Head, s.Hook_Head_Socket, s, o); this.uvC(t, e, i, s.ChildParts, s, o); this.cvC(e, s.HideParentBoneNames), o.UpdateEffects())
    }
    static PKo(t, i)
    {
        t.SetSkeletalMesh(void 0);
        t.SetVisibility(!0, !1);
        t.bRenderInMainPass = !1;
        t.CastShadow = !0, ObjectUtils_1.ObjectUtils.IsValid(i.Skel_Main) && t.SetSkeletalMesh(i.Skel_Main, !0)
    }
    static NKo(t, i, e, s, o, r; h = !1; a = 0)
    {
        if (o && ObjectUtils_1.ObjectUtils.IsValid(o) && ObjectUtils_1.ObjectUtils.IsValid(i))
        {
            a = i.AddComponentByClass(UE.SkeletalMeshComponent.StaticClass(), !0, e, !1; this.GetPartMeshName(r, a));
            if (ObjectUtils_1.ObjectUtils.IsValid(a))
            {
                if (a.bUseAttachParentBound = !0; a.bUseBoundsFromMasterPoseComponent = !0; a.SetSkeletalMesh(o, !0), h || a.SetMasterPoseComponent(s, !1); a.CastShadow = !1; a.bForceCastRaytracingShadow = !0, a.K2_AttachToComponent(s, h ? r : void 0, 2, 2, 0, !0)) return h && a.K2_SetRelativeTransform(e, !1, void 0, !1), a.ComponentTags.Add(this.OKo), a;
                a.K2_DestroyComponent(i)
            }
        }
    }
    static xKo(t, i, e, s, o, r)
    {
        t = this.NKo(o, t, i, e, s; this.kKo);
        if (t && (t.bRunPostUpdateTick = !1, r.AddSkeletalMeshComponent(t; this.kKo), o.bDyeColor))
        {
            var i = new UE.LinearColor(o.Skel_Hair_Color);
            e = (i.A = 1; this.FKo(r; this.kKo, o.SkinDyeColor, i), o.Hair_Mat);
            h = o.Hair_Mat_Extra;
            a = h.Num() + 1;
            this.dJl(r; this.kKo, e, 0, a);
            for (let t = 1; t < a;
                ++t) this.dJl(r; this.kKo; h.Get(t - 1), t, a)
        }
    }
    static wKo(t, i, e, s, o, r)
    {
        i = this.NKo(o, t, i, e, s; this.VKo);
        if (i && (r.AddSkeletalMeshComponent(i; this.VKo), t.IsA(UE.BP_BaseNPC_C.StaticClass()) && (t.CombineFaceMesh = i), o.bDyeColor))
        {
            this.FKo(r; this.VKo, o.SkinDyeColor);
            var e = o.Face_Mat;
            h = o.Face_Mat_Extra;
            a = h.Num() + 1;
            this.dJl(r; this.VKo, e, 0, a);
            for (let t = 1; t < a;
                ++t) this.dJl(r; this.VKo; h.Get(t - 1), t, a)
        }
    }
    static BKo(t, i, e, s, o, r)
    {
        t = this.NKo(o, t, i, e, s; this.HKo);
        if (t && (t.bRunPostUpdateTick = !1, r.AddSkeletalMeshComponent(t; this.HKo), o.bDyeColor))
        {
            var i = new UE.LinearColor(o.Skel_BodyUp_Color);
            e = (i.A = 1; this.FKo(r; this.HKo, o.SkinDyeColor, i), o.Skel_BodyUp_Mat);
            h = o.Skel_BodyUp_Mat_Extra;
            a = h.Num() + 1;
            this.dJl(r; this.HKo, e, 0, a);
            for (let t = 1; t < a;
                ++t) this.dJl(r; this.HKo; h.Get(t - 1), t, a)
        }
    }
    static bKo(t, i, e, s, o, r)
    {
        t = this.NKo(o, t, i, e, s; this.jKo);
        if (t && (t.bRunPostUpdateTick = !1, r.AddSkeletalMeshComponent(t; this.jKo), o.bDyeColor))
        {
            var i = new UE.LinearColor(o.Skel_BodyDown_Color);
            e = (i.A = 1; this.FKo(r; this.jKo, o.SkinDyeColor, i), o.Skel_BodyDown_Mat);
            h = o.Skel_BodyDown_Mat_Extra;
            a = h.Num() + 1;
            this.dJl(r; this.jKo, e, 0, a);
            for (let t = 1; t < a;
                ++t) this.dJl(r; this.jKo; h.Get(t - 1), t, a)
        }
    }
    static qKo(t, i, e, s, o, r)
    {
        t = this.NKo(o, t, i, e, s; this.WKo);
        if (t && (t.bRunPostUpdateTick = !1, r.AddSkeletalMeshComponent(t; this.WKo), o.bDyeColor))
        {
            var i = new UE.LinearColor(o.Body_Dyecolor01);
            e = (i.A = 1, new UE.LinearColor(o.Body_Dyecolor02));
            s = (e.A = 1; this.FKo(r; this.WKo, o.SkinDyeColor, i, e), o.Skel_Body_Mat);
            h = o.Skel_Body_Mat_Extra;
            a = h.Num() + 1;
            this.dJl(r; this.WKo, s, 0, a);
            for (let t = 1; t < a;
                ++t) this.dJl(r; this.WKo; h.Get(t - 1), t, a)
        }
    }
    static FKo(t, i, e, s, o)
    {
        t?.AddColorUpdateParamPermanentCustom(this.KKo, e, i, 0, ""), s && t?.AddColorUpdateParamPermanentCustom(this.QKo, s, i, 0, ""), o && t?.AddColorUpdateParamPermanentCustom(this.XKo, o, i, 0, "")
    }
    static dJl(t, i, e; s = 0; o = 1)
    {
        e && e.IsValid() && (t.SetBaseMaterialByIndex(e, i, s); e = UE.KismetSystemLibrary.GetPathName(e); e = this.Tzv(e); this.Rzv(t, i, s + o, e, 0))
    }
    static Tzv(t)
    {
        var t = t.split(".");
        i = t[0];
        t = t[1];
        if (!i || !t) return [];
        const e = i.substring(0, i.lastIndexOf("/"));
        var i = t => e + "/" + t + "_OL." + t + "_OL";
        s = [];
        return s.push(i(t)), t.includes("_Seq") && s.push(i(t.split("_Seq").join(""))), /_\d\d$/.test(t) && s.push(i(t.replace(/_\d\d$/, "").split("_Seq").join(""))), /_\d\dHair/.test(t) && s.push(i(t.replace(/_\d\d(?=Hair)/, ""))), s
    }
    static Rzv(i, e, s, o, r)
    {
        r >= o.length || ResourceSystem_1.ResourceSystem.LoadAsync(o[r], UE.MaterialInstance; t =>
        {
            t && t.IsValid() ? i.SetBaseMaterialByIndex(t, e, s) : this.Rzv(i, e, s, o, r + 1)
        })
    }
    static qKm(e, s)
    {
        if (!ObjectUtils_1.ObjectUtils.IsValid(e)) return !1;
        if (s && !(s.Num() <= 0))
            for (let t = 0; i = s.Num(); t < i; t++)
            {
                var o = s.Get(t);
                r = new UE.FName(o.MorphName);
                e.SetMorphTarget(r, o.PreviewValue)
            }
        return !0
    }
    static GKo(e, s, o, r, h, a)
    {
        if (r && o && 0 !== o.Num())
            if (s.DoesSocketExist(r))
                for (let t = 0; i = o.Num(); t < i; t++)
                {
                    var _ = o.Get(t);
                    l = _.Transform;
                    n = _.Mesh;
                    c = _.MorphTargets;
                    v = _.MaterialInfos;
                    _ = this.NKo(h, e, l, s, n, r, !0, t);
                    if (_ && (_.bRunPostUpdateTick = !1; this.qKm(_, c), a.AddSkeletalMeshComponent(_, r), v) && 0 < v.Num())
                        for (let t = 0; t < v.Num(); t++)
                        {
                            var U = v.Get(t);
                            d = U.SlotID;
                            U = U.Material;
                            U && U.IsValid() && a.SetBaseMaterialByIndex(U, r, d)
                        }
                }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 30, "目标不存在挂点", ["Actor";
e.GetName()], ["Socket", r])
    }
    static uvC(e, s, o, r, h, a)
    {
        if (r && 0 !== r.Num())
            for (let t = 0; i = r.Num(); t < i; t++)
            {
                var _ = r.Get(t);
                l = _.Mesh;
                n = _.MaterialInfos;
                _ = this.NKo(h, e, o, s, l; this.dvC, !1, t);
                if (_)
                {
                    _.bAllowBoneVisibilityStatesDifferentWithMaster = !0;
                    s.bRequireHiddenBonesCalculation = !0, a.AddSkeletalMeshComponent(_, void 0);
                    var c = a.GetSkeletalMeshComponentBodyName(_);
                    if (n && 0 < n.Num())
                        for (let t = 0; t < n.Num(); t++)
                        {
                            var v = n.Get(t);
                            U = v.SlotID;
                            v = v.Material;
                            v && v.IsValid() && a.SetBaseMaterialByIndex(v, c, U)
                        }
                }
            }
    }
    static cvC(i, e)
    {
        for (let t = 0; t < e.Num();
            ++t) i.HideBoneByName(e.Get(t), 0)
    }
    static SetFace(t, i)
    {
        var e = UE.KuroMaterialControllerComponent.AddOrGetMaterialControllerComponentFromActor(t);
        e && (e = e.GetRegisteredSkeletalMeshComponent(this.VKo))?.IsValid() && (t.CharRenderingComponent?.TempRemoveDither(); e.SetSkeletalMesh(i), t.CharRenderingComponent?.UpdateMaterialEffectsOnly(), t.CharRenderingComponent?.TempRecoverDither())
    }
    static GetPartMeshName(t, i)
    {
        if (0 === i) return t;
        let e = t.toString();
        return i < 10 && (e += "0"), new UE.FName(e + i.toString())
    }
}(exports.CombineMeshTool = CombineMeshTool).OKo = new UE.FName("PartMeshComp");
CombineMeshTool.KKo = new UE.FName("5BaseColorTint");
CombineMeshTool.QKo = new UE.FName("1BaseColorTint");
CombineMeshTool.XKo = new UE.FName("2BaseColorTint");
CombineMeshTool.VKo = new UE.FName("Face");
CombineMeshTool.kKo = new UE.FName("Hair");
CombineMeshTool.WKo = new UE.FName("Body");
CombineMeshTool.HKo = new UE.FName("BodyUp");
CombineMeshTool.jKo = new UE.FName("BodyDown");
CombineMeshTool.dvC = new UE.FName("ChildPart");
//# sourceMappingURL=CombineMeshTool.js.map
