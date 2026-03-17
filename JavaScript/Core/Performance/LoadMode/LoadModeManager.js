"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LoadModeManager = void 0;
const Info_1 = require("../../Common/Info"),
    Log_1 = require("../../Common/Log"),
    TimerSystem_1 = require("../../Timer/TimerSystem"),
    LoadModeHandlers_1 = require("./LoadModeHandlers"),
    RESET_TIME = 18e4,
    RESET_TIME_PIE = 9e5,
    loadModeToDataRecord = {
        None: {
            Priority: -1,
            SharedStayTimeLimit: -1,
            HandlerCtor: LoadModeHandlers_1.LoadModeHandlerNone
        },
        InGame: {
            Priority: 0,
            SharedStayTimeLimit: -1,
            HandlerCtor: LoadModeHandlers_1.LoadModeHandlerInGame
        },
        InGameLoading: {
            Priority: 5,
            get SharedStayTimeLimit() {
                return Info_1.Info.IsPlayInEditor ? RESET_TIME_PIE : RESET_TIME
            },
            HandlerCtor: LoadModeHandlers_1.LoadModeHandlerInGameLoading
        },
        Loading: {
            Priority: 10,
            get SharedStayTimeLimit() {
                return Info_1.Info.IsPlayInEditor ? RESET_TIME_PIE : RESET_TIME
            },
            HandlerCtor: LoadModeHandlers_1.LoadModeHandlerLoading
        },
        ForceInGame: {
            Priority: 99,
            SharedStayTimeLimit: -1,
            HandlerCtor: LoadModeHandlers_1.LoadModeHandlerInGame
        }
    };
class LoadModeManager {
    static G6g(e) {
        var o = this.F6g.get(loadModeToDataRecord[e].HandlerCtor);
        return o || (o = new(e = loadModeToDataRecord[e].HandlerCtor), this.F6g.set(e, o)), o
    }
    static N6g() {
        this.V6g(this.H6g())
    }
    static H6g() {
        let e = "InGame";
        for (const o of this.j6g.values()) loadModeToDataRecord[o].Priority > loadModeToDataRecord[e].Priority && (e = o);
        return e
    }
    static V6g(e) {
        e !== this.Iwa && (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 39, "[LoadModeManager] UpdateLoadMode", ["OldLoadMode", this.Iwa], ["NewLoadMode", e]), this.G6g(this.Iwa).ExitMode(Info_1.Info.GameInstance), this.Iwa = e, this.G6g(e).EnterMode(Info_1.Info.GameInstance), this.$6g())
    }
    static $6g() {
        this.W6g();
        var e = loadModeToDataRecord[this.Iwa].SharedStayTimeLimit;
        0 < e && this.Q6g(e)
    }
    static Q6g(e) {
        this.W6g(), this.K6g = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 39, "[LoadModeManager] 长时间处于限时LoadMode中，触发超时重置保底", ["LoadMode", this.Iwa]), this.W6g(), this.ClearReasonAndResetLoadMode("LoadModeManager内部超时重置保底")
        }, e, void 0, "LoadModeResetTimer", !1)
    }
    static W6g() {
        this.K6g && TimerSystem_1.GameplayTimerSystem.Has(this.K6g) && TimerSystem_1.GameplayTimerSystem.Remove(this.K6g), this.K6g = void 0
    }
    static GetLoadMode() {
        return this.Iwa
    }
    static SetLoadModeByReason(e, o) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 39, "[LoadModeManager] SetLoadModeByReason", ["LoadMode", e], ["Reason", o]);
        let a = e;
        "None" === e && (Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 39, "[LoadModeManager] SetLoadModeByReason时发现传入了不允许外部设置的LoadMode，自动转为InGame", ["Reason", o]), a = "InGame"), "InGame" === a ? ("None" === this.Iwa || this.IsReasonTargetNotDefault(o) || Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 39, "[LoadModeManager] SetLoadModeByReason时发现不成对", ["TargetLoadMode", a], ["CurrentLoadMode", this.j6g.get(o)], ["Reason", o]), this.j6g.delete(o)) : this.j6g.set(o, a), this.N6g()
    }
    static ResetLoadModeByReason(e) {
        this.SetLoadModeByReason("InGame", e)
    }
    static IsReasonTargetNotDefault(e) {
        e = this.j6g.get(e);
        return void 0 !== e && "InGame" !== e
    }
    static ClearReasonAndResetLoadMode(e) {
        (this.j6g.size || "InGame" !== this.GetLoadMode()) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameMode", 39, "[LoadModeManager] 调用了特殊接口清除所有设置LoadMode的原因并重置LoadMode", ["DebugReason", e], ["CurrentLoadMode", this.GetLoadMode()], ["CurrentReasonMap", this.j6g]), this.j6g.clear(), this.N6g()
    }
    static IsLoadModeInGameOrForceInGame() {
        return "InGame" === this.Iwa || "ForceInGame" === this.Iwa
    }
}(exports.LoadModeManager = LoadModeManager).Iwa = "None", LoadModeManager.F6g = new Map, LoadModeManager.j6g = new Map, LoadModeManager.K6g = void 0;
//# sourceMappingURL=LoadModeManager.js.map