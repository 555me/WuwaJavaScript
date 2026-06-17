"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayEntityActionExecutor = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
class GameplayEntityActionExecutor {
    static async ExecuteActionList(t, a) {
        t = this.Dp0(t);
        try {
            await this.xp0(a)
        } finally {
            await this.Bp0(t)
        }
    }
    static async ExecutePullRodImmediately(t, a) {
        var e = this.Dp0(t);
        let i = a.EntityPbDataId;
        try {
            var o, n, s, r, c = this.kB0();
            c && (o = t.GameplayEntityLinkService, i = o.GetLinkedGroupRootPbDataId(a.EntityPbDataId), c
                .ExecutingPullRodGroups.has(i) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18,
                    "检测到联通拉杆递归循环，跳过执行", ["groupRootPbDataId", i]) : (c.ExecutingPullRodGroups.add(i), n =
                    "关卡.Common.状态.常态" == ("关卡.Common.状态.常态" === a.State ? "关卡.Common.状态.常态" :
                    "关卡.Common.状态.激活") ? "关卡.Common.状态.激活" : "关卡.Common.状态.常态", this.Nov(a.EntityPbDataId, n),
                    s = a.Interact(), o.SyncLinkedEntityState(a.EntityPbDataId, s.CurrentState), await this.KV0(
                        a.EntityPbDataId), r = o.FilterLinkedActionList(a.EntityPbDataId, s.StateAction
                        ?.ActionList ?? []), Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "立即执行拉杆联动", [
                        "entityId", a.Id
                    ], ["pbDataId", a.EntityPbDataId], ["previousState", s.PreviousState], ["currentState",
                        s.CurrentState
                    ], ["groupRootPbDataId", i]), await this.xp0(r)))
        } finally {
            this.kB0()
                ?.ExecutingPullRodGroups.delete(i), await this.Bp0(e)
        }
    }
    static Nov(t, a) {
        var e = this.kB0()
            ?.GameMode;
        if (e)
            for (const i of e.GameplayEntityLinkService.GetLinkedGroupPbDataIds(t)) e.GetEntityControllerByPbDataId(
                    i)
                ?.PrepareInteractPresentation?.(a)
    }
    static async KV0(t) {
        const a = this.kB0()
            ?.GameMode;
        a && (t = a.GameplayEntityLinkService.GetLinkedGroupPbDataIds(t), await Promise.all(t.map(async t => {
            await a.GetEntityControllerByPbDataId(t)
                ?.WaitForInteractPresentation?.()
        })))
    }
    static async xp0(t) {
        for (const a of t) await this.qp0(a)
    }
    static async qp0(t) {
        var a = t.Params;
        if (a.EntityIds && 0 !== a.EntityIds.length && a.State)
            for (const e of a.EntityIds) await this.Gp0(e, a.State);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "Action参数不完整", ["params", a])
    }
    static async Gp0(t, a) {
        await Promise.resolve();
        var e = (this.kB0()
                ?.GameMode)
            ?.RuntimeGameData.GetGameplayEntityByPbDataId(t);
        if (e) {
            var i = a,
                o = (Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "执行Action切换状态", ["targetEntityId", t], [
                    "targetState", i
                ], ["entityType", e.EntityType]), e.SetState(i));
            switch (e.EntityType) {
                case IComponent_1.EWuWaGoEntityType.BowTrap:
                    o && "关卡.Common.状态.激活" === i && this.x40(t);
                    break;
                case IComponent_1.EWuWaGoEntityType.MovableFloor:
                    o && this.qB0(t);
                    break;
                default:
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "即时联动仅支持弓箭和移动板", ["targetEntityId", t])
            }
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "Action目标实体不存在", ["targetEntityId", t])
    }
    static async Op0(t) {
        var a = (this.kB0()
                ?.GameMode)
            ?.GetEntityControllerByPbDataId(t);
        a ? await a.ExecuteAction() : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "即时联动找不到目标Controller", [
            "pbDataId", t
        ])
    }
    static Dp0(t) {
        return !this.kB0() && (this.GB0.push({
            GameMode: t,
            ExecutingPullRodGroups: new Set,
            PendingBowTrapPbDataIds: new Set,
            PendingMovableFloorPbDataIds: new Set
        }), !0)
    }
    static async Bp0(t) {
        if (t) {
            t = this.kB0();
            if (t) try {
                await Promise.all([this.B40(t), this.OB0(t)])
            } finally {
                this.GB0.pop()
            }
        }
    }
    static kB0() {
        return this.GB0[this.GB0.length - 1]
    }
    static x40(t) {
        var a = this.kB0();
        a ? a.PendingBowTrapPbDataIds.add(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "弓箭批量执行上下文不存在",
            ["pbDataId", t])
    }
    static qB0(t) {
        var a = this.kB0();
        a ? a.PendingMovableFloorPbDataIds.add(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18,
            "移动板批量执行上下文不存在", ["pbDataId", t])
    }
    static async B40(t) {
        if (0 !== t.PendingBowTrapPbDataIds.size) {
            var a = [...t.PendingBowTrapPbDataIds];
            t.PendingBowTrapPbDataIds.clear();
            for (const e of a) await this.Op0(e)
        }
    }
    static async OB0(t) {
        var a;
        0 !== t.PendingMovableFloorPbDataIds.size && (a = [...t.PendingMovableFloorPbDataIds], t
            .PendingMovableFloorPbDataIds.clear(), await t.GameMode.ExecuteImmediateMovableFloorBatch(a,
                "ImmediateActionList"))
    }
}(exports.GameplayEntityActionExecutor = GameplayEntityActionExecutor)
.GB0 = [];
//# sourceMappingURL=GameplayEntityActionExecutor.js.map
