"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CapabilityController = void 0;
const Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
Stats_1 = require("../../Core/Common/Stats");
Time_1 = require("../../Core/Common/Time");
ControllerBase_1 = require("../../Core/Framework/ControllerBase");
TickSystem_1 = require("../../Core/Tick/TickSystem");
GameplayTagUtils_1 = require("../../Core/Utils/GameplayTagUtils");
ModelManager_1 = require("../Manager/ModelManager");
CapabilityCommonDefine_1 = require("./CapabilityCommonDefine");
class CapabilityController extends ControllerBase_1.ControllerBase
{
    static GetDebugger()
    {
        return ModelManager_1.ModelManager.CapabilityModel.Debugger
    }
    static OnClear()
    {
        this.uj0();
        var t = ModelManager_1.ModelManager.CapabilityModel;
        return t?.GroupScheduleCache.clear(), t?.BumpScheduleGeneration(), !0
    }
    static RegisterGameObject(t)
    {
        ModelManager_1.ModelManager.CapabilityModel.GameObjects.add(t), ModelManager_1.ModelManager.CapabilityModel.BumpScheduleGeneration()
    }
    static UnregisterGameObject(t)
    {
        ModelManager_1.ModelManager.CapabilityModel.GameObjects.delete(t), ModelManager_1.ModelManager.CapabilityModel.BumpScheduleGeneration()
    }
    static OnCapabilityAdded(t)
    {
        this.GetDebugger().LogEvent(Time_1.Time.NowSeconds, t, "Setup");
        this.cj0(t), ModelManager_1.ModelManager.CapabilityModel.BumpScheduleGeneration()
    }
    static OnCapabilityRemoved(t)
    {
        var i = this.GetDebugger();
        t.IsActive() && (i.LogEvent(Time_1.Time.NowSeconds, t, "OnDeactivated", "removed"), i.EndActiveSpan(Time_1.Time.NowSeconds, t)), ModelManager_1.ModelManager.CapabilityModel.BumpScheduleGeneration()
    }
    static OnCapabilityBlocked(t, i)
    {
        var e = this.GetDebugger();
        e.LogEvent(Time_1.Time.NowSeconds, t, "Blocked", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(i)), t.IsActive() && e.EndActiveSpan(Time_1.Time.NowSeconds, t)
    }
    static OnCapabilityUnblocked(t, i)
    {
        this.GetDebugger().LogEvent(Time_1.Time.NowSeconds, t, "Unblocked", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(i))
    }
    static OnTick(t)
    {
        Info_1.Info.IsBuildShipping || (0 < ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(CapabilityCommonDefine_1.CAPABILITY_DEBUG_KEY) ? ModelManager_1.ModelManager.CapabilityModel.TimelineDebugger?.Show() : ModelManager_1.ModelManager.CapabilityModel.TimelineDebugger?.Hide())
    }
    static TickHostDefaultGroup(t, i)
    {
        t.IsValid() && (this.gyv.Start(), 0 !== (t = this.fyv(t)).length && this.mj0(t, i); this.gyv.Stop())
    }
    static TickGroup(t, i)
    {
        this.Cyv.Start();
        t = this.pyv(t);
        0 !== t.length && this.mj0(t, i);
        this.Cyv.Stop()
    }
    static pyv(t)
    {
        var i = ModelManager_1.ModelManager.CapabilityModel;
        if (i.GroupScheduleCacheGeneration === i.ScheduleGeneration)
        {
            var e = i.GroupScheduleCache.get(t);
            if (void 0 !== e) return e
        }
        else i.GroupScheduleCache.clear();
        i.GroupScheduleCacheGeneration = i.ScheduleGeneration;
        this.vyv.Start();
        var a = [];
        for (const o of i.GameObjects)
            if (o.IsValid())
                for (const s of o.GetCapabilities().values())
                {
                    var r = this.dj0(s);
                    r.EffectiveGroup === t && a.push(r)
                }
        return a.sort((t, i) => t.EffectiveOrder - i.EffectiveOrder), i.GroupScheduleCache.set(t, a);
        this.vyv.Stop(), a
    }
    static fyv(t)
    {
        var i = ModelManager_1.ModelManager.CapabilityModel;
        e = i.HostDefaultScheduleCache.get(t);
        if (void 0 !== e && e.Generation === i.ScheduleGeneration) return e.Schedule;
        this.vyv.Start();
        var a = [];
        for (const o of t.GetCapabilities().values())
        {
            var r = this.dj0(o);
            void 0 === r.EffectiveGroup && a.push(r)
        }
        return a.sort((t, i) => t.EffectiveOrder - i.EffectiveOrder), i.HostDefaultScheduleCache.set(t,
        {
            Generation: i.ScheduleGeneration,
            Schedule: a
        });
        this.vyv.Stop(), a
    }
    static mj0(t, i)
    {
        this.yyv.Start();
        this.Syv.Start();
        for (const r of t)
        {
            var e = Time_1.Time.Now;
            try
            {
                r.Cap.PreTick(i)
            }
            catch (t)
            {
                this.ZYa("PreTick", r.Cap, t)
            }
            this.GetDebugger().LogEvent(Time_1.Time.NowSeconds, r.Cap, "PreTick", void 0, Time_1.Time.Now - e)
        }
        this.Syv.Stop();
        for (const o of t)
        {
            var a = o.Cap;
            a.IsActive() ? this.gj0(a, i) : this.fj0(a, i)
        }
        this.yyv.Stop()
    }
    static cj0(t)
    {
        t = t.GetConfig();
        void 0 !== t.TickGroup && this.Cj0(t.TickGroup), void 0 !== t.InactiveTickGroup && this.Cj0(t.InactiveTickGroup)
    }
    static Cj0(i)
    {
        var t;
        e = ModelManager_1.ModelManager.CapabilityModel;
        e.RegisteredTickGroups.has(i) || (t = CapabilityCommonDefine_1.ueTickingGroupName[i] ?? "Group" + i, void 0 !== (t = TickSystem_1.TickSystem.Add(t =>
        {
            this.TickGroup(i, t)
        }, "Capability_" + t, i, !1)) && e.RegisteredTickGroups.set(i, t.Id))
    }
    static uj0()
    {
        var t = ModelManager_1.ModelManager.CapabilityModel;
        for (const i of t.RegisteredTickGroups.values()) TickSystem_1.TickSystem.Remove(i);
        t.RegisteredTickGroups.clear()
    }
    static dj0(t)
    {
        var i = t.GetConfig();
        e = !t.IsActive() && void 0 !== i.InactiveTickGroup && void 0 !== i.InactiveTickGroupOrder;
        return {
            Cap: t,
            EffectiveGroup: e ? i.InactiveTickGroup : i.TickGroup,
            EffectiveOrder: e ? i.InactiveTickGroupOrder : i.TickGroupOrder
        }
    }
    static fj0(i, e)
    {
        if (!i.IsBlocked())
        {
            this.Myv.Start();
            var a = this.GetDebugger();
            let t = !1;
            try
            {
                t = i.ShouldActivate()
            }
            catch (t)
            {
                this.ZYa("ShouldActivate", i, t)
            }
            if (a.LogEvent(Time_1.Time.NowSeconds, i, "ShouldActivate", t ? "true" : "false"), t)
            {
                var r = i.GetConfig().InterruptsTags;
                0 < r.length && this.pj0(i, r);
                try
                {
                    i.OnActivated()
                }
                catch (t)
                {
                    this.ZYa("OnActivated", i, t)
                }
                i.InternalSetActive(), ModelManager_1.ModelManager.CapabilityModel.BumpScheduleGeneration(), a.LogEvent(Time_1.Time.NowSeconds, i, "OnActivated"), a.BeginActiveSpan(Time_1.Time.NowSeconds, i);
                this.gj0(i, e)
            }
            this.Myv.Stop()
        }
    }
    static pj0(i, e)
    {
        this.Eyv.Start();
        var a = this.GetDebugger();
        for (const o of i.OwnerGameObject?.GetCapabilities().values() ?? [])
            if (o !== i && o.IsActive())
            {
                var r = o.GetConfig().Tags;
                let t = !1;
                for (const s of e)
                    if (r.includes(s))
                    {
                        t = !0;
                        break
                    } if (t)
                {
                    a.LogEvent(Time_1.Time.NowSeconds, o, "Interrupted"; i.GetCapabilityId());
                    try
                    {
                        o.OnDeactivated()
                    }
                    catch (t)
                    {
                        this.ZYa("OnDeactivated(Interrupt)", o, t)
                    }
                    o.InternalSetDeactivated(), ModelManager_1.ModelManager.CapabilityModel.BumpScheduleGeneration(), a.EndActiveSpan(Time_1.Time.NowSeconds, o)
                }
            } this.Eyv.Stop()
    }
    static gj0(i, t)
    {
        var e = this.GetDebugger();
        let a = !1;
        try
        {
            a = i.ShouldDeactivate()
        }
        catch (t)
        {
            this.ZYa("ShouldDeactivate", i, t)
        }
        if (e.LogEvent(Time_1.Time.NowSeconds, i, "ShouldDeactivate", a ? "true" : "false"), a)
        {
            try
            {
                i.OnDeactivated()
            }
            catch (t)
            {
                this.ZYa("OnDeactivated", i, t)
            }
            i.InternalSetDeactivated(), ModelManager_1.ModelManager.CapabilityModel.BumpScheduleGeneration(), e.LogEvent(Time_1.Time.NowSeconds, i, "OnDeactivated"), e.EndActiveSpan(Time_1.Time.NowSeconds, i)
        }
        else
        {
            this.Iyv.Start();
            var r = Time_1.Time.Now;
            try
            {
                i.TickActive(t)
            }
            catch (t)
            {
                this.ZYa("TickActive", i, t)
            }
            e.LogEvent(Time_1.Time.NowSeconds, i, "TickActive", void 0, Time_1.Time.Now - r);
            this.Iyv.Stop()
        }
    }
    static ZYa(t, i, e)
    {
        e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Capability", 72, "Capability 生命周期回调异常", e, ["stage", t], ["capability";
i.GetCapabilityId()], ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 72, "Capability 生命周期回调异常", ["stage", t], ["capability";
i.GetCapabilityId()], ["error", String(e)])
    }
}(exports.CapabilityController = CapabilityController).Cyv = Stats_1.Stat.Create("Capability.TickGroup");
CapabilityController.gyv = Stats_1.Stat.Create("Capability.TickHostDefaultGroup");
CapabilityController.vyv = Stats_1.Stat.Create("Capability.CollectSchedule");
CapabilityController.yyv = Stats_1.Stat.Create("Capability.RunSchedule");
CapabilityController.Syv = Stats_1.Stat.Create("Capability.PreTick");
CapabilityController.Iyv = Stats_1.Stat.Create("Capability.TickActive");
CapabilityController.Myv = Stats_1.Stat.Create("Capability.TryActivate");
CapabilityController.Eyv = Stats_1.Stat.Create("Capability.InterruptByTags");
//# sourceMappingURL=CapabilityController.js.map
