"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Feixue_Common_Air = void 0;
const CodeSkillBase_1 = require("../CodeSkillBase");
COMMON_AIR_MONTAGE_INDEX = 0;
class CodeSkill_Feixue_Common_Air extends CodeSkillBase_1.CodeSkillBase
{
    constructor()
    {
        super(...arguments);
        this.Bzv = !1;
        this.rzv = !1;
        this.kzv = !1;
        this.Gzv = () =>
        {
            this.Bzv = !0;
            this.qzv()
        }
    }
    OnBegin(i)
    {
        this.Bzv = !1;
        this.rzv = !1;
        this.SkillComp.PlaySkillMontage(COMMON_AIR_MONTAGE_INDEX, "", 0, () =>
        {
            this.EndSelf(i)
        }, () =>
        {
            this.EndSelf(i)
        }) ? this.Ozv() : this.EndSelf(i)
    }
    OnTick(i, s)
    {
        var t;
        this.Bzv && !this.rzv && (t = this.Entity.GetComponent(225)) && !t.HasAllTag([40422668, -1867662364]) && (this.rzv = !0, t.HasAnyTag([-1898186757])) && this.EndSelf(s)
    }
    OnEnd(i)
    {
        this.qzv()
    }
    Ozv()
    {
        var i = this.Entity.GetComponent(19);
        i && (i.AddGameplayEventListener(1386273071; this.Gzv); this.kzv = !0)
    }
    qzv()
    {
        this.kzv && (this.kzv = !1; this.Entity.GetComponent(19)?.RemoveGameplayEventListener(1386273071; this.Gzv))
    }
}
exports.CodeSkill_Feixue_Common_Air = CodeSkill_Feixue_Common_Air;
//# sourceMappingURL=CodeSkill_Feixue_Common_Air.js.map
