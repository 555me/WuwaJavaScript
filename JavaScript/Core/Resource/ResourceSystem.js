"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ResourceSystem = exports.ASYNC_LOAD_TIMEOUT_MS = exports.SYNC_LOAD_PRIORITY = exports.WAIT_RENDER_ASSET_DURATION = exports.RENDER_ASSETS_TIMEOUT = exports.RENDER_ASSETS_RADIUS = exports.STREAMING_SOURCE_RADIUS = exports.CHECK_RENDERASSETS_INTERVAL = exports.CHECK_STREAMING_INTERVAL = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../Common/Info"),
    Log_1 = require("../Common/Log"),
    Stats_1 = require("../Common/Stats"),
    PriorityQueue_1 = require("../Container/PriorityQueue"),
    ClassDefine_1 = require("../Define/ClassDefine"),
    GameBudgetInterfaceController_1 = require("../GameBudgetAllocator/GameBudgetInterfaceController"),
    TimeLimit_1 = require("../Performance/TimeLimit"),
    TimerSystem_1 = require("../Timer/TimerSystem"),
    FNameUtil_1 = require("../Utils/FNameUtil"),
    RESET_TIME = (exports.CHECK_STREAMING_INTERVAL = 100, exports.CHECK_RENDERASSETS_INTERVAL = 100, exports.STREAMING_SOURCE_RADIUS = 7e3, exports.RENDER_ASSETS_RADIUS = 7e3, exports.RENDER_ASSETS_TIMEOUT = 4e4, exports.WAIT_RENDER_ASSET_DURATION = 42, exports.SYNC_LOAD_PRIORITY = 1073741823, exports.ASYNC_LOAD_TIMEOUT_MS = 6e4, 18e4),
    RESET_TIME_PIE = 9e5;
