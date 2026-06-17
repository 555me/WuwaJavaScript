"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletLogicBulletCollisionController = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    CameraController_1 = require("../../../Camera/CameraController"),
    Global_1 = require("../../../Global"),
    CharacterUtils_1 = require("../../Character/CharacterUtils"),
    BulletController_1 = require("../BulletController"),
    BulletStaticFunction_1 = require("../BulletStaticMethod/BulletStaticFunction"),
    BulletUtil_1 = require("../BulletUtil"),
    BulletPool_1 = require("../Model/BulletPool"),
    BulletLogicController_1 = require("./BulletLogicController"),
    OUTER_RADIUS = 100;
class BulletLogicBulletCollisionController extends BulletLogicController_1.BulletLogicController {
    constructor(t, e) {
        super(t, e), this.n$t = void 0, this.a7o = void 0, this.n$t = e.GetComponent(183), this.a7o = this
            .Bullet.GetBulletInfo()
    }
    BulletLogicAction(t) {
        if (this.a7o.AttackerId === t.AttackerId) {
            var l = this.LogicController.TriggerBulletIds;
            if (l && 0 < l.Num()) {
                var o = t.BulletRowName;
                let e = !1;
                for (let t = 0; t < l.Num(); t++)
                    if (l.Get(t) === o) {
                        e = !0;
                        break
                    } if (!e) return
            }
            var e = this.n$t.ActorLocationProxy,
                r = t.Entity.GetComponent(183)
                .ActorLocationProxy,
                i = BulletPool_1.BulletPool.CreateVector(),
                e = (e.Addition(r, i), i.MultiplyEqual(.5), this.LogicController.DestroyType),
                s = (1 !== e && 3 !== e || BulletController_1.BulletController.DestroyBullet(this.a7o
                        .BulletEntityId, !1), 2 !== e && 3 !== e || BulletController_1.BulletController
                    .DestroyBullet(t.BulletEntityId, !1), this.LogicController.EffectCollision && UE
                    .KismetSystemLibrary.IsValidSoftObjectReference(this.LogicController.EffectCollision) && (
                        r = BulletPool_1.BulletPool.CreateVector(), this.LogicController.PositionOffset ? r.Set(
                            i.X + this.LogicController.PositionOffset.X, i.Y + this.LogicController
                            .PositionOffset.Y, i.Z + this.LogicController.PositionOffset.Z) : r.Set(i.X, i.Y, i
                            .Z), e = this.LogicController.RotationOffset ?? new UE.Rotator(0, 0, 0), t = new UE
                        .TransformDouble(e, r.ToUeVector(), Vector_1.Vector.OneVectorDouble),
                        BulletStaticFunction_1.BulletStaticFunction.PlayBulletEffect(this.a7o.Actor, this
                            .LogicController.EffectCollision.ToAssetPathName(), t, this.a7o, "BulletCollision"),
                        BulletPool_1.BulletPool.RecycleVector(r)), this.LogicController.ScreenShake && UE
                    .KismetSystemLibrary.IsValidSoftClassReference(this.LogicController.ScreenShake) &&
                    CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(this.a7o
                        .AttackerHandle) && ResourceSystem_1.ResourceSystem.LoadAsync(this.LogicController
                        .ScreenShake.ToAssetPathName(), UE.Class, t => {
                            var e = Global_1.Global.CharacterCameraManager.D_GetCameraLocation();
                            CameraController_1.CameraController.PlayWorldCameraShake(t, e, 0, OUTER_RADIUS, 1, !
                                1)
                        }), this.LogicController.CameraModified && CameraController_1.CameraController.MainModel
                    .FightCamera.GetComponent(5)
                    .ApplyCameraModify(void 0, this.LogicController.CameraModified.持续时间, this.LogicController
                        .CameraModified.淡入时间, this.LogicController.CameraModified.淡出时间, this.LogicController
                        .CameraModified.摄像机配置, void 0), this.LogicController.BulletRowName?.Num() ?? 0),
                u = this.a7o.ContextId,
                h = new UE.TransformDouble(this.LogicController.RotationOffset ?? new UE.Rotator(0, 0, 0), i
                    .ToUeVector(), Vector_1.Vector.OneVectorDouble);
            for (let t = 0; t < s; t++) {
                var n = this.LogicController.BulletRowName.Get(t),
                    n = BulletController_1.BulletController.CreateBulletCustomTarget(this.a7o.Attacker, n, h, {
                        SyncType: 1,
                        ParentId: this.Bullet.Id,
                        SkillId: this.a7o.BulletInitParams.SkillId,
                        SkillContextId: this.a7o.BulletInitParams.SkillContextId,
                        Source: Protocol_1.Aki.Protocol.E4s.Proto_CollisionSpawnSource,
                        DtType: this.a7o.BulletInitParams.DtType,
                        BattleContext: this.a7o.BulletInitParams.BattleContext,
                        ParentIds: void 0
                    }, u);
                n?.Valid && (n = n.GetBulletInfo())
                    .BulletDataMain.Render.HandOverParentEffect && BulletStaticFunction_1.BulletStaticFunction
                    .HandOverEffects(this.a7o, n)
            }
            BulletPool_1.BulletPool.RecycleVector(i)
        }
    }
}
exports.BulletLogicBulletCollisionController = BulletLogicBulletCollisionController;
//# sourceMappingURL=BulletLogicBulletCollisionController.js.map
