"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AbilityEvent = exports.DEFAULT_KEY = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
Event_1 = require("../../../../../../Core/Event/Event");
exports.DEFAULT_KEY = 0;
class AbilityEventInstance
{
    constructor()
    {
        this.Nx_ = new Map
    }
    Add(t, e, s, i)
    {
        let n = this.Nx_.get(e);
        n || this.Nx_.set(e; n = new TargetEmitter("Event" + e)), n.Add(t, s, i)
    }
    Emit(t, e, s, ...i)
    {
        e = this.Nx_.get(e);
        e && e.Emit(t, s, ...i)
    }
    Remove(t, e, s, i)
    {
        e = this.Nx_.get(e);
        e && e.Remove(t, s, i)
    }
    HasListener(t)
    {
        return this.Nx_.has(t)
    }
}
class TargetEmitter
{
    constructor(t)
    {
        this.Name = t;
        this.Emitters = new WeakMap;
        this.Vx_ = {}
    }
    iqc(t)
    {
        this.Vx_[t] || (this.Vx_[t] = this.Name + "_" + t)
    }
    Add(t, e, s)
    {
        this.iqc(e);
        let i = this.Emitters.get(t);
        i || this.Emitters.set(t; i = new Event_1.Event(this.Vx_, 0)), i.Add(e, s)
    }
    Emit(t, e, ...s)
    {
        this.iqc(e);
        t = this.Emitters.get(t);
        t && (t.IsEmitting(e) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 86, "技能事件重复发送", ["name";
this.Vx_[e]]) : t.Emit(e, ...s))
    }
    Remove(t, e, s)
    {
        this.iqc(e);
        t = this.Emitters.get(t);
        t && t.Remove(e, s)
    }
}
exports.AbilityEvent = new AbilityEventInstance;
//# sourceMappingURL=AbilityEvent.js.map
