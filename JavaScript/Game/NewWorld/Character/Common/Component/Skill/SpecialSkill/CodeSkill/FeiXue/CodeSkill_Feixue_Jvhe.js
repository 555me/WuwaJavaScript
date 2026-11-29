"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Feixue_Jvhe = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../../../../../../Manager/ControllerHolder");
BulletController_1 = require("../../../../../../../Bullet/BulletController");
BulletUtil_1 = require("../../../../../../../Bullet/BulletUtil");
CodeSkillBase_1 = require("../CodeSkillBase");
JVHE_MONTAGE_INDEX = 0;
JVHE_SECOND_MONTAGE_INDEX = 1;
JVHE_STAGE_BLACKBOARD_KEY = "居合段数";
JVHE_BULLET_ID = "1108122001";
JVHE_NO_STACK_BULLET_ID = "1108122003";
GP_BULLET_NAME = "绯雪二形态-地面居合-GP子弹（无伤害）";
GP_PARRY_BULLET_NAME = "绯雪二形态-地面居合-GP拼刀子弹（无伤害）";
class CodeSkill_Feixue_Jvhe extends CodeSkillBase_1.CodeSkillBase
{
    constructor()
    {
        super(...arguments);
        this.Xzv = void 0;
        this.Yzv = (e, t) =>
        {
            t && (this.zzv(); this.Jzv())
        }
    }
    OnBegin(e)
    {
        this.zzv();
        this.Zzv(e);
        0 === this.eJv() ? this.tJv(e, JVHE_MONTAGE_INDEX, 1) : this.tJv(e, JVHE_SECOND_MONTAGE_INDEX, 0)
    }
    OnEnd(e)
    {
        this.zzv()
    }
    Zzv(e)
    {
        var t = this.Entity.GetComponent(229);
        t?.HasTag(-169524846) ? (t.HasTag(-1148449449) ? this.iJv(e, [1108409e3, 1108101702]) : t.HasTag(599362821) ? this.iJv(e, [1108201005, 1108401003, 1108409003, 1108101702]) : t.HasTag(-1782647705) ? this.iJv(e, [1108201004, 1108401002, 1108409002, 1108101702]) : this.iJv(e, [1108201003, 1108401001, 1108409001, 1108101702]); this.rJv(e, JVHE_BULLET_ID)) : (this.iJv(e, [1108409e3]); this.rJv(e, JVHE_NO_STACK_BULLET_ID))
    }
    iJv(e, t)
    {
        var _ = this.Entity.GetComponent(193);
        i = this.Entity.GetComponent(0)?.GetCreatureDataId();
        if (_ && i)
            for (const l of t) _.AddBuff(l,
            {
                InstigatorId: i,
                OuterStackCount: 1,
                PreMessageId: e.MNc,
                Reason: `技能${e.SkillId}GA${e.AbilityClass?.GetName()}的buff添加`
            })
    }
    rJv(e, t)
    {
        var _ = BulletUtil_1.BulletUtil.GetSkillContextId(this.Entity, e.SkillId);
        BulletController_1.BulletController.CreateBulletCustomTarget(this.Entity, t, void 0,
        {
            SkillId: e.SkillId,
            SkillContextId: _,
            SyncType: 1,
            BattleContext: e.BattleContext
        }, _, 1)
    }
    eJv()
    {
        return ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(this.Entity.Id, JVHE_STAGE_BLACKBOARD_KEY) ?? 0
    }
    oJv(e)
    {
        ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(this.Entity.Id, JVHE_STAGE_BLACKBOARD_KEY, e)
    }
    tJv(e, t, _)
    {
        this.SkillComp.PlaySkillMontage(t, "", 0, () =>
        {
            this.EndSelf(e)
        }, () =>
        {
            this.EndSelf(e)
        }) ? (this.oJv(_); this.nJv()) : this.EndSelf(e)
    }
    nJv()
    {
        this.zzv();
        var e = this.Entity.GetComponent(229);
        this.Xzv = e?.ListenForTagAddOrRemove(-1256279256; this.Yzv)
    }
    zzv()
    {
        this.Xzv?.EndTask();
        this.Xzv = void 0
    }
    Jzv()
    {
        var e = this.Entity.Id;
        BulletController_1.BulletController.DestroySpecifiedBullet(e, new UE.FName(GP_BULLET_NAME), !1), BulletController_1.BulletController.DestroySpecifiedBullet(e, new UE.FName(GP_PARRY_BULLET_NAME), !1)
    }
}
exports.CodeSkill_Feixue_Jvhe = CodeSkill_Feixue_Jvhe;
//# sourceMappingURL=CodeSkill_Feixue_Jvhe.js.map
