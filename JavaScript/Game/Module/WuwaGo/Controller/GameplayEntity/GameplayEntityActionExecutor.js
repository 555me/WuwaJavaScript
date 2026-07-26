"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayEntityActionExecutor = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
class GameplayEntityActionExecutor
{
    static async ExecuteActionList(t, a)
    {
        t = this.Fp0(t);
        try
        {
            await this.Np0(a)
        }
        finally
        {
            await this.Vp0(t)
        }
    }
    static async ExecutePullRodImmediately(t, a)
    {
        var e = this.Fp0(t);
        let i = a.EntityPbDataId;
        try
        {
            var o, n, s, r;
            c = this.Ck0();
            c && (o = t.GameplayEntityLinkService; i = o.GetLinkedGroupRootPbDataId(a.EntityPbDataId), c.ExecutingPullRodGroups.has(i) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "检测到联通拉杆递归循环，跳过执行", ["groupRootPbDataId", i]) : (c.ExecutingPullRodGroups.add(i); n = "关卡.Common.状态.常态" == ("关卡.Common.状态.常态" === a.State ? "关卡.Common.状态.常态" : "关卡.Common.状态.激活") ? "关卡.Common.状态.激活" : "关卡.Common.状态.常态"; this.Anv(a.EntityPbDataId, n); s = a.Interact(), o.SyncLinkedEntityState(a.EntityPbDataId, s.CurrentState), await this.D50(a.EntityPbDataId) && (r = o.FilterLinkedActionList(a.EntityPbDataId, s.StateAction?.ActionList ?? []), Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "立即执行拉杆联动", ["entityId", a.Id], ["pbDataId", a.EntityPbDataId], ["previousState", s.PreviousState], ["currentState", s.CurrentState], ["groupRootPbDataId", i]), await this.Np0(r))))
        }
        finally
        {
            this.Ck0()?.ExecutingPullRodGroups.delete(i), await this.Vp0(e)
        }
    }
    static Anv(t, a)
    {
        var e = this.Ck0()?.GameMode;
        if (e)
            for (const i of e.GameplayEntityLinkService.GetLinkedGroupPbDataIds(t)) e.GetEntityControllerByPbDataId(i)?.PrepareInteractPresentation?.(a)
    }
    static async D50(t)
    {
        const a = this.Ck0()?.GameMode;
        return !a || (t = a.GameplayEntityLinkService.GetLinkedGroupPbDataIds(t), (await Promise.all(t.map(async t =>
        {
            return a.GetEntityControllerByPbDataId(t)?.WaitForInteractPresentation?.()
        }))).every(t => t))
    }
    static async Np0(t)
    {
        for (const a of t) await this.jp0(a)
    }
    static async jp0(t)
    {
        var a = t.Params;
        if (a.EntityIds && 0 !== a.EntityIds.length && a.State)
            for (const e of a.EntityIds) await this.$p0(e, a.State);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "Action参数不完整", ["params", a])
    }
    static async $p0(t, a)
    {
        await Promise.resolve();
        var e = (this.Ck0()?.GameMode)?.RuntimeGameData.GetGameplayEntityByPbDataId(t);
        if (e)
        {
            var i = a;
            o = (Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "执行Action切换状态", ["targetEntityId", t], ["targetState", i], ["entityType", e.EntityType]); e.SetState(i));
            switch (e.EntityType)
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
        var a = (this.Ck0()?.GameMode)?.GetEntityControllerByPbDataId(t);
        a ? await a.ExecuteAction() : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "即时联动找不到目标Controller", ["pbDataId", t])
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
        var a = this.Ck0();
        a ? a.PendingBowTrapPbDataIds.add(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "弓箭批量执行上下文不存在", ["pbDataId", t])
    }
    static pk0(t)
    {
        var a = this.Ck0();
        a ? a.PendingMovableFloorPbDataIds.add(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "移动板批量执行上下文不存在", ["pbDataId", t])
    }
    static async mV0(t)
    {
        if (0 !== t.PendingBowTrapPbDataIds.size)
        {
            var a = [...t.PendingBowTrapPbDataIds];
            t.PendingBowTrapPbDataIds.clear();
            for (const e of a)
            {
                if (!t.GameMode.CanExecuteGameplayEntityAction()) return;
                await this.Wp0(e)
            }
        }
    }
    static async yk0(t)
    {
        var a;
        0 !== t.PendingMovableFloorPbDataIds.size && (a = [...t.PendingMovableFloorPbDataIds], t.PendingMovableFloorPbDataIds.clear(), await t.GameMode.ExecuteImmediateMovableFloorBatch(a, "ImmediateActionList"))
    }
}(exports.GameplayEntityActionExecutor = GameplayEntityActionExecutor).vk0 = [];
//# sourceMappingURL=GameplayEntityActionExecutor.js.map
