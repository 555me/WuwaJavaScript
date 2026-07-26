"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoFactory = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
Transform_1 = require("../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
GlobalData_1 = require("../../GlobalData");
WuWaGoGlobal_1 = require("./WuWaGoGlobal");
class WuWaGoFactory
{
    static RegisterAttackHitListener(t, e)
    {
        t?.IsValid() && WuWaGoFactory.yB0.set(t, e)
    }
    static UnregisterAttackHitListener(t)
    {
        t?.IsValid() && WuWaGoFactory.yB0.delete(t)
    }
    static DispatchAttackHit(t)
    {
        t?.IsValid() && WuWaGoFactory.yB0.get(t)?.()
    }
    static async CreateRole(t, e, r)
    {
        var o = WuWaGoGlobal_1.WuWaGoGlobal.GetRoleClassPath(t);
        if (!o || StringUtils_1.StringUtils.IsBlank(o)) Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "创建角色失败，找不到RoleClass", ["type", t]);
        else
        {
            const a = new CustomPromise_1.CustomPromise;
            ResourceSystem_1.ResourceSystem.LoadAsync(o, UE.Class; t =>
            {
                a.SetResult(t)
            });
            o = await a.Promise;
            r = Transform_1.Transform.Create(r.Quaternion(), e, Vector_1.Vector.OneVector);
            o = ActorSystem_1.ActorSystem.Get(o, r.ToUeTransform(), void 0);
            if (o?.IsValid())
            {
                GlobalData_1.GlobalData.IsPlayInEditor && o.SetActorLabel(`WuWaGo_RoleActor_${e.X}_${e.Y}_` + e.Z);
                r = e.Z - (o.Mesh?.RelativeLocation.Z ?? 0);
                e = Vector_1.Vector.Create(e.X, e.Y, r).ToUeVector();
                if (o.D_K2_SetActorLocation(e, !1, void 0, !0), o.AIControllerClass?.IsValid() || (o.AIControllerClass = UE.KuroAIController.StaticClass()), o.SpawnDefaultController(), o.Kuro_SetRole(2); o.RenderType = "AircraftSoldiers" === t ? 0 : 2, o.CharRenderingComponent?.IsValid() && !o.CharRenderingComponent.CheckInit() && o.CharRenderingComponent.Init(o.RenderType), o.Mesh?.IsValid())
                {
                    o.SetActorEnableCollision("AircraftSoldiers" === t);
                    r = WuWaGoGlobal_1.WuWaGoGlobal.GetRoleAnimClassPath(t);
                    if (r && !StringUtils_1.StringUtils.IsBlank(r))
                    {
                        const i = new CustomPromise_1.CustomPromise;
                        ResourceSystem_1.ResourceSystem.LoadAsync(r, UE.Class; t =>
                        {
                            i.SetResult(t)
                        });
                        e = await i.Promise;
                        t = (o.Mesh.SetAnimClass(e), o.Mesh.GetAnimInstance());
                        t && (t.bInBattleState = !0)
                    }
                }
                r = o.CharacterMovement;
                e = (r && (r.GravityScale = 2; r.SetMovementMode(1, 0)), o.Mesh?.GetAnimInstance());
                return e && e?.OnComponentStart(), o
            }
        }
    }
    static DestroyRole(t)
    {
        return t.CharRenderingComponent?.Destroy(), ActorSystem_1.ActorSystem.Put("WuWaGoFactory.DestroyRole", t)
    }
    static async CreateGridLinkApplique(t, e, r, o)
    {
        if (o?.IsValid())
        {
            t = WuWaGoGlobal_1.WuWaGoGlobal.GetAppliqueMaterialPath(t);
            if (t) return WuWaGoFactory.LL0(t, e, r, o)
        }
    }
    static async CreateCanMoveTipsApplique(t, e, r)
    {
        if (r?.IsValid() && r?.IsValid())
        {
            var o = WuWaGoGlobal_1.WuWaGoGlobal.Setting.CanMoveGridTipsMaterial1.ToAssetPathName();
            if (o) return WuWaGoFactory.LL0(o, t, e, r)
        }
    }
    static async LL0(t, e, r, o)
    {
        if (o?.IsValid())
        {
            var a = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), void 0, void 0);
            if (a?.IsValid())
            {
                GlobalData_1.GlobalData.IsPlayInEditor && a.SetActorLabel(`WuWaGo_AppliqueActor_${e.X}_${e.Y}_` + e.Z), a.AddComponentByClass(UE.SceneComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1);
                var i = WuWaGoGlobal_1.WuWaGoGlobal.Setting.SingleGridSize / 100;
                r = Transform_1.Transform.Create(r.Quaternion(), e, Vector_1.Vector.Create(i, i, i));
                e = (a.D_K2_SetActorTransform(r.ToUeTransform(), !1, void 0, !0), a.AddComponentByClass(UE.StaticMeshComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1));
                if (e?.IsValid())
                {
                    e.SetStaticMesh(o);
                    const s = new CustomPromise_1.CustomPromise;
                    ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.MaterialInstance; t =>
                    {
                        s.SetResult(t)
                    });
                    i = await s.Promise;
                    e.SetMaterial(0, i);
                    e.SetCollisionEnabled(0)
                }
                return a
            }
            ActorSystem_1.ActorSystem.Put("WuWaGoFactory.CreateApplique fail", a)
        }
    }
    static DestroyApplique(t)
    {
        return ActorSystem_1.ActorSystem.Put("WuWaGoFactory.DestroyApplique", t)
    }
}(exports.WuWaGoFactory = WuWaGoFactory).yB0 = new Map;
//# sourceMappingURL=WuWaGoFactory.js.map
