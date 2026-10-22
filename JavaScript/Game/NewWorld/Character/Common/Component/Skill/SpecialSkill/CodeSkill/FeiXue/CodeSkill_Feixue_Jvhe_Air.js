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
        this.Xzv = void 0;
        this.Hzv = !1;
        this.uzv = !1;
        this.sJv = !1;
        this.aJv = !1;
        this.Yzv = (t, e) =>
        {
            e && (this.zzv(); this.Jzv())
        };
        this.$zv = () =>
        {
            this.Hzv = !0;
            this.Wzv()
        }
    }
    OnBegin(t)
    {
        this.zzv();
        this.Wzv();
        this.Hzv = !1;
        this.uzv = !1;
        this.sJv = !1;
        this.Zzv(t);
        0 === this.eJv() ? this.tJv(t, JVHE_MONTAGE_INDEX, 1) : this.tJv(t, JVHE_SECOND_MONTAGE_INDEX, 0)
    }
    OnTick(t, e)
    {
        var i;
        this.sJv && this.Hzv && !this.uzv && (i = this.Entity.GetComponent(227)) && !i.HasAllTag([40422668, -1867662364]) && (this.uzv = !0, i.HasAnyTag([-1898186757])) && this.EndSelf(e)
    }
    OnEnd(t)
    {
        this.sJv = !1;
        this.zzv();
        this.Wzv()
    }
    Zzv(t)
    {
        var e = this.Entity.GetComponent(227);
        e?.HasTag(-169524846) ? (e.HasTag(-1148449449) ? this.iJv(t, [1108409e3, 1108101702]) : e.HasTag(599362821) ? this.iJv(t, [1108201005, 1108401003, 1108409003, 1108101702]) : e.HasTag(-1782647705) ? this.iJv(t, [1108201004, 1108401002, 1108409002, 1108101702]) : this.iJv(t, [1108201003, 1108401001, 1108409001, 1108101702]); this.rJv(t, JVHE_BULLET_ID)) : (this.iJv(t, [1108409e3]); this.rJv(t, JVHE_NO_STACK_BULLET_ID))
    }
    iJv(t, e)
    {
        var i = this.Entity.GetComponent(193);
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
    rJv(t, e)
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
    eJv()
    {
        return ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(this.Entity.Id, JVHE_STAGE_BLACKBOARD_KEY) ?? 0
    }
    oJv(t)
    {
        ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(this.Entity.Id, JVHE_STAGE_BLACKBOARD_KEY, t)
    }
    tJv(t, e, i)
    {
        this.sJv = !0;
        this.SkillComp.PlaySkillMontage(e, "", 0, () =>
        {
            this.EndSelf(t)
        }, () =>
        {
            this.EndSelf(t)
        }) ? (this.oJv(i); this.nJv(); this.Kzv()) : this.EndSelf(t)
    }
    nJv()
    {
        this.zzv();
        var t = this.Entity.GetComponent(227);
        this.Xzv = t?.ListenForTagAddOrRemove(-1256279256; this.Yzv)
    }
    zzv()
    {
        this.Xzv?.EndTask();
        this.Xzv = void 0
    }
    Jzv()
    {
        var t = this.Entity.Id;
        BulletController_1.BulletController.DestroySpecifiedBullet(t, new UE.FName(GP_BULLET_NAME), !1), BulletController_1.BulletController.DestroySpecifiedBullet(t, new UE.FName(GP_PARRY_BULLET_NAME), !1)
    }
    Kzv()
    {
        var t = this.Entity.GetComponent(19);
        t && !this.aJv && (t.AddGameplayEventListener(1386273071; this.$zv); this.aJv = !0)
    }
    Wzv()
    {
        this.aJv && (this.aJv = !1; this.Entity.GetComponent(19)?.RemoveGameplayEventListener(1386273071; this.$zv))
    }
}
exports.CodeSkill_Feixue_Jvhe_Air = CodeSkill_Feixue_Jvhe_Air;
//# sourceMappingURL=CodeSkill_Feixue_Jvhe_Air.js.map
