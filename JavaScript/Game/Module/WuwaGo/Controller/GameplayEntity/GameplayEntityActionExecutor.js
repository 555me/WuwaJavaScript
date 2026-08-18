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
        t = this.Fp0(t);
        try
        {
            await this.Np0(e)
        }
        finally
        {
            await this.Vp0(t)
        }
    }
    static async ExecutePullRodImmediately(t, e)
    {
        var a = this.Fp0(t);
        let i = e.EntityPbDataId;
        try
        {
            var o, n, s, r;
            _ = this.Ck0();
            _ && (o = t.GameplayEntityLinkService; i = o.GetLinkedGroupRootPbDataId(e.EntityPbDataId), _.ExecutingPullRodGroups.has(i) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "检测到联通拉杆递归循环，跳过执行", ["groupRootPbDataId", i]) : (_.ExecutingPullRodGroups.add(i); n = "关卡.Common.状态.常态" == ("关卡.Common.状态.常态" === e.State ? "关卡.Common.状态.常态" : "关卡.Common.状态.激活") ? "关卡.Common.状态.激活" : "关卡.Common.状态.常态"; this.Anv(e.EntityPbDataId, n); s = e.Interact(), o.SyncLinkedEntityState(e.EntityPbDataId, s.CurrentState), await this.D50(e.EntityPbDataId) && (r = o.FilterLinkedActionList(e.EntityPbDataId, s.StateAction?.ActionList ?? []), Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "立即执行拉杆联动", ["entityId", e.Id], ["pbDataId", e.EntityPbDataId], ["previousState", s.PreviousState], ["currentState", s.CurrentState], ["groupRootPbDataId", i]), await this.Np0(r))))
        }
        finally
        {
            this.Ck0()?.ExecutingPullRodGroups.delete(i), await this.Vp0(a)
        }
    }
    static Anv(t, e)
    {
        var a = this.Ck0()?.GameMode;
        if (a)
            for (const i of a.GameplayEntityLinkService.GetLinkedGroupPbDataIds(t)) a.GetEntityControllerByPbDataId(i)?.PrepareInteractPresentation?.(e)
    }
    static async D50(t)
    {
        const e = this.Ck0()?.GameMode;
        return !e || (t = e.GameplayEntityLinkService.GetLinkedGroupPbDataIds(t), (await Promise.all(t.map(async t =>
        {
            return e.GetEntityControllerByPbDataId(t)?.WaitForInteractPresentation?.()
        }))).every(t => t))
    }
    static async Np0(t)
    {
        for (const e of t) await this.jp0(e)
    }
    static async jp0(t)
    {
        var e = t.Params;
        if (e.EntityIds && 0 !== e.EntityIds.length && e.State)
            for (const a of e.EntityIds) await this.$p0(a, e.State);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "Action参数不完整", ["params", e])
    }
    static async $p0(t, e)
    {
        await Promise.resolve();
        var a = (this.Ck0()?.GameMode)?.RuntimeGameData.GetGameplayEntityByPbDataId(t);
        if (a)
        {
            var i = e;
            o = (Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "执行Action切换状态", ["targetEntityId", t], ["targetState", i], ["entityType", a.EntityType]); a.SetState(i));
            switch (a.EntityType)
            {
                case IComponent_1.EWuWaGoEntityType.BowTrap:
                    o && "关卡.Common.状态.激活" === i && this.dV0(t);
                    break;
                case IComponent_1.EWuWaGoEntityType.MovableFloor:
                    o && this.pk0(t);
                    break;
                default:
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "即时联动仅支持弓箭和移动板", ["targetEntityId", t])
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "Action目标实体不存在", ["targetEntityId", t])
    }
    static async Wp0(t)
    {
        var e = (this.Ck0()?.GameMode)?.GetEntityControllerByPbDataId(t);
        e ? await e.ExecuteAction() : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "即时联动找不到目标Controller", ["pbDataId", t])
    }
    static Fp0(t)
    {
        return !this.Ck0() && (this.vk0.push(
        {
            GameMode: t,
            ExecutingPullRodGroups: new Set,
            PendingBowTrapPbDataIds: new Set,
            PendingMovableFloorPbDataIds: new Set
        }), !0)
    }
    static async Vp0(t)
    {
        if (t)
        {
            t = this.Ck0();
            if (t) try
            {
                await Promise.all([this.mV0(t);
this.yk0(t)])
            }
            finally
            {
                this.vk0.pop()
            }
        }
    }
    static Ck0()
    {
        return this.vk0[this.vk0.length - 1]
    }
    static dV0(t)
    {
        var e = this.Ck0();
        e ? e.PendingBowTrapPbDataIds.add(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "弓箭批量执行上下文不存在", ["pbDataId", t])
    }
    static pk0(t)
    {
        var e = this.Ck0();
        e ? e.PendingMovableFloorPbDataIds.add(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "移动板批量执行上下文不存在", ["pbDataId", t])
    }
    static async mV0(t)
    {
        if (0 !== t.PendingBowTrapPbDataIds.size)
        {
            var e = [...t.PendingBowTrapPbDataIds];
            if (t.PendingBowTrapPbDataIds.clear(), t.GameMode.CanExecuteGameplayEntityAction())
            {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged, !0, DAMAGE_BATCH_REASON_IMMEDIATE_BOW_TRAP);
                try
                {
                    await Promise.all(e.map(async t => this.Wp0(t)))
                }
                finally
                {
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged, !1, DAMAGE_BATCH_REASON_IMMEDIATE_BOW_TRAP)
                }
            }
        }
    }
    static async yk0(t)
    {
        var e;
        0 !== t.PendingMovableFloorPbDataIds.size && (e = [...t.PendingMovableFloorPbDataIds], t.PendingMovableFloorPbDataIds.clear(), await t.GameMode.ExecuteImmediateMovableFloorBatch(e, "ImmediateActionList"))
    }
}(exports.GameplayEntityActionExecutor = GameplayEntityActionExecutor).vk0 = [];
//# sourceMappingURL=GameplayEntityActionExecutor.js.map