class LoadCallbackTask {
    constructor(e, s, t, o) {
        this.Id = e, this.Priority = s, this.TimeoutTimer = t, this.Callback = o
    }
}
class ResourceSystem {
    static GetLoadMode() {
        return this.Iwa
    }
    static IsLoadingReasonNotEmpty(e) {
        return ResourceSystem.uJ.get(e)
    }
    static IsMemoryTagOpen() {
        return this.Sem
    }
    static Initialize() {
        (0, puerts_1.registerLoadType)(e => {
            ResourceSystem.jY(e)
        }), ResourceSystem.Sem = !cpp_1.KuroApplication.IsBuildShipping(), ResourceSystem.WY = new UE.KuroResourceManager, ResourceSystem.WY.LoadResourceDelegate.Bind(e => {
            ResourceSystem.KY(e)
        }), ResourceSystem.Bxa.clear(), ResourceSystem.XY.clear(), ResourceSystem.$Y = cpp_1.KuroApplication.IsAsyncLoadingThreadEnabled()
    }
    static SetCallbackTimeLimit(e) {
        ResourceSystem.YY.TimeLimit = 1e3 * e
    }
    static UpdateDelayCallback(e = !0) {
        if (ResourceSystem.JY.Start(), !ResourceSystem.LBn) {
            for (ResourceSystem.LBn = !0; !ResourceSystem.zY.Empty && !ResourceSystem.YY.IsTimeLimitExceeded();) {
                var s = ResourceSystem.zY.Pop();
                ResourceSystem.ZY.delete(s.Id) ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Resource", 1, "预加载回调执行失败，任务已被取消", ["ResourceSystem.DelayTaskQueue.Empty", ResourceSystem.zY.Empty], ["IsTimeLimitExceeded", ResourceSystem.YY.IsTimeLimitExceeded()]) : s.Callback()
            }
            e && ResourceSystem.YY.ResetCost(), ResourceSystem.LBn = !1
        }
        ResourceSystem.JY.Stop()
    }
    static eJ(s, t, e = "js_undefined") {
        0 === s.size && t?.();
        const o = Date.now();
        for (const r of s) ResourceSystem.LoadTypeAsync(r, () => {
            var e;
            s.delete(r), 0 === s.size && (e = Date.now(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Resource", 1, "预加载类型结束 ", ["count", s.size], ["cost", e - o]), t?.())
        }, e)
    }
    static PreloadSimpleTypes(e = void 0) {
        var s = new Set;
        for (const t in ClassDefine_1.typeDefined) ResourceSystem.XY.has(t) || 0 === ClassDefine_1.typeDefined[t][2] && 0 !== ClassDefine_1.typeDefined[t][0] && s.add(t);
        ResourceSystem.eJ(s, e, "PreloadSimpleTypes")
    }
    static PreloadOtherTypes(e = void 0) {
        var s = new Set;
        for (const t in ClassDefine_1.typeDefined) ResourceSystem.XY.has(t) || 0 === ClassDefine_1.typeDefined[t][2] && s.add(t);
        ResourceSystem.eJ(s, e, "PreloadOtherTypes")
    }
    static iJ(e) {
        var s = ClassDefine_1.typeDefined[e];
        return s || Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "该类型没有注册", ["name", e]), s
    }
    static oJ(e, s) {
        var t = s[1];
        if (t) {
            if (0 !== t.length) return t;
            Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "加载类型路径长度为零", ["name", e], ["type", s[0]])
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "加载类型路径为空", ["name", e], ["type", s[0]])
    }
    static jY(s) {
        if (!ResourceSystem.XY.has(s)) {
            var t = ResourceSystem.iJ(s);
            if (t) {
                1 === t[2] && Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 62, "异步加载的类型不允许走同步加载，请先异步加载", ["type", s]);
                var o = ResourceSystem.oJ(s, t);
                if (o) {
                    var r = t[0];
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("Resource", 1, "运行时加载类型", ["name", s], ["type", r], ["path", o]);
                    let e = void 0;
                    switch (r) {
                        case 0:
                            e = ResourceSystem.Load(o, UE.BlueprintGeneratedClass);
                            break;
                        case 1:
                            e = ResourceSystem.Load(o, UE.UserDefinedStruct);
                            break;
                        case 2:
                            e = ResourceSystem.Load(o, UE.UserDefinedEnum);
                            break;
                        default:
                            return void(Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "加载类型错误", ["name", s], ["type", r], ["path", o]))
                    }
                    e ? ResourceSystem.XY.set(s, e) : Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "加载类型失败", ["name", s], ["type", r], ["path", o])
                }
            }
        }
    }
    static GetLoadedType(e) {
        return ResourceSystem.XY.has(e) || Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "获取已加载类型失败，调用前请先加载", ["name", e]), ResourceSystem.XY.get(e)
    }
    static LoadTypeAsync(t, o, e = "js_undefined") {
        if (ResourceSystem.XY.has(t)) o();
        else {
            var s = ResourceSystem.iJ(t);
            if (s) {
                var r = ResourceSystem.oJ(t, s);
                if (r) {
                    const i = s[0];
                    var a = (e, s) => {
                        e ? ResourceSystem.XY.set(t, e) : Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "异步加载类型失败", ["name", t], ["type", i], ["path", s]), o()
                    };
                    switch (i) {
                        case 0:
                            ResourceSystem.LoadAsync(r, UE.BlueprintGeneratedClass, a, 100, e);
                            break;
                        case 1:
                            ResourceSystem.LoadAsync(r, UE.UserDefinedStruct, a, 100, e);
                            break;
                        case 2:
                            ResourceSystem.LoadAsync(r, UE.UserDefinedEnum, a, 100, e);
                            break;
                        default:
                            Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "异步加载类型错误", ["name", t], ["type", i], ["path", r]), o()
                    }
                }
            }
        }
    }
    static KY(e) {
        var s = ResourceSystem.Bxa.get(e);
        s && (ResourceSystem.Bxa.delete(e), ResourceSystem.zY.Push(s), ResourceSystem.UpdateDelayCallback(!1))
    }
    static rJ(e) {
        return e ? 0 === e.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "路径长度为零", ["path", e]), !1) : !!e.startsWith("/") || (Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "传入资源路径不符合规范", ["path", e]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "路径为空"), !1)
    }
    static nJ(e, s) {
        if (ResourceSystem.rJ(e))
            if (s) {
                var t = s.StaticClass();
                if (t) {
                    if (t.IsValid()) return t;
                    Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "传入类型获取到的 UE Class 无效", ["path", e], ["type", s])
                } else Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "传入类型获取到的 UE Class 为空", ["path", e], ["type", s])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "传入类型为空", ["path", e])
    }
    static Ed(e, s, t) {
        var o = ResourceSystem.WY.GetAsset(s);
        if (ResourceSystem.WY.Release(s), ResourceSystem.sJ(o, e, t)) return o
    }
    static sJ(e, s, t) {
        return e ? e.IsValid() ? !!e.IsA(t) || (Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "传入类型与资产类型不匹配", ["path", s], ["type", t.GetName()], ["asset", e.GetClass().GetName()]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "资源加载资产无效", ["path", s]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "资源加载资产为空", ["path", s]), !1)
    }
    static Load(s, t, o = "js_undefined") {
        ResourceSystem.aJ.Start();
        var r = Stats_1.Stat.CreateNoFlameGraph("RS.Load-" + s),
            t = (r.Start(), ResourceSystem.nJ(s, t));
        if (t) {
            var a = ++ResourceSystem.hJ;
            let e = -1;
            if (-1 !== (e = ResourceSystem.Sem ? (o = FNameUtil_1.FNameUtil.GetDynamicFName(o), ResourceSystem.WY.LoadWithIdAndTag(s, a, o)) : ResourceSystem.WY.LoadWithId(s, a))) return o = ResourceSystem.Ed(s, a, t), r.Stop(), ResourceSystem.aJ.Stop(), o;
            Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "资源加载异常", ["path", s])
        }
        r.Stop(), ResourceSystem.aJ.Stop()
    }
    static GetLoadedAsset(e, s) {
        s = ResourceSystem.nJ(e, s);
        if (s) {
            var t = ResourceSystem.WY.GetLoadedAsset(e);
            if (ResourceSystem.sJ(t, e, s)) return t
        }
    }
    static CheckAssetLoaded(e, s) {
        s = ResourceSystem.nJ(e, s);
        return !!s && !(!(e = ResourceSystem.WY.GetLoadedAsset(e))?.IsValid() || !e.IsA(s))
    }
    static LoadAsync(e, s, t, o = 100, r = "js_undefined") {
        ResourceSystem.lJ.Start();
        var a = Stats_1.Stat.CreateNoFlameGraph("RS.LoadAsync-" + e);
        if (a.Start(), !t) return Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "资源加载回调方法为空", ["path", e]), a.Stop(), ResourceSystem.lJ.Stop(), ResourceSystem.InvalidId;
        if (o < 100 || 106 <= o) return Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "资源加载优先级错误", ["path", e], ["priority", o]), a.Stop(), ResourceSystem.lJ.Stop(), ResourceSystem.InvalidId;
        let i = ++ResourceSystem.hJ;
        const c = void 0,
            m = ResourceSystem.nJ(e, s);
        if (!m) return ResourceSystem.zY.Push(new LoadCallbackTask(i, o, void 0, () => {
            ResourceSystem.bxa(t, void 0, e, c)
        })), a.Stop(), ResourceSystem.lJ.Stop(), ResourceSystem.InvalidId;
        let u = -1;
        switch (u = ResourceSystem.Sem ? (s = FNameUtil_1.FNameUtil.GetDynamicFName(r), ResourceSystem.WY.LoadAsyncWithIdAndTag(e, i, o, s)) : ResourceSystem.WY.LoadAsyncWithId(e, i, o)) {
            case -1:
                Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "资源加载错误", ["path", e]), ResourceSystem.zY.Push(new LoadCallbackTask(i, o, void 0, () => {
                    ResourceSystem.bxa(t, void 0, e, c)
                })), i = ResourceSystem.InvalidId;
                break;
            case 0: {
                const n = TimerSystem_1.GameplayTimerSystem.Delay(() => {
                    Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 30, "资源加载超时", ["path", e])
                }, exports.ASYNC_LOAD_TIMEOUT_MS);
                ResourceSystem.Bxa.set(i, new LoadCallbackTask(i, o, n, () => {
                    n?.Valid() && TimerSystem_1.GameplayTimerSystem.Remove(n), ResourceSystem.bxa(t, ResourceSystem.Ed(e, i, m), e, c)
                }))
            }
            break;
            case 1:
                ResourceSystem.zY.Push(new LoadCallbackTask(i, o, void 0, () => {
                    ResourceSystem.bxa(t, ResourceSystem.Ed(e, i, m), e, c)
                })), ResourceSystem.UpdateDelayCallback(!1)
        }
        return a.Stop(), ResourceSystem.lJ.Stop(), i
    }
    static bxa(e, s, t, o) {
        var r = cpp_1.KuroTime.GetMicroseconds64();
        ResourceSystem._J.Start(), o?.Start();
        try {
            e(s, t)
        } catch (e) {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Resource", 1, "资源加载回调方法执行异常", e, ["path", t], ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Resource", 1, "资源加载回调方法执行异常", ["path", t], ["error", e])
        }
        o?.Stop(), ResourceSystem._J.Stop();
        e = cpp_1.KuroTime.GetMicroseconds64();
        ResourceSystem.YY.AddCost(e - r)
    }
    static CancelAsyncLoad(e) {
        ResourceSystem.WY.Release(e);
        var s = ResourceSystem.Bxa.get(e);
        void 0 !== s ? (s.TimeoutTimer?.Valid() && TimerSystem_1.GameplayTimerSystem.Remove(s.TimeoutTimer), ResourceSystem.Bxa.delete(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Resource", 30, "取消Loading中的异步加载", ["id", e])) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Resource", 30, "取消等待回调的异步加载", ["id", e]), ResourceSystem.ZY.add(e))
    }
    static IsAsyncLoadingThreadEnabled() {
        return ResourceSystem.$Y
    }
    static SetLoadModeInLoading(e, s) {
        var t;
        s && 0 !== s.length ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 4, "[SetLoadMode]InLoading", ["Reason", s]), ResourceSystem.uJ.has(s) ? (t = ResourceSystem.uJ.get(s), ResourceSystem.uJ.set(s, ++t)) : (ResourceSystem.uJ.set(s, 1), 1 < ResourceSystem.uJ.size || (ResourceSystem.FUa ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameMode", 38, "进入 LoadModeInLoading 忽略，因为处于强制游戏模式中。") : this.SFa(e)))) : Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 3, "SetLoadModeInLoading reason 为空")
    }
    static SetLoadModeInGame(e, s) {
        var t = ResourceSystem.uJ.get(s);
        t ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 4, "[SetLoadMode]:InGame", ["Reason", s]), 1 < t ? ResourceSystem.uJ.set(s, t - 1) : ResourceSystem.uJ.delete(s), 0 < ResourceSystem.uJ.size || (ResourceSystem.FUa ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameMode", 38, "退出 LoadModeInLoading 忽略，因为处于强制游戏模式中。") : this.EFa(e))) : Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 3, "SetLoadModeInGame reason 不成对", ["Reason", s], ["Count", t])
    }
    static SetForceLoadModeInGame(e, s) {
        (ResourceSystem.FUa = s) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameMode", 38, "开启 ForceLoadModeInGame"), this.EFa(e)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameMode", 38, "退出 ForceLoadModeInGame"), 0 < ResourceSystem.uJ.size && this.SFa(e))
    }
    static SetLoadModeInDataLayerTransition(e, s) {
        this.FUa ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameMode", 39, "进入 DataLayerTransition 模式忽略，因为处于强制游戏模式中。") : 2 !== this.Iwa ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameMode", 39, "进入 DataLayerTransition 模式忽略，因为当前LoadMode不是InGame。") : s ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameMode", 39, "开启 LoadModeInDataLayerTransition"), this.dZf(e)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameMode", 39, "退出 LoadModeInDataLayerTransition"), !this.FUa && 0 < this.uJ.size ? this.SFa(e) : this.EFa(e))
    }
    static dZf(e) {
        cpp_1.FKuroPerfSightHelper.EndExtTag("InLoadingMode"), Info_1.Info.IsPlayInEditor ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.AsyncLoadingTimeLimit 2500"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.LevelStreamingActorsUpdateTimeLimit 500"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "wp.Runtime.MaxLoadingStreamingCells 100")) : (UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.AsyncLoadingTimeLimit 10"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.LevelStreamingActorsUpdateTimeLimit 10"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "wp.Runtime.MaxLoadingStreamingCells 8")), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "wp.Runtime.BlockOnSlowStreaming 1"), ResourceSystem.SetCallbackTimeLimit(5), GameBudgetInterfaceController_1.GameBudgetInterfaceController.UpdateMinUpdateFifoBudgetTime(3), this.Ska && TimerSystem_1.GameplayTimerSystem.Remove(this.Ska);
        e = Info_1.Info.IsPlayInEditor ? RESET_TIME_PIE : RESET_TIME;
        this.Ska = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.Ska = void 0, this.ResetLoadMode(Info_1.Info.GameInstance)
        }, e, void 0, "ResetLoadModeTimer", !1), this.Iwa = 3
    }
    static EFa(e) {
        ResourceSystem.mJ.Start(), cpp_1.FKuroPerfSightHelper.EndExtTag("InLoadingMode"), Info_1.Info.IsPlayInEditor ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.AsyncLoadingTimeLimit 20"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.LevelStreamingActorsUpdateTimeLimit 20")) : (UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.AsyncLoadingTimeLimit 5"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.LevelStreamingActorsUpdateTimeLimit 5")), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "wp.Runtime.MaxLoadingStreamingCells 4"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "wp.Runtime.BlockOnSlowStreaming 1"), ResourceSystem.SetCallbackTimeLimit(5), GameBudgetInterfaceController_1.GameBudgetInterfaceController.UpdateMinUpdateFifoBudgetTime(3), this.Ska && (TimerSystem_1.GameplayTimerSystem.Remove(this.Ska), this.Ska = void 0), this.Iwa = 2, ResourceSystem.mJ.Stop()
    }
    static SFa(e) {
        ResourceSystem.cJ.Start(), cpp_1.FKuroPerfSightHelper.BeginExtTag("InLoadingMode"), Info_1.Info.IsPlayInEditor ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.AsyncLoadingTimeLimit 5000"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.LevelStreamingActorsUpdateTimeLimit 1000"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "wp.Runtime.MaxLoadingStreamingCells 200")) : (UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.AsyncLoadingTimeLimit 50"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.LevelStreamingActorsUpdateTimeLimit 1000"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "wp.Runtime.MaxLoadingStreamingCells 40")), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "wp.Runtime.BlockOnSlowStreaming 0"), ResourceSystem.SetCallbackTimeLimit(0), GameBudgetInterfaceController_1.GameBudgetInterfaceController.UpdateMinUpdateFifoBudgetTime(9999), this.Ska && TimerSystem_1.GameplayTimerSystem.Remove(this.Ska);
        e = Info_1.Info.IsPlayInEditor ? RESET_TIME_PIE : RESET_TIME;
        this.Ska = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.Ska = void 0, this.ResetLoadMode(Info_1.Info.GameInstance)
        }, e, void 0, "ResetLoadModeTimer", !1), this.Iwa = 1, ResourceSystem.cJ.Stop()
    }
    static ResetLoadMode(e, s = !1) {
        2 !== this.Iwa && (s ? Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 4, "处于InLoading加载模式，进入战斗保底", ["LoadingReasonMap", this.uJ]) : Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 4, "长时间处于InLoading加载模式，触发保底", ["LoadingReasonMap", this.uJ]), ResourceSystem.Eka(), ResourceSystem.EFa(e))
    }
    static Eka() {
        ResourceSystem.uJ.clear()
    }
    static DebugDumpLoadingAssets() {
        ResourceSystem.WY.DebugDumpLoadingAssets()
    }
}(exports.ResourceSystem = ResourceSystem).WY = void 0, ResourceSystem.Bxa = new Map, ResourceSystem.zY = new PriorityQueue_1.PriorityQueue((e, s) => e.Priority === s.Priority ? e.Id - s.Id : s.Priority - e.Priority), ResourceSystem.ZY = new Set, ResourceSystem.YY = new TimeLimit_1.TimeLimit, ResourceSystem.LBn = !1, ResourceSystem.FUa = !1, ResourceSystem.XY = new Map, ResourceSystem.aJ = Stats_1.Stat.Create("RS.Load"), ResourceSystem.lJ = Stats_1.Stat.Create("RS.LoadASync"), ResourceSystem._J = Stats_1.Stat.Create("RS.LoadAsyncCallback"), ResourceSystem.JY = Stats_1.Stat.Create("RS.UpdateDelayCallback"), ResourceSystem.cJ = Stats_1.Stat.Create("RS.SetLoadModeInLoading"), ResourceSystem.mJ = Stats_1.Stat.Create("RS.SetLoadModeInGame"), ResourceSystem.hJ = 0, ResourceSystem.$Y = !1, ResourceSystem.InvalidId = -1, ResourceSystem.uJ = new Map, ResourceSystem.Ska = void 0, ResourceSystem.Iwa = 0, ResourceSystem.Sem = !0, ResourceSystem.Initialize();
//# sourceMappingURL=ResourceSystem.js.map