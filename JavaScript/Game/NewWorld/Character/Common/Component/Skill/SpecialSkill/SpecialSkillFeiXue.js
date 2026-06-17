"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialSkillFeiXue = void 0;
const CharacterAttributeTypes_1 = require("../../Abilities/CharacterAttributeTypes");
SpecialSkillBase_1 = require("./SpecialSkillBase");
class SpecialSkillFeiXue extends SpecialSkillBase_1.SpecialSkillBase
{

    constructor()
    {

        super(...arguments);
        this.Jh = void 0;
        this.$te = void 0;
        this.Xte = void 0;
        this.n$t = void 0;
        this.ldt = [];
        this.b9p = !1;
        this.P9p = !1;
        this.Qin = (t, i, s) =>
        {

            this.RefreshStarScarMaterial()
        };
        this.Ss1 = (t, i) =>
        {

            this.b9p = i;
            this.RefreshStarScarMaterial()
        };
        this.U9p = (t, i) =>
        {

            this.P9p = i;
            this.RefreshStarScarMaterial()
        }
    }
    OnStart()
    {

        this.Jh = this.SpecialSkillComponent.Entity;
        this.$te = this.Jh.GetComponent(185);
        this.Xte = this.Jh.GetComponent(208);
        this.n$t = this.Jh.CheckGetComponent(3);
        this.Jh.GetComponent(102)?.SetEnableRefreshStarScarByEnergy(!1);
        this.b9p = this.Xte?.HasTag(2062253766) ?? !1;
        this.P9p = this.Xte?.HasTag(1308453898) ?? !1;
        this.RefreshStarScarMaterial();
        this.$te?.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_Energy; this.Qin);
        this.$te?.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_EnergyMax; this.Qin);
        this.ListenForTagAddOrRemove(2062253766; this.Ss1);
        this.ListenForTagAddOrRemove(1308453898; this.U9p)
    }
    OnEnd()
    {

        this.$te?.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_Energy; this.Qin);
        this.$te?.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_EnergyMax; this.Qin);
        this.ClearAllTagTask()
    }
    ListenForTagAddOrRemove(t, i)
    {

        var s = this.Xte;
        s && (s = s.ListenForTagAddOrRemove(t, i); this.ldt.push(s))
    }
    ClearAllTagTask()
    {

        if (this.ldt)
        {

            for (const t of this.ldt) t.EndTask();
            this.ldt.length = 0
        }
    }
    RefreshStarScarMaterial()
    {

        this.$te && this.n$t?.Actor?.CharRenderingComponent.SetStarScarEnergy(this.A9p())
    }
    A9p()
    {

        return this.b9p ? this.$te.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Energy) / this.$te.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_EnergyMax) : this.P9p ? 1 : 0
    }
}
exports.SpecialSkillFeiXue = SpecialSkillFeiXue;
//# sourceMappingURL=SpecialSkillFeiXue.js.map
