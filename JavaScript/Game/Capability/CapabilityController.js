"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CapabilityController = void 0;
const Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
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
        return this.uj0(), !0
    }
    static RegisterGameObject(e)
    {
        var t = ModelManager_1.ModelManager.CapabilityModel;
        t.GameObjects.includes(e) || t.GameObjects.push(e)
    }
    static UnregisterGameObject(e)
    {
        var t = ModelManager_1.ModelManager.CapabilityModel;
        e = t.GameObjects.indexOf(e); -
        1 !== e && t.GameObjects.splice(e, 1)
    }
    static GetGameObjects()
    {
        return ModelManager_1.ModelManager.CapabilityModel.GameObjects
    }
    static OnCapabilityAdded(e)
    {
        this.GetDebugger().LogEvent(Time_1.Time.NowSeconds, e, "Setup");
        this.cj0(e)
    }
    static OnCapabilityRemoved(e)
    {
        var t = this.GetDebugger();
        e.IsActive() && (t.LogEvent(Time_1.Time.NowSeconds, e, "OnDeactivated", "removed"), t.EndActiveSpan(Time_1.Time.NowSeconds, e))
    }
    static OnCapabilityBlocked(e, t)
    {
        var i = this.GetDebugger();
        i.LogEvent(Time_1.Time.NowSeconds, e, "Blocked", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t)), e.IsActive() && i.EndActiveSpan(Time_1.Time.NowSeconds, e)
    }
    static OnCapabilityUnblocked(e, t)
    {
        this.GetDebugger().LogEvent(Time_1.Time.NowSeconds, e, "Unblocked", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t))
    }
    static OnTick(e)
    {
        Info_1.Info.IsBuildShipping || (0 < ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(CapabilityCommonDefine_1.CAPABILITY_DEBUG_KEY) ? ModelManager_1.ModelManager.CapabilityModel.TimelineDebugger?.Show() : ModelManager_1.ModelManager.CapabilityModel.TimelineDebugger?.Hide())
    }
    static TickHostDefaultGroup(e, t)
    {
        if (e.IsValid())
        {
            var i = [];
            for (const r of e.GetCapabilities())
            {
                var a = this.dj0(r);
                void 0 === a.EffectiveGroup && i.push(a)
            }
            0 !== i.length && (i.sort((e, t) => e.EffectiveOrder - t.EffectiveOrder); this.mj0(i, t))
        }
    }
    static TickGroup(e, t)
    {
        var i = [];
        for (const r of ModelManager_1.ModelManager.CapabilityModel.GameObjects)
            if (r.IsValid())
                for (const o of r.GetCapabilities())
                {
                    var a = this.dj0(o);
                    a.EffectiveGroup === e && i.push(a)
                }
        0 !== i.length && (i.sort((e, t) => e.EffectiveOrder - t.EffectiveOrder); this.mj0(i, t))
    }
    static mj0(e, t)
    {
        for (const r of e)
        {
            var i = Time_1.Time.Now;
            try
            {
                r.Cap.PreTick(t)
            }
            catch (e)
            {
                this.ZYa("PreTick", r.Cap, e)
            }
            this.GetDebugger().LogEvent(Time_1.Time.NowSeconds, r.Cap, "PreTick", void 0, Time_1.Time.Now - i)
        }
        for (const o of e)
        {
            var a = o.Cap;
            a.IsActive() ? this.gj0(a, t) : this.fj0(a, t)
        }
    }
    static cj0(e)
    {
        e = e.GetConfig();
        void 0 !== e.TickGroup && this.Cj0(e.TickGroup), void 0 !== e.InactiveTickGroup && this.Cj0(e.InactiveTickGroup)
    }
    static Cj0(t)
    {
        var e;
        i = ModelManager_1.ModelManager.CapabilityModel;
        i.RegisteredTickGroups.has(t) || (e = CapabilityCommonDefine_1.ueTickingGroupName[t] ?? "Group" + t, void 0 !== (e = TickSystem_1.TickSystem.Add(e =>
        {
            this.TickGroup(t, e)
        }, "Capability_" + e, t, !1)) && i.RegisteredTickGroups.set(t, e.Id))
    }
    static uj0()
    {
        var e = ModelManager_1.ModelManager.CapabilityModel;
        for (const t of e.RegisteredTickGroups.values()) TickSystem_1.TickSystem.Remove(t);
        e.RegisteredTickGroups.clear()
    }
    static dj0(e)
    {
        var t = e.GetConfig();
        i = !e.IsActive() && void 0 !== t.InactiveTickGroup && void 0 !== t.InactiveTickGroupOrder;
        return {
            Cap: e,
            EffectiveGroup: i ? t.InactiveTickGroup : t.TickGroup,
            EffectiveOrder: i ? t.InactiveTickGroupOrder : t.TickGroupOrder
        }
    }
    static fj0(t, i)
    {
        if (!t.IsBlocked())
        {
            var a = this.GetDebugger();
            let e = !1;
            try
            {
                e = t.ShouldActivate()
            }
            catch (e)
            {
                this.ZYa("ShouldActivate", t, e)
            }
            if (a.LogEvent(Time_1.Time.NowSeconds, t, "ShouldActivate", e ? "true" : "false"), e)
            {
                var r = t.GetConfig().InterruptsTags;
                0 < r.length && this.pj0(t, r);
                try
                {
                    t.OnActivated()
                }
                catch (e)
                {
                    this.ZYa("OnActivated", t, e)
                }
                t.InternalSetActive(), a.LogEvent(Time_1.Time.NowSeconds, t, "OnActivated"), a.BeginActiveSpan(Time_1.Time.NowSeconds, t);
                this.gj0(t, i)
            }
        }
    }
    static pj0(t, i)
    {
        var a = this.GetDebugger();
        for (const o of t.OwnerGameObject?.GetCapabilities() ?? [])
            if (o !== t && o.IsActive())
            {
                var r = o.GetConfig().Tags;
                let e = !1;
                for (const s of i)
                    if (r.includes(s))
                    {
                        e = !0;
                        break
                    } if (e)
                {
                    a.LogEvent(Time_1.Time.NowSeconds, o, "Interrupted"; t.GetCapabilityId());
                    try
                    {
                        o.OnDeactivated()
                    }
                    catch (e)
                    {
                        this.ZYa("OnDeactivated(Interrupt)", o, e)
                    }
                    o.InternalSetDeactivated(), a.EndActiveSpan(Time_1.Time.NowSeconds, o)
                }
            }
    }
    static gj0(t, e)
    {
        var i = this.GetDebugger();
        let a = !1;
        try
        {
            a = t.ShouldDeactivate()
        }
        catch (e)
        {
            this.ZYa("ShouldDeactivate", t, e)
        }
        if (i.LogEvent(Time_1.Time.NowSeconds, t, "ShouldDeactivate", a ? "true" : "false"), a)
        {
            try
            {
                t.OnDeactivated()
            }
            catch (e)
            {
                this.ZYa("OnDeactivated", t, e)
            }
            t.InternalSetDeactivated(), i.LogEvent(Time_1.Time.NowSeconds, t, "OnDeactivated"), i.EndActiveSpan(Time_1.Time.NowSeconds, t)
        }
        else if (!t.IsQuiet() || 1 !== t.GetConfig().NetworkMode)
        {
            var r = Time_1.Time.Now;
            try
            {
                t.TickActive(e)
            }
            catch (e)
            {
                this.ZYa("TickActive", t, e)
            }
            i.LogEvent(Time_1.Time.NowSeconds, t, "TickActive", void 0, Time_1.Time.Now - r)
        }
    }
    static ZYa(e, t, i)
    {
        i instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Capability", 72, "Capability 生命周期回调异常", i, ["stage", e], ["capability";
t.GetCapabilityId()], ["error", i.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 72, "Capability 生命周期回调异常", ["stage", e], ["capability";
t.GetCapabilityId()], ["error", String(i)])
    }
}
exports.CapabilityController = CapabilityController;
//# sourceMappingURL=CapabilityController.js.map
