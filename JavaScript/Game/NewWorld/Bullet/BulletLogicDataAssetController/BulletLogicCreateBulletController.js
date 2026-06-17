"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletLogicCreateBulletController = void 0;
const Time_1 = require("../../../../Core/Common/Time"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    BulletStaticFunction_1 = require("../BulletStaticMethod/BulletStaticFunction"),
    BulletUtil_1 = require("../BulletUtil"),
    BulletHitActorData_1 = require("../Model/BulletHitActorData"),
    BulletLogicController_1 = require("./BulletLogicController");
class BulletLogicCreateBulletController extends BulletLogicController_1.BulletLogicController {
    constructor(t, e) {
        super(t, e), this.h7o = void 0, this.h7o = t
    }
    BulletLogicAction(e = void 0) {
        var r = this.h7o,
            l = r.CreateBulletRowName;
        if (l !== StringUtils_1.NONE_STRING) {
            var i = this.Bullet.GetBulletInfo();
            let t = void 0;
            e && e instanceof BulletHitActorData_1.BulletHitActorData && (t = e.Entity);
            const n = r.FlashBulletRowName;
            if (n !== StringUtils_1.NONE_STRING) {
                e = ModelManager_1.ModelManager.BulletModel.GetBulletSetByAttacker(i.Attacker.Id);
                let l = !1;
                var o = t.GetComponent(1);
                if (e && (0, RegisterComponent_1.isComponentInstance)(o, 3)) {
                    const a = o?.Actor;
                    a && e.forEach((t, e, r) => {
                        t.GetBulletInfo()
                            .BulletRowName === n && t.GetComponent(1)
                            .Owner.GetAttachParentActor() === a && (t.GetBulletInfo()
                                .GenerateTime = Time_1.Time.WorldTime, l = !0)
                    })
                }
                if (l) return
            }
            var o = this.Bullet.GetBulletInfo()
                .ContextId,
                e = this.l7o(r.BulletTransform, t),
                l = ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(this.l7o(r
                        .BulletOwner, t)
                    ?.Entity, l, e?.ActorTransform ?? MathUtils_1.MathUtils.DefaultTransformDouble, {
                        SkillId: i.BulletInitParams.SkillId,
                        SkillContextId: i.BulletInitParams.SkillContextId,
                        ParentVictimId: t?.Id,
                        ParentTargetId: i.Target?.Id,
                        ParentId: this.Bullet.Id,
                        DtType: i.BulletInitParams.DtType,
                        BattleContext: i.BulletInitParams.BattleContext,
                        ParentIds: void 0
                    }, o);
            l && ((e = l.GetBulletInfo())
                .BulletDataMain.Render.HandOverParentEffect ? BulletStaticFunction_1.BulletStaticFunction
                .HandOverEffects(i, e) : (o = r.AttachToBoneName, (i = this.l7o(r.AttachToActor, t)) &&
                    o !== StringUtils_1.NONE_STRING && (e = FNameUtil_1.FNameUtil.GetDynamicFName(o), (r = l
                            .GetComponent(183))
                        .SetActorLocation(i.GetSocketLocation(e)), r.SetAttachToComponent(i.Owner.Mesh, e,
                            1, 0, 0, !1), r.NeedDetach = !0)))
        }
    }
    l7o(t, e) {
        switch (t) {
            case 1:
                return this.Bullet.GetBulletInfo()
                    .AttackerActorComp;
            case 2:
                var r = e.GetComponent(1);
                return r?.Valid ? r : this.Bullet.GetBulletInfo()
                    .AttackerActorComp;
            default:
                return this.Bullet.GetBulletInfo()
                    .AttackerActorComp
        }
    }
}
exports.BulletLogicCreateBulletController = BulletLogicCreateBulletController;
//# sourceMappingURL=BulletLogicCreateBulletController.js.map
