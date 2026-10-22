"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Feixue_Burst02 = void 0;
const CodeSkillBase_1 = require("../CodeSkillBase");
BURST_MONTAGE_INDEX = 0;
CHARGE_BUFF_ID = 1108408002;
BURST_ATTACK_SKILL_ID = 1108131;
class CodeSkill_Feixue_Burst02 extends CodeSkillBase_1.CodeSkillBase
{
    constructor()
    {
        super(...arguments);
        this.IJv = !1;
        this.N7p = !1;
        this.LSy = !1;
        this.bSy = !1;
        this.Tzv = void 0;
        this.PSy = void 0;
        this.DSy = !1;
        this.AJv = () =>
        {
            this.N7p = !0;
            this.IJv && this.ASy()
        };
        this.PJv = () =>
        {
            this.IJv = !0;
            this.N7p ? this.ASy() : this.Entity.GetComponent(227)?.HasTag(2100525778) || this.USy()
        }
    }
    OnBegin(i)
    {
        this.IJv = !1;
        this.N7p = !1;
        this.LSy = !1;
        this.bSy = !1;
        this.Tzv = i;
        this.SkillComp.PlaySkillMontage(BURST_MONTAGE_INDEX, "", 0; t =>
        {
            this.xSy(i, t)
        }; t =>
        {
            this.BSy(i, t)
        }) ? this.OJv() : this.EndSelf(i)
    }
    OnEnd(t)
    {
        this.HJv();
        this.Tzv = void 0
    }
    xSy(t, i)
    {
        i ? this.EndSelf(t) : this.kSy(t)
    }
    BSy(t, i)
    {
        i || this.kSy(t)
    }
    OJv()
    {
        var t = this.Entity.GetComponent(19);
        t && (this.PSy = t.AddGameplayEventListenerOnce(-2004002970; this.AJv), t.AddGameplayEventListener(-1777147137; this.PJv); this.DSy = !0)
    }
    HJv()
    {
        this.PSy?.EndTask();
        this.PSy = void 0;
        this.DSy && (this.DSy = !1; this.Entity.GetComponent(19)?.RemoveGameplayEventListener(-1777147137; this.PJv))
    }
    ASy()
    {
        this.bSy || (this.bSy = !0; this.USy())
    }
    USy()
    {
        var t = this.Tzv;
        t && (this.GSy(t); this.kSy(t))
    }
    GSy(t)
    {
        var i = this.Entity.GetComponent(193);
        s = this.Entity.GetComponent(0)?.GetCreatureDataId();
        i && s && i.AddBuff(CHARGE_BUFF_ID,
        {
            InstigatorId: s,
            OuterStackCount: 1,
            PreMessageId: t.MNc,
            Reason: `技能${t.SkillId}GA${t.AbilityClass?.GetName()}的buff添加`
        })
    }
    kSy(t)
    {
        this.LSy || (this.LSy = !0; this.SkillComp.BeginSkill(BURST_ATTACK_SKILL_ID,
        {
            Reason: "CodeSkill_Feixue_Burst02"
        })) || this.EndSelf(t)
    }
}
exports.CodeSkill_Feixue_Burst02 = CodeSkill_Feixue_Burst02;
//# sourceMappingURL=CodeSkill_Feixue_Burst02.js.map
