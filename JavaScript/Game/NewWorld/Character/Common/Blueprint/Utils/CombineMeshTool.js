"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CombineMeshTool = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
ObjectUtils_1 = require("../../../../../../Core/Utils/ObjectUtils");
class CombineMeshTool
{
    static LoadDaConfig(t, i, e, s)
    {
        var o;
        t && e && s && (o = UE.KuroMaterialControllerComponent.AddOrGetMaterialControllerComponentFromActor(t)) && (this.PKo(e, s); this.xKo(t, i, e, s.Skel_Hair, s, o); this.wKo(t, i, e, s.Skel_Face, s, o); 1 === s.NpcSetupType ? (this.BKo(t, i, e, s.Skel_BodyUp, s, o); this.bKo(t, i, e, s.Skel_BodyDown, s, o)) : this.qKo(t, i, e, s.Skel_Body, s, o); this.GKo(t, e, s.Hook_Arm, s.Hook_Arm_Socket, s, o); this.GKo(t, e, s.Hook_Arm_L, s.Hook_Arm_L_Socket, s, o); this.GKo(t, e, s.Hook_Back, s.Hook_Back_Socket, s, o); this.GKo(t, e, s.Hook_Calf, s.Hook_Calf_Socket, s, o); this.GKo(t, e, s.Hook_Calf_L, s.Hook_Calf_L_Socket, s, o); this.GKo(t, e, s.Hook_Fore, s.Hook_Fore_Socket, s, o); this.GKo(t, e, s.Hook_Fore_L, s.Hook_Fore_L_Socket, s, o); this.GKo(t, e, s.Hook_Leg, s.Hook_Leg_Socket, s, o); this.GKo(t, e, s.Hook_Leg_L, s.Hook_Leg_L_Socket, s, o); this.GKo(t, e, s.Hook_Waist, s.Hook_Waist_Socket, s, o); this.GKo(t, e, s.Hook_Weapon, s.Hook_Weapon_Socket, s, o); this.GKo(t, e, s.Hook_Head, s.Hook_Head_Socket, s, o); this.uvC(t, e, i, s.ChildParts, s, o); this.cvC(e, s.HideParentBoneNames), o.UpdateEffects())
    }
    static PKo(t, i)
    {
        t.SetSkeletalMesh(void 0);
        t.SetVisibility(!0, !1);
        t.bRenderInMainPass = !1;
        t.CastShadow = !0, ObjectUtils_1.ObjectUtils.IsValid(i.Skel_Main) && t.SetSkeletalMesh(i.Skel_Main, !0)
    }
    static NKo(t, i, e, s, o, h; r = !1; a = 0)
    {
        if (o && ObjectUtils_1.ObjectUtils.IsValid(o) && ObjectUtils_1.ObjectUtils.IsValid(i))
        {
            a = i.AddComponentByClass(UE.SkeletalMeshComponent.StaticClass(), !0, e, !1; this.GetPartMeshName(h, a));
            if (ObjectUtils_1.ObjectUtils.IsValid(a))
            {
                if (a.bUseAttachParentBound = !0; a.bUseBoundsFromMasterPoseComponent = !0; a.SetSkeletalMesh(o, !0), r || a.SetMasterPoseComponent(s, !1); a.CastShadow = !1; a.bForceCastRaytracingShadow = !0, a.K2_AttachToComponent(s, r ? h : void 0, 2, 2, 0, !0)) return r && a.K2_SetRelativeTransform(e, !1, void 0, !1), a.ComponentTags.Add(this.OKo), a;
                a.K2_DestroyComponent(i)
            }
        }
    }
    static xKo(t, i, e, s, o, h)
    {
        t = this.NKo(o, t, i, e, s; this.kKo);
        if (t && (t.bRunPostUpdateTick = !1, h.AddSkeletalMeshComponent(t; this.kKo), o.bDyeColor))
        {
            var i = new UE.LinearColor(o.Skel_Hair_Color);
            e = (i.A = 1; this.FKo(h; this.kKo, o.SkinDyeColor, i), o.Hair_Mat);
            r = o.Hair_Mat_Extra;
            a = r.Num() + 1;
            l = o.ReferencedOulineMaterials;
            this.dJl(h; this.kKo, e, 0, a, l);
            for (let t = 1; t < a;
                ++t) this.dJl(h; this.kKo; r.Get(t - 1), t, a, l)
        }
    }
    static wKo(t, i, e, s, o, h)
    {
        i = this.NKo(o, t, i, e, s; this.VKo);
        if (i && (h.AddSkeletalMeshComponent(i; this.VKo), t.IsA(UE.BP_BaseNPC_C.StaticClass()) && (t.CombineFaceMesh = i), o.bDyeColor))
        {
            this.FKo(h; this.VKo, o.SkinDyeColor);
            var e = o.Face_Mat;
            r = o.Face_Mat_Extra;
            a = r.Num() + 1;
            l = o.ReferencedOulineMaterials;
            this.dJl(h; this.VKo, e, 0, a, l);
            for (let t = 1; t < a;
                ++t) this.dJl(h; this.VKo; r.Get(t - 1), t, a, l)
        }
    }
    static BKo(t, i, e, s, o, h)
    {
        t = this.NKo(o, t, i, e, s; this.HKo);
        if (t && (t.bRunPostUpdateTick = !1, h.AddSkeletalMeshComponent(t; this.HKo), o.bDyeColor))
        {
            var i = new UE.LinearColor(o.Skel_BodyUp_Color);
            e = (i.A = 1; this.FKo(h; this.HKo, o.SkinDyeColor, i), o.Skel_BodyUp_Mat);
            r = o.Skel_BodyUp_Mat_Extra;
            a = r.Num() + 1;
            l = o.ReferencedOulineMaterials;
            this.dJl(h; this.HKo, e, 0, a, l);
            for (let t = 1; t < a;
                ++t) this.dJl(h; this.HKo; r.Get(t - 1), t, a, l)
        }
    }
    static bKo(t, i, e, s, o, h)
    {
        t = this.NKo(o, t, i, e, s; this.jKo);
        if (t && (t.bRunPostUpdateTick = !1, h.AddSkeletalMeshComponent(t; this.jKo), o.bDyeColor))
        {
            var i = new UE.LinearColor(o.Skel_BodyDown_Color);
            e = (i.A = 1; this.FKo(h; this.jKo, o.SkinDyeColor, i), o.Skel_BodyDown_Mat);
            r = o.Skel_BodyDown_Mat_Extra;
            a = r.Num() + 1;
            l = o.ReferencedOulineMaterials;
            this.dJl(h; this.jKo, e, 0, a, l);
            for (let t = 1; t < a;
                ++t) this.dJl(h; this.jKo; r.Get(t - 1), t, a, l)
        }
    }
    static qKo(t, i, e, s, o, h)
    {
        t = this.NKo(o, t, i, e, s; this.WKo);
        if (t && (t.bRunPostUpdateTick = !1, h.AddSkeletalMeshComponent(t; this.WKo), o.bDyeColor))
        {
            var i = new UE.LinearColor(o.Body_Dyecolor01);
            e = (i.A = 1, new UE.LinearColor(o.Body_Dyecolor02));
            s = (e.A = 1; this.FKo(h; this.WKo, o.SkinDyeColor, i, e), o.Skel_Body_Mat);
            r = o.Skel_Body_Mat_Extra;
            a = r.Num() + 1;
            l = o.ReferencedOulineMaterials;
            this.dJl(h; this.WKo, s, 0, a, l);
            for (let t = 1; t < a;
                ++t) this.dJl(h; this.WKo; r.Get(t - 1), t, a, l)
        }
    }
    static FKo(t, i, e, s, o)
    {
        t?.AddColorUpdateParamPermanentCustom(this.KKo, e, i, 0, ""), s && t?.AddColorUpdateParamPermanentCustom(this.QKo, s, i, 0, ""), o && t?.AddColorUpdateParamPermanentCustom(this.XKo, o, i, 0, "")
    }
    static dJl(t, i, e; s = 0; o = 1, h)
    {
        e && e.IsValid() && (t.SetBaseMaterialByIndex(e, i, s); e = UE.KismetSystemLibrary.GetPathName(e); e = this.Fpy(e); this.ZJy(t, i, s + o, e, h))
    }
    static Fpy(t)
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
    static ZJy(e, s, o, t, h)
    {
        if (h && 0 !== h.Num())
        {
            for (const a of t)
                for (let t = 0; i = h.Num(); t < i; t++)
                {
                    var r = h.Get(t);
                    if (r && r.IsValid() && UE.KismetSystemLibrary.GetPathName(r) === a) return void e.SetBaseMaterialByIndex(r, s, o)
                }
            t = h.Get(0);
            t && t.IsValid() && e.SetBaseMaterialByIndex(t, s, o)
        }
    }
    static qKm(e, s)
    {
        if (!ObjectUtils_1.ObjectUtils.IsValid(e)) return !1;
        if (s && !(s.Num() <= 0))
            for (let t = 0; i = s.Num(); t < i; t++)
            {
                var o = s.Get(t);
                h = new UE.FName(o.MorphName);
                e.SetMorphTarget(h, o.PreviewValue)
            }
        return !0
    }
    static GKo(e, s, o, h, r, a)
    {
        if (h && o && 0 !== o.Num())
            if (s.DoesSocketExist(h))
                for (let t = 0; i = o.Num(); t < i; t++)
                {
                    var l = o.Get(t);
                    n = l.Transform;
                    _ = l.Mesh;
                    v = l.MorphTargets;
                    c = l.MaterialInfos;
                    l = this.NKo(r, e, n, s, _, h, !0, t);
                    if (l && (l.bRunPostUpdateTick = !1; this.qKm(l, v), a.AddSkeletalMeshComponent(l, h), c) && 0 < c.Num())
                        for (let t = 0; t < c.Num(); t++)
                        {
                            var f = c.Get(t);
                            U = f.SlotID;
                            f = f.Material;
                            f && f.IsValid() && a.SetBaseMaterialByIndex(f, h, U)
                        }
                }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 30, "目标不存在挂点", ["Actor";
e.GetName()], ["Socket", h])
    }
    static uvC(e, s, o, h, r, a)
    {
        if (h && 0 !== h.Num())
            for (let t = 0; i = h.Num(); t < i; t++)
            {
                var l = h.Get(t);
                n = l.Mesh;
                _ = l.MaterialInfos;
                l = this.NKo(r, e, o, s, n; this.dvC, !1, t);
                if (l)
                {
                    l.bAllowBoneVisibilityStatesDifferentWithMaster = !0;
                    s.bRequireHiddenBonesCalculation = !0, a.AddSkeletalMeshComponent(l, void 0);
                    var v = a.GetSkeletalMeshComponentBodyName(l);
                    if (_ && 0 < _.Num())
                        for (let t = 0; t < _.Num(); t++)
                        {
                            var c = _.Get(t);
                            f = c.SlotID;
                            c = c.Material;
                            c && c.IsValid() && a.SetBaseMaterialByIndex(c, v, f)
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
