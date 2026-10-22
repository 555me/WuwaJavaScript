"use strict";
var __decorate = this && this.__decorate || function (e, t, o, r)
{
    var i;
    n = arguments.length;
    s = n < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, r);
    else
        for (var a = e.length - 1; 0 <= a; a--)(i = e[a]) && (s = (n < 3 ? i(s) : 3 < n ? i(t, o, s) : i(t, o)) || s);
    return 3 < n && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BasePerformComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
PerformMachine_1 = require("./Performance/PerformMachine");
let BasePerformComponent = class BasePerformComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.AnimComp = void 0;
        this.IsInPlotInternal = !1;
        this.xIv = new Map;
        this.Vwm = [];
        this.InLevelAiControl = () => !0;
        this.BIv = new Set;
        this.kIv = 0
    }
    get IsInPlot()
    {
        return this.IsInPlotInternal
    }
    OnStart()
    {
        return this.AnimComp = this.Entity.GetComponent(50);
        this.GIv(0), !0
    }
    OnClear()
    {
        return this.qIv();
        this.BIv.forEach(e =>
        {
            ResourceSystem_1.ResourceSystem.CancelAsyncLoad(e)
        });
        this.BIv.clear();
        this.xIv.forEach(e =>
        {
            e.Clear()
        });
        this.xIv.clear(), !0
    }
    IsMontagePlaying(e = 0)
    {
        return this.AnimComp.GetMontageManager(e).IsMontagePlaying()
    }
    GIv(e = 0)
    {
        let t = this.xIv.get(e);
        return t || ((t = new PerformMachine_1.PerformMachine(this, e)).Init(); this.xIv.set(e, t)), t
    }
    OnNpcInPlot(e)
    {
        this.IsInPlotInternal = e;
        this.xIv.forEach(e =>
        {
            e.Update()
        })
    }
    GetMontagePath(e)
    {
        let t = void 0;
        if (t = e.IsAbp ? ModelManager_1.ModelManager.PlotModel.GetAbpMontageConfig(e.MontageId) : ModelManager_1.ModelManager.PlotModel.GetMontageConfig(e.MontageId)) return t.ActionMontage;
        Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 43, "当前MontageId无效,找不到相关蒙太奇配置,请检查注册蒙太奇csv表格", ["EntityId";
this.AnimComp.Actor.EntityId], ["MontageId", e.MontageId], ["IsABP", e.IsAbp])
    }
    GetMontageStateParam(t)
    {
        if (t)
        {
            let e = void 0;
            if (e = t.IsAbp ? ModelManager_1.ModelManager.PlotModel.GetAbpMontageConfig(t.MontageId) : ModelManager_1.ModelManager.PlotModel.GetMontageConfig(t.MontageId)) return {
                InitStateName: e.InitState,
                EndStateName: e.EndState
            };
            Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 43, "当前MontageId无效,找不到相关蒙太奇配置,请检查注册蒙太奇csv表格", ["EntityId";
this.AnimComp.Actor.EntityId], ["MontageId", t.MontageId], ["IsABP", t.IsAbp])
        }
    }
    VolatileMontagePlayByLoad(t, e, o, r, i; n = 0; s = 0; a = !1; h = !1; m = !1)
    {
        let f = !1;
        u = void 0;
        return u = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.AnimMontage; e =>
        {
            f = !0;
            this.VolatileMontagePlay(t, e, r, i, o, n, s, a, h, m), void 0 !== u && (this.BIv.delete(u); this.GIv(this.kIv).CurrentVolatileLoadId = u)
        }), f ? this.GIv(this.kIv).CurrentVolatileLoadId = u : this.BIv.add(u), u
    }
    VolatileMontagePlay(e, t, o, r, i; n = 0; s = 0; a = !1; h = !1; m = !1)
    {
        var f = t.CompositeSections.Num();
        let u = 0;
        l = !0;
        1 === f ? 0 < s ? u = s * t.SequenceLength * CommonDefine_1.MILLIONSECOND_PER_SECOND : 0 === s && (l = !1) : 3 === f && (0 < n ? u = n * CommonDefine_1.MILLIONSECOND_PER_SECOND : 0 === n && (l = !1));
        s = this.PlayPerformMontage(e,
        {
            MontageAsset: t,
            IsLoop: l,
            OnStartCallback: (e, t) =>
            {
                this.GIv(t).CurrentVolatileMontageId = e
            },
            OnPlayCallback: o,
            OnEndCallback: r,
            EndActionOnBlendOut: m,
            Duration: 0 < u ? u : void 0,
            AnimStateParam: i,
            KeepOtherMontage: h
        }, void 0, void 0, a);
        return this.GIv(this.kIv).CurrentVolatileActionId = s
    }
    VolatileMontageStopByLoad(e, t, o)
    {
        this.BIv.has(t) ? (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(t); this.BIv.delete(t)) : (t = this.OIv(t)) && this.FIv(t, e, o)
    }
    VolatileMontageStop(e, t, o)
    {
        t = this.NIv(t);
        t && this.FIv(t, e, o)
    }
    FIv(e, t, o)
    {
        0 <= e.CurrentVolatileActionId && this.EnableAction(e.CurrentVolatileActionId, !1);
        this.StopPerformMontage(t,
        {
            HandleId: e.CurrentVolatileMontageId,
            Method: o,
            BlendOutTime: 0
        });
        this.AnimComp?.ClearCallbackByHandleId(e.CurrentVolatileMontageId);
        e.CurrentVolatileLoadId = -1;
        e.CurrentVolatileActionId = -1;
        e.CurrentVolatileMontageId = -1
    }
    OIv(e)
    {
        for (const t of this.xIv.values())
            if (t.CurrentVolatileLoadId === e) return t
    }
    NIv(e)
    {
        for (const t of this.xIv.values())
            if (t.CurrentVolatileActionId === e) return t
    }
    GetCurrentPerformMode()
    {
        return this.GIv().GetCurrentMode()
    }
    DoAction(e, t, o, r, i; n = !1; s = 0)
    {
        var a = 0 === t && !!o.MontagePath && !o.MontageAsset;
        if (0 === this.Vwm.length && !a) return this.VIv(e, t, o, r, i, n, s);
        const h = {
            Mode: e,
            ActionType: t,
            Param: o,
            OnBeforeExecute: r,
            OnAfterExecute: i,
            Persistent: n,
            Group: s,
            LoadId: -1,
            Loaded: !a
        };
        if (this.Vwm.push(h), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 27, "[BasePerformComponent] 行为入临时队列", ["actionType", t], ["mode", e], ["needLoad", a], ["queueLength";
this.Vwm.length]), a)
        {
            const m = o;
            h.LoadId = ResourceSystem_1.ResourceSystem.LoadAsync(m.MontagePath, UE.AnimMontage; e =>
            {
                m.MontageAsset = e;
                h.Loaded = !0;
                this.HIv()
            })
        }
        return -1
    }
    VIv(e, t, o, r, i, n, s)
    {
        let a = s;
        if (0 === t)
        {
            s = this.jIv(o.MontageAsset);
            if (void 0 === s) return -1;
            a = s
        }
        else if (1 === t)
            if (void 0 !== o.HandleId)
            {
                s = this.AnimComp?.FindGroupByMontageHandleId(o.HandleId);
                if (void 0 === s) return -1;
                a = s
            } return 0 !== a && Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 27, "[BasePerformComponent] 行为分发到非默认PerformGroup", ["actionType", t], ["group", a]);
        this.kIv = a;
        this.GIv(a).DoAction(e, t, o, r, i, n)
    }
    HIv()
    {
        for (; 0 < this.Vwm.length;)
        {
            var e = this.Vwm[0];
            if (!e.Loaded) break;
            this.Vwm.shift(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 27, "[BasePerformComponent] 行为出临时队列", ["actionType", e.ActionType], ["mode", e.Mode], ["remainLength";
this.Vwm.length]);
            this.VIv(e.Mode, e.ActionType, e.Param, e.OnBeforeExecute, e.OnAfterExecute, e.Persistent, e.Group)
        }
    }
    jIv(e)
    {
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("BasePerform", 27, "[BasePerformComponent] 蒙太奇资产为空,强制分到DefaultGroup", ["EntityId";
this.AnimComp?.Actor?.EntityId]), 0;
        var t = e.SlotAnimTracks;
        if (t && 0 !== t.Num())
        {
            var o = t.Get(0).SlotName;
            t = this.AnimComp?.GetSkeleton();
            if (t)
            {
                var r = t.SlotGroups;
                for (let e = 0; e < r.Num(); e++)
                {
                    var i = r.Get(e);
                    n = i.SlotNames;
                    for (let e = 0; e < n.Num(); e++)
                        if (n.Get(e).toString() === o.toString()) return (0, PerformMachine_1.getPerformGroup)(i.GroupName.toString())
                }
            }
            return 0
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("BasePerform", 27, "[BasePerformComponent] 蒙太奇SlotAnimTracks为空", ["montage";
e.GetName()])
    }
    qIv()
    {
        for (const e of this.Vwm) 0 <= e.LoadId && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(e.LoadId);
        this.Vwm.length = 0
    }
    PlayPerformMontage(e, t, o, r; i = !1)
    {
        t.MontagePath || t.MontageAsset || Log_1.Log.CheckError() && Log_1.Log.Error("BasePerform", 27, "[BasePerformComponent] PlayPerformMontage蒙太奇路径和资产皆为空", ["EntityId";
this.AnimComp?.Actor?.EntityId]);
        var n = t.MontagePath ?? t.MontageAsset?.GetName();
        return this.DoAction(e, 3,
        {
            TargetStateName: t.AnimStateParam?.InitStateName,
            Context: n
        });
        this.DoAction(e, 0, t, o, r, i)
    }
    StopPerformMontage(e, t, o, r)
    {
        return this.DoAction(e, 1, t, o, r)
    }
    PerformTurn(e, t, o, r)
    {
        return this.DoAction(e, 2, t, o, r)
    }
    PerformSwitchState(e, t, o, r)
    {
        return this.DoAction(e, 3, t, o, r)
    }
    PerformStartMove(e, t, o, r)
    {
        return this.DoAction(e, 4, t, o, r)
    }
    PerformStopMove(e, t, o, r)
    {
        return this.DoAction(e, 5, t, o, r)
    }
    EnableAction(e, t)
    {
        return this.GIv().EnableAction(e, t)
    }
    ClearAction()
    {
        this.qIv();
        this.xIv.forEach(e =>
        {
            e.CleanAction()
        })
    }
};
BasePerformComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(53)], BasePerformComponent);
exports.BasePerformComponent = BasePerformComponent;
//# sourceMappingURL=BasePerformComponent.js.map
