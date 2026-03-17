"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayModifierMgr = void 0;
const TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr");
class DropCatchGameplayModifierMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr {
    constructor() {
        super(...arguments), this.tKg = new Map, this.iKg = 0, this.rKg = new Set, this.oKg = new Set, this.nKg = new Map
    }
    Init() {
        this.tKg.clear(), this.iKg = 0, this.rKg.clear(), this.oKg.clear()
    }
    OnTick(i) {
        this.rKg.clear();
        for (var [e, s] of this.tKg) {
            this.oKg.clear();
            let t = !1;
            for (var [r, o] of s) !o.Duration || o.Duration <= 0 || (o.Duration -= i, o.Duration <= 0 && (this.oKg.add(r), t = !0));
            for (const a of this.oKg) s.delete(a);
            t && this.rKg.add(e)
        }
        for (const t of this.rKg) this.sKg(t)
    }
    AddModifierToAttr(t, i, e, s) {
        let r = this.tKg.get(t),
            o = (r || (r = new Map, this.tKg.set(t, r)), s);
        o && (o *= TimeUtil_1.TimeUtil.InverseMillisecond);
        s = ++this.iKg;
        return r.set(s, {
            Type: i,
            Value: e,
            Duration: o
        }), this.sKg(t), s
    }
    RemoveModifierFromAttr(t, i) {
        var e = this.tKg.get(t);
        e && (e.delete(i), 0 === e.size && this.tKg.delete(t), this.sKg(t))
    }
    sKg(t) {
        var i = t.GetBaseValue(),
            s = this.tKg.get(t);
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
        this.nKg.set(t, i)
    }
    ClearAllSkillModifiers() {
        for (var [t, i] of this.nKg) this.RemoveModifierFromAttr(t, i);
        this.nKg.clear()
    }
    Destroy() {
        this.tKg.clear(), this.rKg.clear(), this.oKg.clear()
    }
}
exports.DropCatchGameplayModifierMgr = DropCatchGameplayModifierMgr;
//# sourceMappingURL=DropCatchGameplayModifierMgr.js.map