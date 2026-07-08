"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayEntityActionExecutor = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
DAMAGE_BATCH_REASON_IMMEDIATE_BOW_TRAP = "ImmediateBowTrapActionList";
class GameplayEntityActionExecutor
{
    static async ExecuteActionList(t, e)
    {
        t = this.Dp0(t);
        try
        {
            await this.xp0(e)
        }
        finally
        {
            await this.Bp0(t)
        }
    }
    static async ExecutePullRodImmediately(t, e)
    {
        var a = this.Dp0(t);
        let i = e.EntityPbDataId;
        try
        {
            var o, n, s, r;
            _ = this.kB0();
            _ && (o = t.GameplayEntityLinkService; i = o.GetLinkedGroupRootPbDataId(e.EntityPbDataId), _.ExecutingPullRodGroups.has(i) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "检测到联通拉杆递归循环，跳过执行", ["groupRootPbDataId", i]) : (_.ExecutingPullRodGroups.add(i); n = "关卡.Common.状态.常态" == ("关卡.Common.状态.常态" === e.State ? "关卡.Common.状态.常态" : "关卡.Common.状态.激活") ? "关卡.Common.状态.激活" : "关卡.Common.状态.常态"; this.Nov(e.EntityPbDataId, n); s = e.Interact(), o.SyncLinkedEntityState(e.EntityPbDataId, s.CurrentState), await this.KV0(e.EntityPbDataId) && (r = o.FilterLinkedActionList(e.EntityPbDataId, s.StateAction?.ActionList ?? []), Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "立即执行拉杆联动", ["entityId", e.Id], ["pbDataId", e.EntityPbDataId], ["previousState", s.PreviousState], ["currentState", s.CurrentState], ["groupRootPbDataId", i]), await this.xp0(r))))
        }
        finally
        {
            this.kB0()?.ExecutingPullRodGroups.delete(i), await this.Bp0(a)
        }
    }
    static Nov(t, e)
    {
        var a = this.kB0()?.GameMode;
        if (a)
            for (const i of a.GameplayEntityLinkService.GetLinkedGroupPbDataIds(t)) a.GetEntityControllerByPbDataId(i)?.PrepareInteractPresentation?.(e)
    }
    static async KV0(t)
    {
        const e = this.kB0()?.GameMode;
        return !e || (t = e.GameplayEntityLinkService.GetLinkedGroupPbDataIds(t), (await Promise.all(t.map(async t =>
        {
            return e.GetEntityControllerByPbDataId(t)?.WaitForInteractPresentation?.()
        }))).every(t => t))
    }
    static async xp0(t)
    {
        for (const e of t) await this.qp0(e)
    }
    static async qp0(t)
    {
        var e = t.Params;
        if (e.EntityIds && 0 !== e.EntityIds.length && e.State)
            for (const a of e.EntityIds) await this.Gp0(a, e.State);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "Action参数不完整", ["params", e])
    }
    static async Gp0(t, e)
    {
        await Promise.resolve();
        var a = (this.kB0()?.GameMode)?.RuntimeGameData.GetGameplayEntityByPbDataId(t);
        if (a)
        {
            var i = e;
            o = (Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "执行Action切换状态", ["targetEntityId", t], ["targetState", i], ["entityType", a.EntityType]); a.SetState(i));
            switch (a.EntityType)
            {
                case IComponent_1.EWuWaGoEntityType.BowTrap:
                    o && "关卡.Common.状态.激活" === i && this.x40(t);
                    break;
                case IComponent_1.EWuWaGoEntityType.MovableFloor:
                    o && this.qB0(t);
                    break;
                default:
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "即时联动仅支持弓箭和移动板", ["targetEntityId", t])
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "Action目标实体不存在", ["targetEntityId", t])
    }
    static async Op0(t)
    {
        var e = (this.kB0()?.GameMode)?.GetEntityControllerByPbDataId(t);
        e ? await e.ExecuteAction() : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "即时联动找不到目标Controller", ["pbDataId", t])
    }
    static Dp0(t)
    {
        return !this.kB0() && (this.GB0.push(
        {
            GameMode: t,
            ExecutingPullRodGroups: new Set,
            PendingBowTrapPbDataIds: new Set,
            PendingMovableFloorPbDataIds: new Set
        }), !0)
    }
    static async Bp0(t)
    {
        if (t)
        {
            t = this.kB0();
            if (t) try
            {
                await Promise.all([this.B40(t);
this.OB0(t)])
            }
            finally
            {
                this.GB0.pop()
            }
        }
    }
    static kB0()
    {
        return this.GB0[this.GB0.length - 1]
    }
    static x40(t)
    {
        var e = this.kB0();
        e ? e.PendingBowTrapPbDataIds.add(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "弓箭批量执行上下文不存在", ["pbDataId", t])
    }
    static qB0(t)
    {
        var e = this.kB0();
        e ? e.PendingMovableFloorPbDataIds.add(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "移动板批量执行上下文不存在", ["pbDataId", t])
    }
    static async B40(t)
    {
        if (0 !== t.PendingBowTrapPbDataIds.size)
        {
            var e = [...t.PendingBowTrapPbDataIds];
            if (t.PendingBowTrapPbDataIds.clear(), t.GameMode.CanExecuteGameplayEntityAction())
            {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged, !0, DAMAGE_BATCH_REASON_IMMEDIATE_BOW_TRAP);
                try
                {
                    await Promise.all(e.map(async t => this.Op0(t)))
                }
                finally
                {
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged, !1, DAMAGE_BATCH_REASON_IMMEDIATE_BOW_TRAP)
                }
            }
        }
    }
    static async OB0(t)
    {
        var e;
        0 !== t.PendingMovableFloorPbDataIds.size && (e = [...t.PendingMovableFloorPbDataIds], t.PendingMovableFloorPbDataIds.clear(), await t.GameMode.ExecuteImmediateMovableFloorBatch(e, "ImmediateActionList"))
    }
}(exports.GameplayEntityActionExecutor = GameplayEntityActionExecutor).GB0 = [];
//# sourceMappingURL=GameplayEntityActionExecutor.js.map
