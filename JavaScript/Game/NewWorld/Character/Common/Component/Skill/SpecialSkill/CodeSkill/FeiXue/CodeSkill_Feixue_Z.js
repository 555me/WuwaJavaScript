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
        this.IJv = !1;
        this.N7p = !1;
        this.TJv = !1;
        this.RJv = !1;
        this.Tzv = void 0;
        this.wJv = [];
        this.hJv = void 0;
        this.LJv = void 0;
        this.bJv = void 0;
        this.PJv = () =>
        {
            this.IJv = !0;
            this.N7p && this.DJv()
        };
        this.AJv = () =>
        {
            this.N7p = !0;
            this.IJv && this.DJv()
        };
        this.UJv = (t, i) =>
        {
            i && (i = this.Tzv) && !this.TJv && this.EndSelf(i)
        };
        this.xJv = (t, i) =>
        {
            i && (this.LJv?.EndTask(); this.LJv = void 0; this.DJv())
        };
        this.BJv = (t, i) =>
        {
            i && (this.bJv?.EndTask(); this.bJv = void 0; this.kJv())
        }
    }
    OnBegin(i)
    {
        this.KTe = 0;
        this.IJv = !1;
        this.N7p = !1;
        this.TJv = !1;
        this.RJv = !1;
        this.Tzv = i;
        this.KTe = 1;
        this.SkillComp.PlaySkillMontage(CHARGE_START_MONTAGE_INDEX, "", 0; t =>
        {
            this.GJv(i, t)
        }; t =>
        {
            this.qJv(i, t)
        }) ? (this.fJv(); this.OJv(); this.FJv(); this.NJv(); this.VJv()) : this.EndSelf(i)
    }
    OnEnd(t)
    {
        this.HJv();
        this.hJv?.EndTask();
        this.hJv = void 0;
        this.LJv?.EndTask();
        this.LJv = void 0;
        this.bJv?.EndTask();
        this.bJv = void 0;
        this.Tzv = void 0
    }
    DJv()
    {
        var t = this.Tzv;
        t && !this.RJv && (this.RJv = !0; this.TJv = !0; this.jJv(t))
    }
    jJv(t)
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
    GJv(t, i)
    {
        1 === this.KTe && (i ? this.TJv || this.EndSelf(t) : this.$Jv(t))
    }
    qJv(t, i)
    {
        i || this.$Jv(t)
    }
    $Jv(i)
    {
        1 !== this.KTe || (this.KTe = 2; this.SkillComp.PlaySkillMontage(CHARGE_LOOP_MONTAGE_INDEX, "", 0; t =>
        {
            this.WJv(i, t)
        })) || this.EndSelf(i)
    }
    WJv(t, i)
    {
        i && !this.TJv && this.EndSelf(t)
    }
    OJv()
    {
        var t = this.Entity.GetComponent(19);
        i = t?.AddGameplayEventListenerOnce(-667277130; this.PJv);
        i = (i && this.wJv.push(i), t?.AddGameplayEventListenerOnce(-529517393; this.AJv));
        i && this.wJv.push(i)
    }
    HJv()
    {
        for (const t of this.wJv) t.EndTask();
        this.wJv.length = 0
    }
    fJv()
    {
        var t = this.Entity.GetComponent(229);
        this.hJv = t?.ListenForTagAddOrRemove(-1388400236; this.UJv)
    }
    FJv()
    {
        var t = this.Entity.GetComponent(229);
        this.LJv = t?.ListenForTagAddOrRemove(123096699; this.xJv)
    }
    NJv()
    {
        this.Entity.GetComponent(229)?.HasTag(123096699) && this.DJv()
    }
    VJv()
    {
        var t = this.Entity.GetComponent(229);
        this.bJv = t?.ListenForTagAddOrRemove(332850079; this.BJv)
    }
    kJv()
    {
        var t;
        i = this.Tzv;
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
