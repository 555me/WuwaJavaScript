"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LoadModeManager = void 0;
const Info_1 = require("../../Common/Info");
Log_1 = require("../../Common/Log");
TimerSystem_1 = require("../../Timer/TimerSystem");
LoadModeHandlers_1 = require("./LoadModeHandlers");
RESET_TIME = 18e4;
RESET_TIME_PIE = 9e5;
loadModeToDataRecord = {
    None:
    {
        Priority: -1,
        SharedStayTimeLimit: -1,
        HandlerCtor: LoadModeHandlers_1.LoadModeHandlerNone
    },
    InGame:
    {
        Priority: 0,
        SharedStayTimeLimit: -1,
        HandlerCtor: LoadModeHandlers_1.LoadModeHandlerInGame
    },
    InGameLoading:
    {
        Priority: 5,
        get SharedStayTimeLimit()
        {
            return Info_1.Info.IsPlayInEditor ? RESET_TIME_PIE : RESET_TIME
        },
        HandlerCtor: LoadModeHandlers_1.LoadModeHandlerInGameLoading
    },
    Loading:
    {
        Priority: 10,
        get SharedStayTimeLimit()
        {
            return Info_1.Info.IsPlayInEditor ? RESET_TIME_PIE : RESET_TIME
        },
        HandlerCtor: LoadModeHandlers_1.LoadModeHandlerLoading
    },
    ForceInGame:
    {
        Priority: 99,
        SharedStayTimeLimit: -1,
        HandlerCtor: LoadModeHandlers_1.LoadModeHandlerInGame
    }
};
class LoadModeManager
{
    static mVg(e)
    {
        var o = this.fVg.get(loadModeToDataRecord[e].HandlerCtor);
        return o || (o = new(e = loadModeToDataRecord[e].HandlerCtor); this.fVg.set(e, o)), o
    }
    static gVg()
    {
        this.CVg(this.pVg())
    }
    static pVg()
    {
        let e = "InGame";
        for (const o of this.vVg.values()) loadModeToDataRecord[o].Priority > loadModeToDataRecord[e].Priority && (e = o);
        return e
    }
    static CVg(e)
    {
        if (e !== this.Iwa)
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 40, "[LoadModeManager] UpdateLoadMode", ["OldLoadMode";
this.Iwa], ["NewLoadMode", e]);
            this.mVg(this.Iwa).ExitMode(Info_1.Info.GameInstance);
            this.Iwa = e;
            this.mVg(e).EnterMode(Info_1.Info.GameInstance);
            this.yVg();
            for (const o of [...this.l9M]) o(e)
        }
    }
    static yVg()
    {
        this.SVg();
        var e = loadModeToDataRecord[this.Iwa].SharedStayTimeLimit;
        0 < e && this.MVg(e)
    }
    static MVg(e)
    {
        this.SVg();
        this.EVg = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 40, "[LoadModeManager] 长时间处于限时LoadMode中，触发超时重置保底", ["LoadMode";
this.Iwa]);
            this.SVg();
            this.ClearReasonAndResetLoadMode("LoadModeManager内部超时重置保底")
        }, e, void 0, "LoadModeResetTimer", !1)
    }
    static SVg()
    {
        this.EVg && TimerSystem_1.GameplayTimerSystem.Has(this.EVg) && TimerSystem_1.GameplayTimerSystem.Remove(this.EVg);
        this.EVg = void 0
    }
    static AddLoadModeAppliedListener(e)
    {
        this.l9M.add(e)
    }
    static RemoveLoadModeAppliedListener(e)
    {
        this.l9M.delete(e)
    }
    static GetLoadMode()
    {
        return this.Iwa
    }
    static SetLoadModeByReason(e, o)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 40, "[LoadModeManager] SetLoadModeByReason", ["LoadMode", e], ["Reason", o]);
        let a = e;
        "None" === e && (Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 40, "[LoadModeManager] SetLoadModeByReason时发现传入了不允许外部设置的LoadMode，自动转为InGame", ["Reason", o]); a = "InGame"), "InGame" === a ? ("None" === this.Iwa || this.IsReasonTargetNotDefault(o) || Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 40, "[LoadModeManager] SetLoadModeByReason时发现不成对", ["TargetLoadMode", a], ["CurrentLoadMode";
this.vVg.get(o)], ["Reason", o]); this.vVg.delete(o)) : this.vVg.set(o, a);
        this.gVg()
    }
    static ResetLoadModeByReason(e)
    {
        this.SetLoadModeByReason("InGame", e)
    }
    static IsReasonTargetNotDefault(e)
    {
        e = this.vVg.get(e);
        return void 0 !== e && "InGame" !== e
    }
    static ClearReasonAndResetLoadMode(e)
    {
        (this.vVg.size || "InGame" !== this.GetLoadMode()) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameMode", 40, "[LoadModeManager] 调用了特殊接口清除所有设置LoadMode的原因并重置LoadMode", ["DebugReason", e], ["CurrentLoadMode";
this.GetLoadMode()], ["CurrentReasonMap";
this.vVg]);
        this.vVg.clear();
        this.gVg()
    }
    static IsLoadModeInGameOrForceInGame()
    {
        return "InGame" === this.Iwa || "ForceInGame" === this.Iwa
    }
}(exports.LoadModeManager = LoadModeManager).Iwa = "None";
LoadModeManager.l9M = new Set;
LoadModeManager.fVg = new Map;
LoadModeManager.vVg = new Map;
LoadModeManager.EVg = void 0;
//# sourceMappingURL=LoadModeManager.js.map
