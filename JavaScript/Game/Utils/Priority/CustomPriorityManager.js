"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CustomPriorityManager = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    PriorityQueue_1 = require("../../../Core/Container/PriorityQueue"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    DEBUG_KEY = "CustomPriorityManager";
class CustomPriorityManager {
    constructor(t) {
        this.L7g = t, this.m7 = new Map, this.c6g = new PriorityQueue_1.PriorityQueue((t, r) => {
            var e = this.m7.get(t),
                i = this.m7.get(r);
            return e && i ? e.Priority - i.Priority : (this.jIo(`[Compare] config not registered for ${t} or ` + r), 0)
        })
    }
    jIo(t, r = 0) {
        ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(DEBUG_KEY) < r || (0 === r ? Log_1.Log.Error : 1 === r ? Log_1.Log.Warn : Log_1.Log.Info).bind(Log_1.Log)("Container", 72, `[PriorityManager] [${this.L7g}] ` + t, ["Registry", [...this.m7.keys()]], ["Top", this.c6g.Empty ? void 0 : this.c6g.Top])
    }
    Register(i, s) {
        var t;
        return this.m7.has(i) ? (this.jIo(`[Register] enumValue [${i}] already registered`), !1) : void 0 === (t = s.Priority ?? ("number" == typeof i ? i : void 0)) ? (this.jIo(`[Register] String enum [${i}] must provide explicit Priority`), !1) : (this.m7.set(i, {
            Enable: s.Enable,
            Enum: i,
            Priority: t,
            EnterWrapper: (t, r, e) => (this.jIo(`[Enter] [Reentrant: ${t}] [Force: ${r}] [Reason: ${e}] [Enum: ${i}]`, 2), s.EnterCallback?.({
                IsReentrant: t,
                IsForce: r
            }) ?? !1),
            EnterReentrant: s.EnterReentrant,
            ForceEnterCallback: s.ForceEnterCallback,
            ExitWrapper: (t, r) => (this.jIo(`[Exit] [Force: ${t}] [Reason: ${r}] [Enum: ${i}]`, 2), s.ExitCallback?.({
                IsForce: t
            }) ?? !1),
            ForceExitCallback: s.ForceExitCallback
        }), s.Enable && this.TryEnter(i, "Register"), !0)
    }
    UnRegister(t) {
        this.TryExit(t, "UnRegister"), this.m7.delete(t)
    }
    ClearObject() {
        return this.TryExitAll("ClearObject"), this.m7.clear(), !0
    }
    TryEnter(t, r = "") {
        this.jIo(`[TryEnter] [${r}] [${t}]`, 2);
        var e = this.m7.get(t);
        if (!e) return this.jIo(`[TryEnter] [${r}] [${t}] not registered`), !1;
        e.Enable = !0;
        var i = this.c6g.Empty ? void 0 : this.c6g.Top;
        return i === t ? (e.EnterReentrant ? e.EnterWrapper(!0, !1, r + " [same as top]") : e.ForceEnterCallback && e.EnterWrapper(!1, !0, r + " [same as top]"), !1) : this.c6g.Has(t) ? (e.ForceEnterCallback && e.EnterWrapper(!1, !0, r + " [lower priority than top]"), !1) : (this.c6g.Push(t), i === this.c6g.Top ? (this.jIo(`[TryEnter] [${r}] [${t}] [with lower priority than current ${i}]`, 1), e.ForceEnterCallback && e.EnterWrapper(!1, !0, r + " [lower priority than top]"), !1) : (void 0 !== i && this.m7.get(i)?.ExitWrapper(!1, r), e.EnterWrapper(!1, !1, r), !0))
    }
    TryExit(t, r = "") {
        this.jIo(`[TryExit] [${r}] [${t}]`, 2);
        var e, i = this.m7.get(t);
        return i ? (i.Enable = !1, this.c6g.Has(t) ? (e = this.c6g.Empty ? void 0 : this.c6g.Top, this.c6g.Remove(t), t === e && (i?.ExitWrapper(!1, r), void 0 !== (e = this.c6g.Empty ? void 0 : this.c6g.Top)) && this.m7.get(e)?.EnterWrapper(!1, !1, r), !0) : (i.ForceExitCallback && i.ExitWrapper(!1, r + " [not in priority queue]"), !1)) : (this.jIo(`[Exit] [${r}] [${t}] not registered`), !1)
    }
    TryExitAll(t = "") {
        for (; !this.c6g.Empty;) {
            var r = this.c6g.Top;
            if (void 0 === r) break;
            this.TryExit(r, "TryExitAll: " + t)
        }
    }
}
exports.CustomPriorityManager = CustomPriorityManager;
//# sourceMappingURL=CustomPriorityManager.js.map