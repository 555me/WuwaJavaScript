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
        this.fJv = !1;
        this.N7p = !1;
        this.XCy = !1;
        this.YCy = !1;
        this.Czv = void 0;
        this.zCy = void 0;
        this.JCy = !1;
        this.IJv = () =>
        {
            this.N7p = !0;
            this.fJv && this.ZCy()
        };
        this.MJv = () =>
        {
            this.fJv = !0;
            this.N7p ? this.ZCy() : this.Entity.GetComponent(225)?.HasTag(2100525778) || this.e0y()
        }
    }
    OnBegin(i)
    {
        this.fJv = !1;
        this.N7p = !1;
        this.XCy = !1;
        this.YCy = !1;
        this.Czv = i;
        this.SkillComp.PlaySkillMontage(BURST_MONTAGE_INDEX, "", 0; t =>
        {
            this.t0y(i, t)
        }; t =>
        {
            this.i0y(i, t)
        }) ? this.DJv() : this.EndSelf(i)
    }
    OnEnd(t)
    {
        this.BJv();
        this.Czv = void 0
    }
    t0y(t, i)
    {
        i ? this.EndSelf(t) : this.r0y(t)
    }
    i0y(t, i)
    {
        i || this.r0y(t)
    }
    DJv()
    {
        var t = this.Entity.GetComponent(19);
        t && (this.zCy = t.AddGameplayEventListenerOnce(-2004002970; this.IJv), t.AddGameplayEventListener(-1777147137; this.MJv); this.JCy = !0)
    }
    BJv()
    {
        this.zCy?.EndTask();
        this.zCy = void 0;
        this.JCy && (this.JCy = !1; this.Entity.GetComponent(19)?.RemoveGameplayEventListener(-1777147137; this.MJv))
    }
    ZCy()
    {
        this.YCy || (this.YCy = !0; this.e0y())
    }
    e0y()
    {
        var t = this.Czv;
        t && (this.o0y(t); this.r0y(t))
    }
    o0y(t)
    {
        var i = this.Entity.GetComponent(192);
        s = this.Entity.GetComponent(0)?.GetCreatureDataId();
        i && s && i.AddBuff(CHARGE_BUFF_ID,
        {
            InstigatorId: s,
            OuterStackCount: 1,
            PreMessageId: t.MNc,
            Reason: `技能${t.SkillId}GA${t.AbilityClass?.GetName()}的buff添加`
        })
    }
    r0y(t)
    {
        this.XCy || (this.XCy = !0; this.SkillComp.BeginSkill(BURST_ATTACK_SKILL_ID,
        {
            Reason: "CodeSkill_Feixue_Burst02"
        })) || this.EndSelf(t)
    }
}
exports.CodeSkill_Feixue_Burst02 = CodeSkill_Feixue_Burst02;
//# sourceMappingURL=CodeSkill_Feixue_Burst02.js.map
