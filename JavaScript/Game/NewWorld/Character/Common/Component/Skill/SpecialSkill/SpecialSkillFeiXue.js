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
        this.AXp = !1;
        this.DXp = !1;
        this.Qin = (t, i, s) =>
        {
            this.RefreshStarScarMaterial()
        };
        this.Ss1 = (t, i) =>
        {
            this.AXp = i;
            this.RefreshStarScarMaterial()
        };
        this.xXp = (t, i) =>
        {
            this.DXp = i;
            this.RefreshStarScarMaterial()
        }
    }
    OnStart()
    {
        this.Jh = this.SpecialSkillComponent.Entity;
        this.$te = this.Jh.GetComponent(190);
        this.Xte = this.Jh.GetComponent(213);
        this.n$t = this.Jh.CheckGetComponent(3);
        this.Jh.GetComponent(104)?.SetEnableRefreshStarScarByEnergy(!1);
        this.AXp = this.Xte?.HasTag(2062253766) ?? !1;
        this.DXp = this.Xte?.HasTag(1308453898) ?? !1;
        this.RefreshStarScarMaterial();
        this.$te?.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_Energy; this.Qin);
        this.$te?.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_EnergyMax; this.Qin);
        this.ListenForTagAddOrRemove(2062253766; this.Ss1);
        this.ListenForTagAddOrRemove(1308453898; this.xXp)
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
        this.$te && this.n$t?.Actor?.CharRenderingComponent.SetStarScarEnergy(this.BXp())
    }
    BXp()
    {
        return this.AXp ? this.$te.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Energy) / this.$te.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_EnergyMax) : this.DXp ? 1 : 0
    }
}
exports.SpecialSkillFeiXue = SpecialSkillFeiXue;
//# sourceMappingURL=SpecialSkillFeiXue.js.map
