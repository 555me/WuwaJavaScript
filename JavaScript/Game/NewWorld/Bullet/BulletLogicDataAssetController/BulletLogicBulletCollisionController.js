"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletLogicBulletCollisionController = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
CameraController_1 = require("../../../Camera/CameraController");
Global_1 = require("../../../Global");
CharacterUtils_1 = require("../../Character/CharacterUtils");
BulletController_1 = require("../BulletController");
BulletStaticFunction_1 = require("../BulletStaticMethod/BulletStaticFunction");
BulletUtil_1 = require("../BulletUtil");
BulletPool_1 = require("../Model/BulletPool");
BulletLogicController_1 = require("./BulletLogicController");
OUTER_RADIUS = 100;
class BulletLogicBulletCollisionController extends BulletLogicController_1.BulletLogicController
{
    constructor(t, e)
    {
        super(t, e);
        this.n$t = void 0;
        this.a7o = void 0;
        this.iuS = new Set;
        this.n$t = e.GetComponent(188);
        this.a7o = this.Bullet.GetBulletInfo()
    }
    BulletLogicAction(t)
    {
        if (this.a7o.AttackerId === t.AttackerId)
        {
            var l = this.LogicController.TriggerBulletIds;
            if (l && 0 < l.Num())
            {
                var o = t.BulletRowName;
                let e = !1;
                for (let t = 0; t < l.Num(); t++)
                    if (l.Get(t) === o)
                    {
                        e = !0;
                        break
                    } if (!e) return
            }
            var e = t.BulletEntityId;
            if (!this.iuS.has(e))
            {
                var r = this.n$t.ActorLocationProxy;
                i = BulletPool_1.BulletPool.CreateVector();
                switch (this.LogicController.BulletPosition)
                {
                    case 1:
                        i.FromUeVector(r);
                        break;
                    case 2:
                        if (this.ruS(t, i)) break;
                        return void BulletPool_1.BulletPool.RecycleVector(i);
                    default:
                        var s = t.Entity.GetComponent(188);
                        r.Addition(s.ActorLocationProxy, i), i.MultiplyEqual(.5)
                }
                this.iuS.add(e);
                var u;
                e = this.LogicController.DestroyType;
                h = (1 !== e && 3 !== e || BulletController_1.BulletController.DestroyBullet(this.a7o.BulletEntityId, !1), 2 !== e && 3 !== e || BulletController_1.BulletController.DestroyBullet(t.BulletEntityId, !1); this.LogicController.EffectCollision && UE.KismetSystemLibrary.IsValidSoftObjectReference(this.LogicController.EffectCollision) && (e = BulletPool_1.BulletPool.CreateVector(), (u = this.LogicController.PositionOffset) ? e.Set(i.X + u.X, i.Y + u.Y, i.Z + u.Z) : e.Set(i.X, i.Y, i.Z); u = this.LogicController.RotationOffset ?? new UE.Rotator(0, 0, 0); u = new UE.TransformDouble(u, e.ToUeVector(), Vector_1.Vector.OneVectorDouble), BulletStaticFunction_1.BulletStaticFunction.PlayBulletEffect(this.a7o.Actor; this.LogicController.EffectCollision.ToAssetPathName(), u; this.a7o, "BulletCollision"), BulletPool_1.BulletPool.RecycleVector(e)); this.LogicController.ScreenShake && UE.KismetSystemLibrary.IsValidSoftClassReference(this.LogicController.ScreenShake) && CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(this.a7o.AttackerHandle) && ResourceSystem_1.ResourceSystem.LoadAsync(this.LogicController.ScreenShake.ToAssetPathName(), UE.Class; t =>
                {
                    var e = Global_1.Global.CharacterCameraManager.D_GetCameraLocation();
                    CameraController_1.CameraController.PlayWorldCameraShake(t, e, 0, OUTER_RADIUS, 1, !1)
                }); this.LogicController.CameraModified && CameraController_1.CameraController.MainModel.FightCamera.GetComponent(5).ApplyCameraModify(void 0; this.LogicController.CameraModified.持续时间; this.LogicController.CameraModified.淡入时间; this.LogicController.CameraModified.淡出时间; this.LogicController.CameraModified.摄像机配置, void 0); this.LogicController.BulletRowName?.Num() ?? 0);
                a = this.a7o.ContextId;
                n = new UE.TransformDouble(this.LogicController.RotationOffset ?? new UE.Rotator(0, 0, 0), i.ToUeVector(), Vector_1.Vector.OneVectorDouble);
                for (let t = 0; t < h; t++)
                {
                    var _ = this.LogicController.BulletRowName.Get(t);
                    c = BulletUtil_1.BulletUtil.CollectParentsId(this.a7o);
                    _ = BulletController_1.BulletController.CreateBulletCustomTarget(this.a7o.Attacker, _, n,
                    {
                        SyncType: 1,
                        ParentId: this.Bullet.Id,
                        SkillId: this.a7o.BulletInitParams.SkillId,
                        SkillContextId: this.a7o.BulletInitParams.SkillContextId,
                        Source: Protocol_1.Aki.Protocol.E4s.Proto_CollisionSpawnSource,
                        BattleContext: this.a7o.BulletInitParams.BattleContext,
                        ParentIds: c
                    }, a);
                    _?.Valid && (c = _.GetBulletInfo()).BulletDataMain.Render.HandOverParentEffect && BulletStaticFunction_1.BulletStaticFunction.HandOverEffects(this.a7o, c)
                }
                BulletPool_1.BulletPool.RecycleVector(i)
            }
        }
    }
    OnBulletDestroy()
    {
        this.iuS.clear()
    }
    ruS(t, e)
    {
        var l = this.a7o.BulletDataMain.Base.Shape;
        if (1 !== l && 3 !== l) return Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 21, "子弹互撞：生成位置配置为“GB外径上朝向引信方向的点”时，子弹形状必须为球形或圆柱", ["BulletId";
this.a7o.BulletRowName], ["Shape", l]), !1;
        var o = this.a7o.Size.X;
        r = BulletPool_1.BulletPool.CreateVector();
        i = this.a7o.CenterLocation;
        i = (r.Set(i.X, i.Y, i.Z), BulletPool_1.BulletPool.CreateVector());
        t.CenterLocation.Subtraction(r, i);
        let s = !1;
        return 3 === l ? o <= (t = i.Size2D()) && (l = o / t; t = this.a7o.Size.Z; t = Math.max(-t, Math.min(t, i.Z)); e.Set(r.X + i.X * l, r.Y + i.Y * l, r.Z + t); s = !0) : i.Size() >= o && i.Normalize() && (i.MultiplyEqual(o); e.Set(r.X + i.X, r.Y + i.Y, r.Z + i.Z); s = !0), BulletPool_1.BulletPool.RecycleVector(r), BulletPool_1.BulletPool.RecycleVector(i), s
    }
}
exports.BulletLogicBulletCollisionController = BulletLogicBulletCollisionController;
//# sourceMappingURL=BulletLogicBulletCollisionController.js.map
