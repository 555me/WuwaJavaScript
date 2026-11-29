"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TickEffectPerformanceWithEntity = exports.TickEntitySkeletonProxyPerformance = exports.TickEffectPerformanceEx = exports.TickPerformanceEx = exports.EntityComponentTickPerformanceEx = exports.EntityTickPerformanceEx = void 0;
const cpp_1 = require("cpp");
Log_1 = require("../Common/Log");
PerformanceController_1 = require("./PerformanceController");

function EntityTickPerformanceEx(c)
{
    return (r, e, o) =>
    {
        const n = o.value;
        o.value = function (...r)
        {
            let e;
            if (PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest)
            {
                var o = cpp_1.KuroTime.GetMilliseconds64();
                try
                {
                    e = n.call(this, ...r)
                }
                catch (r)
                {
                    r instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Performance", 36, "Entity.Tick方法执行异常", r, ["error", r.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Performance", 36, "Entity.Tick方法执行异常", ["error", r ?? void 0])
                }
                var t = cpp_1.KuroTime.GetMilliseconds64();
                PerformanceController_1.PerformanceController.CollectTickPerformanceInfo("EntityTick" + this.Id, c, t - o)
            }
            else e = n.call(this, ...r);
            return e
        }
    }
}

function EntityComponentTickPerformanceEx(i)
{
    return (r, e, o) =>
    {
        const c = o.value;
        o.value = function (...r)
        {
            let e;
            if (PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest || PerformanceController_1.PerformanceController.IsPlayerPerformanceTest)
            {
                var o = cpp_1.KuroTime.GetMilliseconds64();
                try
                {
                    e = c.call(this, ...r)
                }
                catch (r)
                {
                    r instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Performance", 36, "EntityComp.Tick方法执行异常", r, ["error", r.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Performance", 36, "EntityComp.Tick方法执行异常", ["error", r ?? void 0])
                }
                var t = cpp_1.KuroTime.GetMilliseconds64();
                n = this;
                PerformanceController_1.PerformanceController.CollectComponentTickPerformanceInfo(n.Entity.Id, n.constructor.name; i === n.NeedTick, t - o)
            }
            else e = c.call(this, ...r);
            return e
        }
    }
}

function TickPerformanceEx(c, i; f = 1)
{
    return (r, e, o) =>
    {
        const n = o.value;
        o.value = function (...r)
        {
            let e;
            if (PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest || PerformanceController_1.PerformanceController.IsPlayerPerformanceTest)
            {
                var o = cpp_1.KuroTime.GetMilliseconds64();
                try
                {
                    e = n.call(this, ...r)
                }
                catch (r)
                {
                    r instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Performance", 36, "方法执行异常", r, ["error", r.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Performance", 36, "方法执行异常", ["error", r ?? void 0])
                }
                var t = cpp_1.KuroTime.GetMilliseconds64();
                PerformanceController_1.PerformanceController.CollectTickPerformanceInfo(c, i, t - o, f)
            }
            else e = n.call(this, ...r);
            return e
        }
    }
}

function TickEffectPerformanceEx(a; l = 1)
{
    return (r, e, o) =>
    {
        const f = o.value;
        o.value = function (...r)
        {
            let e;
            if (PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest || PerformanceController_1.PerformanceController.IsPlayerPerformanceTest)
            {
                var o = cpp_1.KuroTime.GetMilliseconds64();
                try
                {
                    e = f.call(this, ...r)
                }
                catch (r)
                {
                    r instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Performance", 36, "方法执行异常", r, ["error", r.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Performance", 36, "方法执行异常", ["error", r ?? void 0])
                }
                var t, n, c;
                i = cpp_1.KuroTime.GetMilliseconds64();
                0 === l && 0 !== e ? ([n, c] = ((t = this).DebugUpdate(e, !0); t.GetNiagaraParticleCount(e)), PerformanceController_1.PerformanceController.CollectEffectTickPerformanceInfo(t.GetPath(e), a, o, i, l, t.BornFrameCount(e), n, c)) : 1 === l && ([n, c] = (t = this).GetNiagaraParticleCount(), PerformanceController_1.PerformanceController.CollectEffectTickPerformanceInfo(t.Path, a, o, i, l, t.BornFrameCount, n, c))
            }
            else e = f.call(this, ...r);
            return e
        }
    }
}

function TickEntitySkeletonProxyPerformance()
{
    return (r, e, o) =>
    {
        const t = o.value;
        o.value = function (...r)
        {
            let e;
            if (PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest || PerformanceController_1.PerformanceController.IsPlayerPerformanceTest)
            {
                var o = cpp_1.KuroTime.GetMilliseconds64();
                try
                {
                    e = t.call(this, ...r)
                }
                catch (r)
                {
                    r instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Performance", 36, "方法执行异常", r, ["error", r.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Performance", 36, "方法执行异常", ["error", r ?? void 0])
                }
                o = cpp_1.KuroTime.GetMilliseconds64() - o;
                PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest ? PerformanceController_1.PerformanceController.CollectTickPerformanceInfo("EntityTick" + this.Entity.Id, !1, o) : PerformanceController_1.PerformanceController.CollectPlayerSkeletalTickPerformanceInfo("SkeletalTick"; this.Entity.Id, o)
            }
            else e = t.call(this, ...r);
            return e
        }
    }
}

function TickEffectPerformanceWithEntity()
{
    return (r, e, o) =>
    {
        const n = o.value;
        o.value = function (...r)
        {
            let e;
            if (PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest)
            {
                var o = cpp_1.KuroTime.GetMilliseconds64();
                try
                {
                    e = n.call(this, ...r)
                }
                catch (r)
                {
                    r instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Performance", 36, "方法执行异常", r, ["error", r.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Performance", 36, "方法执行异常", ["error", r ?? void 0])
                }
                var o = cpp_1.KuroTime.GetMilliseconds64() - o;
                t = this.GetOwnerEntityId();
                t && PerformanceController_1.PerformanceController.CollectTickPerformanceInfo("EntityTick" + t, !1, o)
            }
            else e = n.call(this, ...r);
            return e
        }
    }
}
exports.EntityTickPerformanceEx = EntityTickPerformanceEx;
exports.EntityComponentTickPerformanceEx = EntityComponentTickPerformanceEx;
exports.TickPerformanceEx = TickPerformanceEx;
exports.TickEffectPerformanceEx = TickEffectPerformanceEx;
exports.TickEntitySkeletonProxyPerformance = TickEntitySkeletonProxyPerformance;
exports.TickEffectPerformanceWithEntity = TickEffectPerformanceWithEntity;
//# sourceMappingURL=PerformanceDecorators.js.map
