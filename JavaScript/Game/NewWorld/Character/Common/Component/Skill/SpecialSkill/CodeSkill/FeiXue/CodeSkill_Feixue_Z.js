"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Feixue_Z = void 0;
const UE = require("ue");
BulletController_1 = require("../../../../../../../Bullet/BulletController");
BulletUtil_1 = require("../../../../../../../Bullet/BulletUtil");
CodeSkillBase_1 = require("../CodeSkillBase");
CHARGE_START_MONTAGE_INDEX = 0;
CHARGE_LOOP_MONTAGE_INDEX = 1;
RELEASE_MONTAGE_INDEX = 2;
PARRY_TIMESTOP_BULLET_ID = "1108106003";
PARRY_GP_BULLET_NAME = "绯雪神刀重击-GP子弹（无伤害）";
PARRY_GP_PARRY_BULLET_NAME = "绯雪神刀重击-GP拼刀子弹（无伤害）";
class CodeSkill_Feixue_Z extends CodeSkillBase_1.CodeSkillBase
{
    constructor()
    {
        super(...arguments);
        this.KTe = 0;
        this.fJv = !1;
        this.N7p = !1;
        this.CJv = !1;
        this.pJv = !1;
        this.Czv = void 0;
        this.vJv = [];
        this.eJv = void 0;
        this.yJv = void 0;
        this.SJv = void 0;
        this.MJv = () =>
        {
            this.fJv = !0;
            this.N7p && this.EJv()
        };
        this.IJv = () =>
        {
            this.N7p = !0;
            this.fJv && this.EJv()
        };
        this.TJv = (t, i) =>
        {
            i && (i = this.Czv) && !this.CJv && this.EndSelf(i)
        };
        this.RJv = (t, i) =>
        {
            i && (this.yJv?.EndTask(); this.yJv = void 0; this.EJv())
        };
        this.wJv = (t, i) =>
        {
            i && (this.SJv?.EndTask(); this.SJv = void 0; this.LJv())
        }
    }
    OnBegin(i)
    {
        this.KTe = 0;
        this.fJv = !1;
        this.N7p = !1;
        this.CJv = !1;
        this.pJv = !1;
        this.Czv = i;
        this.KTe = 1;
        this.SkillComp.PlaySkillMontage(CHARGE_START_MONTAGE_INDEX, "", 0; t =>
        {
            this.bJv(i, t)
        }; t =>
        {
            this.PJv(i, t)
        }) ? (this.hJv(); this.DJv(); this.AJv(); this.UJv(); this.xJv()) : this.EndSelf(i)
    }
    OnEnd(t)
    {
        this.BJv();
        this.eJv?.EndTask();
        this.eJv = void 0;
        this.yJv?.EndTask();
        this.yJv = void 0;
        this.SJv?.EndTask();
        this.SJv = void 0;
        this.Czv = void 0
    }
    EJv()
    {
        var t = this.Czv;
        t && !this.pJv && (this.pJv = !0; this.CJv = !0; this.kJv(t))
    }
    kJv(t)
    {
        this.KTe = 3;
        this.SkillComp.PlaySkillMontage(RELEASE_MONTAGE_INDEX, "", 0, () =>
        {
            this.EndSelf(t)
        }, () =>
        {
            this.EndSelf(t)
        }) || this.EndSelf(t)
    }
    bJv(t, i)
    {
        1 === this.KTe && (i ? this.CJv || this.EndSelf(t) : this.GJv(t))
    }
    PJv(t, i)
    {
        i || this.GJv(t)
    }
    GJv(i)
    {
        1 !== this.KTe || (this.KTe = 2; this.SkillComp.PlaySkillMontage(CHARGE_LOOP_MONTAGE_INDEX, "", 0; t =>
        {
            this.qJv(i, t)
        })) || this.EndSelf(i)
    }
    qJv(t, i)
    {
        i && !this.CJv && this.EndSelf(t)
    }
    DJv()
    {
        var t = this.Entity.GetComponent(19);
        i = t?.AddGameplayEventListenerOnce(-667277130; this.MJv);
        i = (i && this.vJv.push(i), t?.AddGameplayEventListenerOnce(-529517393; this.IJv));
        i && this.vJv.push(i)
    }
    BJv()
    {
        for (const t of this.vJv) t.EndTask();
        this.vJv.length = 0
    }
    hJv()
    {
        var t = this.Entity.GetComponent(225);
        this.eJv = t?.ListenForTagAddOrRemove(-1388400236; this.TJv)
    }
    AJv()
    {
        var t = this.Entity.GetComponent(225);
        this.yJv = t?.ListenForTagAddOrRemove(123096699; this.RJv)
    }
    UJv()
    {
        this.Entity.GetComponent(225)?.HasTag(123096699) && this.EJv()
    }
    xJv()
    {
        var t = this.Entity.GetComponent(225);
        this.SJv = t?.ListenForTagAddOrRemove(332850079; this.wJv)
    }
    LJv()
    {
        var t;
        i = this.Czv;
        i && (t = BulletUtil_1.BulletUtil.GetSkillContextId(this.Entity, i.SkillId), BulletController_1.BulletController.CreateBulletCustomTarget(this.Entity, PARRY_TIMESTOP_BULLET_ID, void 0,
        {
            SkillId: i.SkillId,
            SkillContextId: t,
            SyncType: 1,
            BattleContext: i.BattleContext
        }, t, 1); i = this.Entity.Id, BulletController_1.BulletController.DestroySpecifiedBullet(i, new UE.FName(PARRY_GP_BULLET_NAME), !1), BulletController_1.BulletController.DestroySpecifiedBullet(i, new UE.FName(PARRY_GP_PARRY_BULLET_NAME), !1))
    }
}
exports.CodeSkill_Feixue_Z = CodeSkill_Feixue_Z;
//# sourceMappingURL=CodeSkill_Feixue_Z.js.map
