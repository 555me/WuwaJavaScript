"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalFieldEffectAbility = void 0;
const LevelEntityAbilityBase_1 = require("../../../../LevelEntityAbility/LevelEntityAbilityBase");
class PlayerElementalFieldEffectAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.zfy = !1;
        this.Iat = void 0;
        this.Jfy = void 0
    }
    OnAddAbility(t)
    {
        return void 0 !== t.GetComponent(383) && void 0 !== t.GetComponent(248)
    }
    ShouldActivate(t)
    {
        return !t.GetComponent(383).IsBlockElemental
    }
    ShouldDeactivate(t)
    {
        return t.GetComponent(383).IsBlockElemental
    }
    OnActivated(t)
    {
        var i = t.GetComponent(383);
        e = i.FieldOpened;
        i = i.FieldElementType;
        this.zfy = e, void 0 !== (this.Iat = i) && this.ove(t, i, e)
    }
    OnTick(t, i)
    {
        var e = t.GetComponent(383);
        s = e.FieldOpened;
        e = e.FieldElementType;
        e === this.Iat && s === this.zfy || (this.w4v(t); this.zfy = s, void 0 !== (this.Iat = e) && this.ove(t, e, s))
    }
    OnDeactivated(t)
    {
        void 0 !== this.Iat && (this.w4v(t); this.zfy = !1; this.Iat = void 0)
    }
    ove(t, i, e)
    {
        i = t.GetComponent(383).Config.FieldConfigMap.get(i);
        if (i)
        {
            e = e ? i.OpenedFieldGameplayCueList : i.UnopenedFieldGameplayCueList;
            if (e && 0 !== e.length)
            {
                this.Jfy || (this.Jfy = []);
                var s = t.GetComponent(248);
                for (const o of e) this.Jfy.push(s.AddCue(o))
            }
        }
    }
    w4v(t)
    {
        if (this.Jfy)
        {
            var i = t.GetComponent(248);
            for (const e of this.Jfy) i.RemoveCueByHandle(e);
            this.Jfy.length = 0
        }
    }
}
exports.PlayerElementalFieldEffectAbility = PlayerElementalFieldEffectAbility;
//# sourceMappingURL=PlayerElementalFieldEffectAbility.js.map
