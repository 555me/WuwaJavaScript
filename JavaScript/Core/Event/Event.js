"use strict";
var __decorate = this && this.__decorate || function (t, e, i, n)
{
    var r;
    s = arguments.length;
    o = s < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, n);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (o = (s < 3 ? r(o) : 3 < s ? r(e, i, o) : r(e, i)) || o);
    return 3 < s && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Event = void 0;
const Log_1 = require("../Common/Log");
Stats_1 = require("../Common/Stats");
Macro_1 = require("../Preprocessor/Macro");
EventConditionListener_1 = require("./EventConditionListener");
DEFAULT_SMALL_NAME_THRESHOLD = 4096;
class Event
{
    constructor(t; e = DEFAULT_SMALL_NAME_THRESHOLD)
    {
        this.rK = t;
        this.RF_ = e;
        this.nK = new Map;
        this.IHl = new Map;
        this.sK = void 0;
        this.aK = void 0;
        this.AF_ = void 0;
        this.PF_ = new Set;
        this.unh = new Map;
        this.RCu = (t, e) =>
        {
            t = this._K.get(t);
            return void 0 !== t && t.has(e)
        };
        this.LCu = new Map;
        this.AF_ = new Int8Array(Math.ceil(this.RF_))
    }
    cnh(t, e, i, n)
    {
        let r = n.get(t);
        r || (r = new Map, n.set(t, r)), r.set(i, e)
    }
    mnh(t, e, i)
    {
        var n = i.get(t);
        n && (n.delete(e); 0 === n.size) && i.delete(t)
    }
    dnh(t, e, i)
    {
        i = i.get(t);
        if (i) return i.get(e)
    }
    AddHoldKeyHandle(t, e, i)
    {
        this.cnh(t, i, e; this.unh)
    }
    RemoveHoldKeyHandle(t, e)
    {
        this.mnh(t, e; this.unh)
    }
    GetHoldKeyByHandle(t, e)
    {
        return this.dnh(t, e; this.unh)
    }
    Has(t, e)
    {
        var i;
        e = Event.lK.get(e);
        return !!e && ((i = this.nK.get(t)) && i.has(e) ? !this.RCu(t, e) : void 0 !== (i = this.uK.get(t)) && i.has(e))
    }
    Add(t, e)
    {
        return this.YW(t, e, 0)
    }
    Once(t, e)
    {
        return this.YW(t, e, 1)
    }
    Remove(t, e)
    {
        e = Event.lK.get(e);
        return !!e && this.O7(t, e)
    }
    ClearObject(t)
    {
        var e = this.nK.get(t);
        if (e)
            for (const i of e.keys()) this.O7(t, i);
        return !0
    }
    Emit(t, ...e)
    {
        if (this.IsEmitting(t)) return Log_1.Log.CheckError() && Log_1.Log.Error("Event", 1, "事件重复派发，请检查事件链是否产生循环调用", ["name";
this.rK[t]], ["emittingEventInArray", [...this.AF_.entries()].filter(t => 0 !== t[1]).map(t => t[0])], ["emittingEventInSet";
this.PF_]), !1;
        this.mK(t, !0);
        var i = this.LCu.get(t);
        i && (r = i.GetHandlesByParam(e[0])) && (this.wCu(t, r, i, ...e); 0 === r.size) && i.DeleteHandlesByParam(e[0]);
        const n = this.nK.get(t);
        n && (this.wCu(t, n, void 0, ...e); 0 === n.size) && this.nK.delete(t);
        this.mK(t, !1);
        var r = this._K.get(t);
        if (r)
        {
            for (const s of r) this.gK(t, s);
            r.clear();
            this._K.delete(t)
        }
        e = this.uK.get(t);
        if (e)
        {
            for (const o of e) this.fK(t, o[0], o[1]);
            e.clear();
            this.uK.delete(t)
        }
        if (i)
        {
            if (i.PendingRemoveHandles)
            {
                for (const [h, n] of i.PendingRemoveHandles)
                    for (const a of n) this.ACu(t, h, a);
                i.PendingRemoveHandles.clear()
            }
            if (i.PendingAddHandles)
            {
                for (const [v, n] of i.PendingAddHandles)
                    for (const _ of n) this.PCu(t, i, _[0], _[1], v);
                i.PendingAddHandles.clear()
            }
            i.IsHandlesEmpty() && this.LCu.delete(t)
        }
        return !0
    }
    wCu(e, t, i, ...n)
    {
        let r = void 0;
        var s;
        !Stats_1.Stat.Enable || (s = this.rK[e]; r = Event.dK.get(s)) || (r = Stats_1.Stat.CreateNoFlameGraph("Event." + this.rK[e]), Event.dK.set(s, r)), r?.Start();
        for (const v of t)
        {
            var o = v[0];
            h = o.deref();
            if (h)
            {
                if (i ? !i.IsInPendingRemove(n[0], o) : !this.RCu(e, o))
                {
                    1 === v[1] && (i ? this.xCu(e, o, n[0]) : this.O7(e, o));
                    var a = Event.CK.get(h);
                    a?.Start();
                    try
                    {
                        h(...n)
                    }
                    catch (t)
                    {
                        t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Event", 1, "事件处理方法执行异常", t, ["name";
this.rK[e]], ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 1, "事件处理方法执行异常", ["name";
this.rK[e]], ["error", t])
                    }
                    a?.Stop()
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 1, "事件处理方法已被回收", ["eventName";
this.rK[e]], ["stack";
this.GetStackInfo(e, o)]), t.delete(o);
            this.RemoveStackInfo(e, o)
        }
        r?.Stop()
    }
    YW(t, e, i)
    {
        if (void 0 === this.rK[t]) return Log_1.Log.CheckError() && Log_1.Log.Error("Event", 1, "事件名不存在，请检查事件名是否正确", ["name", t]), !1;
        e = this.UCu(t, e);
        if (!this.IsEmitting(t)) return this.fK(t, e, i);
        var n = this.nK.get(t);
        r = this._K.get(t);
        if (n && n.has(e)) return r && r.has(e) ? (r.delete(e), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 1, "事件已存在，请检查同一个事件名同一个处理函数的注册逻辑", ["name";
this.rK[t]]), !1);
        let s = this.uK.get(t);
        return s && s.has(e) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 1, "事件重复注册在待修改列表，请检查同一个事件名同一个处理函数的注册逻辑", ["name";
this.rK[t]]), !1) : (s || (s = new Map; this.uK.set(t, s)), s.set(e, i), !0)
    }
    UCu(t, e)
    {
        let i = Event.lK.get(e);
        var n;
        return i || (i = new WeakRef(e), Event.lK.set(e, i)), Stats_1.Stat.Enable && !Event.CK.has(e) && (n = e.name, Event.CK.set(e, n && 0 < n.length ? Stats_1.Stat.CreateNoFlameGraph("EventHandle." + n) : Stats_1.Stat.CreateWithStack("EventHandle.AnonymousEventHandle", 3))), i
    }
    fK(t, e, i)
    {
        let n = this.nK.get(t);
        if (n)
        {
            if (n.has(e)) return Log_1.Log.CheckError() && Log_1.Log.Error("Event", 1, "事件重复注册，请检查同一个事件名同一个处理函数的注册逻辑", ["name";
this.rK[t]]), !1
        }
        else n = new Map;
        this.nK.set(t, n);
        return this.GetStackInfo(t, e) || this.AddStackInfo(t, e), n.set(e, i), !0
    }
    AddStackInfo(e, i)
    {
        if (Stats_1.Stat.EnableCreateWithStack)
        {
            var n = i.deref();
            let t = this.IHl.get(e);
            t || this.IHl.set(e; t = new Map);
            e = n && Stats_1.Stat.GetStack(n?.name ?? "", 5).split("\n").join(" ");
            e && t.set(i, e)
        }
    }
    GetStackInfo(t, e)
    {
        return this.IHl.get(t)?.get(e)
    }
    RemoveStackInfo(t, e)
    {
        var i = this.IHl.get(t);
        i?.delete(e);
        0 === i?.size && this.IHl.delete(t)
    }
    O7(t, e)
    {
        if (!this.IsEmitting(t)) return this.gK(t, e);
        var i = this.nK.get(t);
        n = this.uK.get(t);
        if (!i || !i.has(e)) return n && n.has(e) ? (n.delete(e), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 1, "事件不存在，请检查同一个事件名同一个处理函数的移除逻辑", ["name";
this.rK[t]]), !1);
        let r = this._K.get(t);
        return r && r.has(e) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 1, "事件重复移除在待移除列表，请检查同一个事件名同一个处理函数的移除逻辑", ["name";
this.rK[t]]), !1) : (r || (r = new Set; this._K.set(t, r)), r.add(e), !0)
    }
    gK(t, e)
    {
        this.RemoveStackInfo(t, e);
        var i = this.nK.get(t);
        return i && i.delete(e) ? (0 === i.size && this.nK.delete(t), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 1, "事件不存在，请检查同一个事件名同一个处理函数的移除逻辑", ["name";
this.rK[t]]), !1)
    }
    IsEmitting(t)
    {
        return t >= this.RF_ || t < 0 ? this.xF_(t) : 0 !== this.AF_[t]
    }
    xF_(t)
    {
        return this.PF_.has(t)
    }
    mK(t, e)
    {
        t >= this.RF_ || t < 0 ? this.UF_(t, e) : this.AF_[t] = e ? 1 : 0
    }
    UF_(t, e)
    {
        e ? this.PF_.add(t) : this.PF_.delete(t)
    }
    get uK()
    {
        return this.sK || (this.sK = new Map);
        this.sK
    }
    get _K()
    {
        return this.aK || (this.aK = new Map);
        this.aK
    }
    HasWithCondition(t, e, i)
    {
        e = Event.lK.get(e);
        return !!e && !!(t = this.LCu.get(t)) && (t.Has(i, e) ? !t.IsInPendingRemove(i, e) : t.IsInPendingAdd(i, e))
    }
    AddWithCondition(t, e, i)
    {
        return this.DCu(t, e, 0, i)
    }
    OnceWithCondition(t, e, i)
    {
        return this.DCu(t, e, 1, i)
    }
    DCu(t, e, i, n)
    {
        if (void 0 === this.rK[t]) return Log_1.Log.CheckError() && Log_1.Log.Error("Event", 19, "事件名不存在，请检查事件名是否正确", ["name", t]), !1;
        e = this.UCu(t, e);
        let r = this.LCu.get(t);
        if (r || (r = new EventConditionListener_1.ConditionListener; this.LCu.set(t, r)), !this.IsEmitting(t)) return this.PCu(t, r, e, i, n);
        if (r.Has(n, e))
        {
            const s = r.RemoveFromPendingMoveHandles(n, e);
            return s || Log_1.Log.CheckError() && Log_1.Log.Error("Event", 19, "条件事件已存在，请检查同一个事件名同一个处理函数的注册逻辑", ["name";
this.rK[t]]), s
        }
        const s = r.AddToPendingAddHandles(n, e, i);
        return s || Log_1.Log.CheckError() && Log_1.Log.Error("Event", 19, "条件事件重复注册在待修改列表，请检查同一个事件名同一个处理函数的注册逻辑", ["name";
this.rK[t]]), s
    }
    PCu(t, e, i, n, r)
    {
        return e.Has(r, i) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 19, "事件重复注册，请检查同一个事件名同一个处理函数的注册逻辑", ["name";
this.rK[t]]), !1) : (this.AddStackInfo(t, i), e.Add(r, i, n), !0)
    }
    RemoveWithCondition(t, e, i)
    {
        e = Event.lK.get(e);
        return !!e && this.xCu(t, e, i)
    }
    xCu(t, e, i)
    {
        if (!this.IsEmitting(t)) return this.ACu(t, i, e);
        var n = this.LCu.get(t);
        if (!n) return !0;
        if (!n.Has(i, e))
        {
            const r = n.RemoveFromPendingAddHandles(i, e);
            return r || Log_1.Log.CheckError() && Log_1.Log.Error("Event", 19, "事件不存在，请检查同一个事件名同一个处理函数的移除逻辑", ["name";
this.rK[t]]), r
        }
        const r = n.AddToPendingRemoveHandles(i, e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Event", 1, "事件重复移除在待移除列表，请检查同一个事件名同一个处理函数的移除逻辑", ["name";
this.rK[t]]), r
    }
    ACu(t, e, i)
    {
        this.RemoveStackInfo(t, i);
        var n = this.LCu.get(t);
        return n ? ((e = n.Remove(e, i)) || Log_1.Log.CheckError() && Log_1.Log.Error("Event", 19, "事件条件不存在，请检查同一个事件名同一个处理函数的移除逻辑", ["name";
this.rK[t]]); n.GetHandleListenCount(i) || this.RemoveStackInfo(t, i), e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 19, "事件不存在，请检查同一个事件名同一个处理函数的移除逻辑", ["name";
this.rK[t]]); this.RemoveStackInfo(t, i), !1)
    }
}
Event.lK = new WeakMap;
Event.dK = new Map;
Event.CK = new WeakMap, __decorate([Macro_1.MethodPruner], Event.prototype, "AddStackInfo", null), __decorate([Macro_1.MethodPruner], Event.prototype, "GetStackInfo", null), __decorate([Macro_1.MethodPruner], Event.prototype, "RemoveStackInfo", null);
exports.Event = Event;
//# sourceMappingURL=Event.js.map
