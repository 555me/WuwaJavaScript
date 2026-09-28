"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Feixue_Jvhe_Air = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../../../../../../Manager/ControllerHolder");
BulletController_1 = require("../../../../../../../Bullet/BulletController");
BulletUtil_1 = require("../../../../../../../Bullet/BulletUtil");
CodeSkillBase_1 = require("../CodeSkillBase");
JVHE_MONTAGE_INDEX = 0;
JVHE_SECOND_MONTAGE_INDEX = 1;
JVHE_STAGE_BLACKBOARD_KEY = "居合段数";
JVHE_BULLET_ID = "1108124001";
JVHE_NO_STACK_BULLET_ID = "1108124003";
GP_BULLET_NAME = "绯雪二形态-空中居合-GP子弹（无伤害）";
GP_PARRY_BULLET_NAME = "绯雪二形态-空中居合-GP拼刀子弹（无伤害）";
class CodeSkill_Feixue_Jvhe_Air extends CodeSkillBase_1.CodeSkillBase
{
    constructor()
    {
        super(...arguments);
        this.Nzv = void 0;
        this.Bzv = !1;
        this.rzv = !1;
        this.Jzv = !1;
        this.Zzv = !1;
        this.Vzv = (t, e) =>
        {
            e && (this.Hzv(); this.jzv())
        };
        this.Gzv = () =>
        {
            this.Bzv = !0;
            this.qzv()
        }
    }
    OnBegin(t)
    {
        this.Hzv();
        this.qzv();
        this.Bzv = !1;
        this.rzv = !1;
        this.Jzv = !1;
        this.$zv(t);
        0 === this.Wzv() ? this.Kzv(t, JVHE_MONTAGE_INDEX, 1) : this.Kzv(t, JVHE_SECOND_MONTAGE_INDEX, 0)
    }
    OnTick(t, e)
    {
        var i;
        this.Jzv && this.Bzv && !this.rzv && (i = this.Entity.GetComponent(225)) && !i.HasAllTag([40422668, -1867662364]) && (this.rzv = !0, i.HasAnyTag([-1898186757])) && this.EndSelf(e)
    }
    OnEnd(t)
    {
        this.Jzv = !1;
        this.Hzv();
        this.qzv()
    }
    $zv(t)
    {
        var e = this.Entity.GetComponent(225);
        e?.HasTag(-169524846) ? (e.HasTag(-1148449449) ? this.Qzv(t, [1108409e3, 1108101702]) : e.HasTag(599362821) ? this.Qzv(t, [1108201005, 1108401003, 1108409003, 1108101702]) : e.HasTag(-1782647705) ? this.Qzv(t, [1108201004, 1108401002, 1108409002, 1108101702]) : this.Qzv(t, [1108201003, 1108401001, 1108409001, 1108101702]); this.Xzv(t, JVHE_BULLET_ID)) : (this.Qzv(t, [1108409e3]); this.Xzv(t, JVHE_NO_STACK_BULLET_ID))
    }
    Qzv(t, e)
    {
        var i = this.Entity.GetComponent(192);
        s = this.Entity.GetComponent(0)?.GetCreatureDataId();
        if (i && s)
            for (const _ of e) i.AddBuff(_,
            {
                InstigatorId: s,
                OuterStackCount: 1,
                PreMessageId: t.MNc,
                Reason: `技能${t.SkillId}GA${t.AbilityClass?.GetName()}的buff添加`
            })
    }
    Xzv(t, e)
    {
        var i = BulletUtil_1.BulletUtil.GetSkillContextId(this.Entity, t.SkillId);
        BulletController_1.BulletController.CreateBulletCustomTarget(this.Entity, e, void 0,
        {
            SkillId: t.SkillId,
            SkillContextId: i,
            SyncType: 1,
            BattleContext: t.BattleContext
        }, i, 1)
    }
    Wzv()
    {
        return ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(this.Entity.Id, JVHE_STAGE_BLACKBOARD_KEY) ?? 0
    }
    Yzv(t)
    {
        ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(this.Entity.Id, JVHE_STAGE_BLACKBOARD_KEY, t)
    }
    Kzv(t, e, i)
    {
        this.Jzv = !0;
        this.SkillComp.PlaySkillMontage(e, "", 0, () =>
        {
            this.EndSelf(t)
        }, () =>
        {
            this.EndSelf(t)
        }) ? (this.Yzv(i); this.zzv(); this.Ozv()) : this.EndSelf(t)
    }
    zzv()
    {
        this.Hzv();
        var t = this.Entity.GetComponent(225);
        this.Nzv = t?.ListenForTagAddOrRemove(-1256279256; this.Vzv)
    }
    Hzv()
    {
        this.Nzv?.EndTask();
        this.Nzv = void 0
    }
    jzv()
    {
        var t = this.Entity.Id;
        BulletController_1.BulletController.DestroySpecifiedBullet(t, new UE.FName(GP_BULLET_NAME), !1), BulletController_1.BulletController.DestroySpecifiedBullet(t, new UE.FName(GP_PARRY_BULLET_NAME), !1)
    }
    Ozv()
    {
        var t = this.Entity.GetComponent(19);
        t && !this.Zzv && (t.AddGameplayEventListener(1386273071; this.Gzv); this.Zzv = !0)
    }
    qzv()
    {
        this.Zzv && (this.Zzv = !1; this.Entity.GetComponent(19)?.RemoveGameplayEventListener(1386273071; this.Gzv))
    }
}
exports.CodeSkill_Feixue_Jvhe_Air = CodeSkill_Feixue_Jvhe_Air;
//# sourceMappingURL=CodeSkill_Feixue_Jvhe_Air.js.map
