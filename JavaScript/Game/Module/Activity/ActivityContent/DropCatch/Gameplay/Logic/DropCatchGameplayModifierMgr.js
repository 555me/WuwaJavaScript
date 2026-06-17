"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchGameplayModifierMgr = void 0;
const TimeUtil_1 = require("../../../../../../Common/TimeUtil");
DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr");
class DropCatchGameplayModifierMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr
{

    constructor()
    {

        super(...arguments);
        this.VKg = new Map;
        this.HKg = 0;
        this.jKg = new Set;
        this.$Kg = new Set;
        this.WKg = new Map
    }
    Init()
    {

        this.VKg.clear();
        this.HKg = 0;
        this.jKg.clear();
        this.$Kg.clear()
    }
    OnTick(i)
    {

        this.jKg.clear();
        for (var [e, s] of this.VKg)
        {

            this.$Kg.clear();
            let t = !1;
            for (var [r, o] of s) !o.Duration || o.Duration <= 0 || (o.Duration -= i, o.Duration <= 0 && (this.$Kg.add(r); t = !0));
            for (const a of this.$Kg) s.delete(a);
            t && this.jKg.add(e)
        }
        for (const t of this.jKg) this.KKg(t)
    }
    AddModifierToAttr(t, i, e, s)
    {

        let r = this.VKg.get(t);
        o = (r || (r = new Map; this.VKg.set(t, r)), s);
        o && (o *= TimeUtil_1.TimeUtil.InverseMillisecond);
        s = ++this.HKg;
        return r.set(s,
        {

            Type: i,
            Value: e,
            Duration: o
        });
        this.KKg(t), s
    }
    RemoveModifierFromAttr(t, i)
    {

        var e = this.VKg.get(t);
        e && (e.delete(i); 0 === e.size && this.VKg.delete(t); this.KKg(t))
    }
    KKg(t)
    {

        var i = t.GetBaseValue();
        s = this.VKg.get(t);
        let r = i;
        if (s && 0 < s.size)
        {

            let t = void 0;
            i = 1;
            e = 0;
            for (const o of s.values()) switch (o.Type)
            {

                case "Override":
                    t = o.Value;
                    break;
                case "Rate":
                    i *= o.Value;
                    break;
                case "Offset":
                    e += o.Value
            }
            r = void 0 !== t ? t : (r + e) * i
        }
        t.SetFinalValue(r)
    }
    AddSkillModifier(t, i)
    {

        this.WKg.set(t, i)
    }
    ClearAllSkillModifiers()
    {

        for (var [t, i] of this.WKg) this.RemoveModifierFromAttr(t, i);
        this.WKg.clear()
    }
    Destroy()
    {

        this.VKg.clear();
        this.jKg.clear();
        this.$Kg.clear()
    }
}
exports.DropCatchGameplayModifierMgr = DropCatchGameplayModifierMgr;
//# sourceMappingURL=DropCatchGameplayModifierMgr.js.map
