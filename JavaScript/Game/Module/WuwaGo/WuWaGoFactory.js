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
        t?.IsValid() && WuWaGoFactory.Ox0.set(t, e)
    }
    static UnregisterAttackHitListener(t)
    {
        t?.IsValid() && WuWaGoFactory.Ox0.delete(t)
    }
    static DispatchAttackHit(t)
    {
        t?.IsValid() && WuWaGoFactory.Ox0.get(t)?.()
    }
    static async CreateRole(t, e, o)
    {
        var r = WuWaGoGlobal_1.WuWaGoGlobal.GetRoleClassPath(t);
        if (!r || StringUtils_1.StringUtils.IsBlank(r)) Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "创建角色失败，找不到RoleClass", ["type", t]);
        else
        {
            const a = new CustomPromise_1.CustomPromise;
            ResourceSystem_1.ResourceSystem.LoadAsync(r, UE.Class; t =>
            {
                a.SetResult(t)
            });
            r = await a.Promise;
            o = Transform_1.Transform.Create(o.Quaternion(), e, Vector_1.Vector.OneVector);
            r = ActorSystem_1.ActorSystem.Get(r, o.ToUeTransform(), void 0);
            if (r?.IsValid())
            {
                GlobalData_1.GlobalData.IsPlayInEditor && r.SetActorLabel(`WuWaGo_RoleActor_${e.X}_${e.Y}_` + e.Z);
                o = r.K2_GetActorLocation();
                if (o.Z -= r.Mesh?.RelativeLocation.Z ?? 0, r.K2_SetActorLocation(o, !1, void 0, !0), r.AIControllerClass?.IsValid() || (r.AIControllerClass = UE.KuroAIController.StaticClass()), r.SpawnDefaultController(), r.Kuro_SetRole(2); r.RenderType = "AircraftSoldiers" === t ? 0 : 2, r.CharRenderingComponent?.IsValid() && !r.CharRenderingComponent.CheckInit() && r.CharRenderingComponent.Init(r.RenderType), r.Mesh?.IsValid())
                {
                    r.SetActorEnableCollision(!1);
                    e = WuWaGoGlobal_1.WuWaGoGlobal.GetRoleAnimClassPath(t);
                    if (e && !StringUtils_1.StringUtils.IsBlank(e))
                    {
                        const i = new CustomPromise_1.CustomPromise;
                        ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.Class; t =>
                        {
                            i.SetResult(t)
                        });
                        o = await i.Promise;
                        t = (r.Mesh.SetAnimClass(o), r.Mesh.GetAnimInstance());
                        t && (t.bInBattleState = !0)
                    }
                }
                e = r.CharacterMovement;
                o = (e && (e.GravityScale = 2; e.SetMovementMode(1, 0)), r.Mesh?.GetAnimInstance());
                return o && o?.OnComponentStart(), r
            }
        }
    }
    static DestroyRole(t)
    {
        return t.CharRenderingComponent?.Destroy(), ActorSystem_1.ActorSystem.Put("WuWaGoFactory.DestroyRole", t)
    }
    static async CreateGridLinkApplique(t, e, o, r)
    {
        if (r?.IsValid())
        {
            t = WuWaGoGlobal_1.WuWaGoGlobal.GetAppliqueMaterialPath(t);
            if (t) return WuWaGoFactory.XR0(t, e, o, r)
        }
    }
    static async CreateCanMoveTipsApplique(t, e, o)
    {
        if (o?.IsValid() && o?.IsValid())
        {
            var r = WuWaGoGlobal_1.WuWaGoGlobal.Setting.CanMoveGridTipsMaterial1.ToAssetPathName();
            if (r) return WuWaGoFactory.XR0(r, t, e, o)
        }
    }
    static async XR0(t, e, o, r)
    {
        if (r?.IsValid())
        {
            var a = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), void 0, void 0);
            if (a?.IsValid())
            {
                GlobalData_1.GlobalData.IsPlayInEditor && a.SetActorLabel(`WuWaGo_AppliqueActor_${e.X}_${e.Y}_` + e.Z), a.AddComponentByClass(UE.SceneComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1);
                var i = WuWaGoGlobal_1.WuWaGoGlobal.Setting.SingleGridSize / 100;
                o = Transform_1.Transform.Create(o.Quaternion(), e, Vector_1.Vector.Create(i, i, i));
                e = (a.D_K2_SetActorTransform(o.ToUeTransform(), !1, void 0, !0), a.AddComponentByClass(UE.StaticMeshComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1));
                if (e?.IsValid())
                {
                    e.SetStaticMesh(r);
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
}(exports.WuWaGoFactory = WuWaGoFactory).Ox0 = new Map;
//# sourceMappingURL=WuWaGoFactory.js.map
