"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayModifierMgr = void 0;
const TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr");
class DropCatchGameplayModifierMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr {
    constructor() {
        super(...arguments), this.FKg = new Map, this.NKg = 0, this.VKg = new Set, this.HKg = new Set, this.jKg = new Map
    }
    Init() {
        this.FKg.clear(), this.NKg = 0, this.VKg.clear(), this.HKg.clear()
    }
    OnTick(i) {
        this.VKg.clear();
        for (var [e, s] of this.FKg) {
            this.HKg.clear();
            let t = !1;
            for (var [r, o] of s) !o.Duration || o.Duration <= 0 || (o.Duration -= i, o.Duration <= 0 && (this.HKg.add(r), t = !0));
            for (const a of this.HKg) s.delete(a);
            t && this.VKg.add(e)
        }
        for (const t of this.VKg) this.$Kg(t)
    }
    AddModifierToAttr(t, i, e, s) {
        let r = this.FKg.get(t),
            o = (r || (r = new Map, this.FKg.set(t, r)), s);
        o && (o *= TimeUtil_1.TimeUtil.InverseMillisecond);
        s = ++this.NKg;
        return r.set(s, {
            Type: i,
            Value: e,
            Duration: o
        }), this.$Kg(t), s
    }
    RemoveModifierFromAttr(t, i) {
        var e = this.FKg.get(t);
        e && (e.delete(i), 0 === e.size && this.FKg.delete(t), this.$Kg(t))
    }
    $Kg(t) {
        var i = t.GetBaseValue(),
            s = this.FKg.get(t);
        let r = i;
        if (s && 0 < s.size) {
            let t = void 0,
                i = 1,
                e = 0;
            for (const o of s.values()) switch (o.Type) {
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
    AddSkillModifier(t, i) {
        this.jKg.set(t, i)
    }
    ClearAllSkillModifiers() {
        for (var [t, i] of this.jKg) this.RemoveModifierFromAttr(t, i);
        this.jKg.clear()
    }
    Destroy() {
        this.FKg.clear(), this.VKg.clear(), this.HKg.clear()
    }
}
exports.DropCatchGameplayModifierMgr = DropCatchGameplayModifierMgr;
//# sourceMappingURL=DropCatchGameplayModifierMgr.js.map