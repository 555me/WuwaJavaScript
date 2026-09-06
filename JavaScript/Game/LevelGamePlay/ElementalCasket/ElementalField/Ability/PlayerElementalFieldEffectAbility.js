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
        this.rmy = !1;
        this.Iat = void 0;
        this.omy = void 0
    }
    OnAddAbility(t)
    {
        return void 0 !== t.GetComponent(381) && void 0 !== t.GetComponent(246)
    }
    ShouldActivate(t)
    {
        return !t.GetComponent(381).IsBlockElemental
    }
    ShouldDeactivate(t)
    {
        return t.GetComponent(381).IsBlockElemental
    }
    OnActivated(t)
    {
        var i = t.GetComponent(381);
        e = i.FieldOpened;
        i = i.FieldElementType;
        this.rmy = e, void 0 !== (this.Iat = i) && this.ove(t, i, e)
    }
    OnTick(t, i)
    {
        var e = t.GetComponent(381);
        s = e.FieldOpened;
        e = e.FieldElementType;
        e === this.Iat && s === this.rmy || (this.w4v(t); this.rmy = s, void 0 !== (this.Iat = e) && this.ove(t, e, s))
    }
    OnDeactivated(t)
    {
        void 0 !== this.Iat && (this.w4v(t); this.rmy = !1; this.Iat = void 0)
    }
    ove(t, i, e)
    {
        i = t.GetComponent(381).Config.FieldConfigMap.get(i);
        if (i)
        {
            e = e ? i.OpenedFieldGameplayCueList : i.UnopenedFieldGameplayCueList;
            if (e && 0 !== e.length)
            {
                this.omy || (this.omy = []);
                var s = t.GetComponent(246);
                for (const o of e) this.omy.push(s.AddCue(o))
            }
        }
    }
    w4v(t)
    {
        if (this.omy)
        {
            var i = t.GetComponent(246);
            for (const e of this.omy) i.RemoveCueByHandle(e);
            this.omy.length = 0
        }
    }
}
exports.PlayerElementalFieldEffectAbility = PlayerElementalFieldEffectAbility;
//# sourceMappingURL=PlayerElementalFieldEffectAbility.js.map
