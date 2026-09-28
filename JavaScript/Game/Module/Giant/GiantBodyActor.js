"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantBodyActor = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
GiantConfig_1 = require("./GiantConfig");
class GiantBodyActor
{
    static Spawn(i)
    {
        const r = GiantConfig_1.GiantConfig.GetGiantBodyActorClassPath();
        void 0 !== r && ResourceSystem_1.ResourceSystem.LoadTypeAsync("ABP_GhostTitan_C", () =>
        {
            ResourceSystem_1.ResourceSystem.LoadAsync(r, UE.Class; t =>
            {
                var o;
                t ? (o = GiantConfig_1.GiantConfig.GetGiantBodyTransform() ?? MathUtils_1.MathUtils.DefaultTransformDouble, (t = ActorSystem_1.ActorSystem.Get(t, o))?.IsValid() && (t.D_SetActorScale3D(o.GetScale3D()); GiantBodyActor.OC = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantBodyActor] 巨人Transform", ["transform", o]), i?.())) : Log_1.Log.CheckError() && Log_1.Log.Error("Giant", 19, "[GiantBodyActor] 巨人本体蓝图类加载失败", ["path", r])
            })
        })
    }
    static SetBodyVisible(t)
    {
        var o = GiantBodyActor.OC;
        o?.IsValid() && o.SetActorHiddenInGame(!t)
    }
    static Destroy()
    {
        GiantBodyActor.LDy();
        GiantBodyActor.viS = void 0, GiantBodyActor.OC?.IsValid() && ActorSystem_1.ActorSystem.Put("GiantBodyActor.Destroy", GiantBodyActor.OC);
        GiantBodyActor.OC = void 0
    }
    static IsSpawned()
    {
        return !0 === GiantBodyActor.OC?.IsValid()
    }
    static GetActor()
    {
        return GiantBodyActor.OC
    }
    static SetCurrentIdleAnimKey(t)
    {
        var o = GiantBodyActor.yiS();
        void 0 !== o && (o.CurrentIdleType = FNameUtil_1.FNameUtil.GetDynamicFName(t))
    }
    static SetRestVariantIsA(t)
    {
        var o = GiantBodyActor.yiS();
        void 0 !== o && (o.RestVariantIsA = t)
    }
    static SetSightTargetDirect(t, o, i)
    {
        var r;
        a = GiantBodyActor.yiS();
        void 0 !== a && ((r = GiantBodyActor.SiS).X = t; r.Y = o; r.Z = i; a.SightTargetDirect = r)
    }
    static SetSightPlayingSpecial(t)
    {
        var o = GiantBodyActor.yiS();
        void 0 !== o && (o.IsPlayingSpecial = t)
    }
    static async PlayMontage(t)
    {
        if (!t) return {
            IsHoldAtEnd: !1,
            BlendOut: Promise.resolve()
        };
        const o = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.AnimMontage; t =>
        {
            o.SetResult(t ?? void 0)
        });
        var i = await o.Promise;
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("Giant", 19, "[GiantBodyActor] AnimMontage 加载失败", ["path", t]),
        {
            IsHoldAtEnd: !1,
            BlendOut: Promise.resolve()
        };
        t = GiantBodyActor.Suo();
        if (void 0 === t) return {
            IsHoldAtEnd: !1,
            BlendOut: Promise.resolve()
        };
        GiantBodyActor.LDy();
        var r = !(GiantBodyActor.sj_ = i).bEnableAutoBlendOut;
        const a = new CustomPromise_1.CustomPromise;
        return r || (GiantBodyActor.bDy = () =>
        {
            a.SetResult(void 0)
        }, t.OnMontageBlendingOut.Add(GiantBodyActor.im0)), t.Montage_Play(i, 1),
        {
            IsHoldAtEnd: r,
            BlendOut: a.Promise
        }
    }
    static StopCurrentMontage()
    {
        var t = GiantBodyActor.Suo();
        o = GiantBodyActor.sj_;
        void 0 !== t && void 0 !== o && t.Montage_Stop(.25, o)
    }
    static LDy()
    {
        var t = GiantBodyActor.Suo();
        void 0 !== t && t.OnMontageBlendingOut.Remove(GiantBodyActor.im0);
        GiantBodyActor.sj_ = void 0;
        GiantBodyActor.bDy = void 0
    }
    static yiS()
    {
        var t = GiantBodyActor.viS;
        return t?.IsValid() ? t : (t = GiantBodyActor.Suo())?.IsA(UE.ABP_GhostTitan_C.StaticClass()) ? (t = t; GiantBodyActor.viS = t) : void 0
    }
    static Suo()
    {
        return GiantBodyActor.GetSkeletalMesh()?.GetAnimInstance() ?? void 0
    }
    static GetSkeletalMesh()
    {
        var t = GiantBodyActor.OC;
        if (t?.IsValid()) return t.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass()) ?? void 0
    }
}(exports.GiantBodyActor = GiantBodyActor).OC = void 0;
GiantBodyActor.viS = void 0;
GiantBodyActor.SiS = new UE.Vector(0, 0, 0);
GiantBodyActor.sj_ = void 0;
GiantBodyActor.bDy = void 0;
GiantBodyActor.im0 = (t, o) =>
{
    t === GiantBodyActor.sj_ && (t = GiantBodyActor.bDy, GiantBodyActor.LDy(), t?.())
};
//# sourceMappingURL=GiantBodyActor.js.map
