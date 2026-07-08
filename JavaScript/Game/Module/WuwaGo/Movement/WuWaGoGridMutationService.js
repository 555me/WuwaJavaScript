"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoGridMutationService = void 0;
const Log_1 = require("../../../../Core/Common/Log");
WuWaGoGlobal_1 = require("../WuWaGoGlobal");
WuWaGoUtil_1 = require("../WuWaGoUtil");
WuWaGoWorldMoveDriver_1 = require("./WuWaGoWorldMoveDriver");
class WuWaGoGridMutationService
{
    constructor(o)
    {
        this.XV0 = o
    }
    async ExecuteMovableFloorBatch(o, t)
    {
        var r = [];
        for (const s of o)
        {
            var e = s.CreateMoveRequest();
            e && r.push(e)
        }
        if (0 === r.length) return this.ehv(!1);
        if (!this.Mk0(r, t)) return this.Lk0(r, t);
        this.ehv(!1);
        var o = this.Ek0(r);
        a = this.thv(o);
        if (this.Ik0(o), (await Promise.all(r.map(async o => this.Tk0(o)))).some(o => !o)) return this.Lk0(r, t);
        this.ehv(!1);
        var i = this.XV0;
        for (const u of r) i.RemoveGridByKey(u.RelocationRequest.OldKey);
        for (const c of r)
        {
            var n = c.RelocationRequest;
            i.RegisterRelocatedGrid(n.Grid, n.TargetCoordinate)
        }
        for (const v of r)
        {
            for (const W of v.RelocationRequest.Participants) W.CommitGridMove?.(v.RelocationRequest);
            v.Controller.FinishMoveRequest()
        }
        return i.RebuildAllGridLinks(), await this.Rk0(o), Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "移动板批量提交完成", ["batchSource", t], ["count", r.length]);
        this.ehv(!0, a)
    }
    Mk0(o, t)
    {
        var r = new Set(o.map(o => o.RelocationRequest.OldKey));
        e = new Set;
        a = this.XV0;
        for (const s of o)
        {
            var i = s.RelocationRequest;
            if (e.has(i.TargetKey)) return Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "移动板批量提交失败：目标坐标重复", ["batchSource", t], ["entityId", s.Controller.Entity.Id], ["pbDataId", s.Controller.Entity.EntityPbDataId], ["targetKey", i.TargetKey]), !1;
            e.add(i.TargetKey);
            var n = a.GetGridByKey(i.TargetKey);
            if (n && !r.has(i.TargetKey)) return Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "移动板批量提交失败：目标坐标被非本批次Grid占用", ["batchSource", t], ["entityId", s.Controller.Entity.Id], ["pbDataId", s.Controller.Entity.EntityPbDataId], ["targetKey", i.TargetKey], ["occupiedGridId", n.Id]), !1
        }
        return !0
    }
    Lk0(o, t)
    {
        for (const r of o) r.Controller.CancelPendingMove();
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "移动板批量提交已回滚", ["batchSource", t], ["count", o.length])
    }
    Ek0(o)
    {
        var t = new Map;
        for (const r of o)
            for (const e of r.RelocationRequest.Participants) t.has(e.ParticipantKey) || t.set(e.ParticipantKey,
            {
                Participant: e,
                Context: r.RelocationRequest
            });
        return [...t.values()]
    }
    Ik0(o)
    {
        for (const t of o) t.Participant.BeforeGridMove?.(t.Context)
    }
    async Rk0(o)
    {
        await Promise.all(o.map(async o =>
        {
            await o.Participant.AfterGridMove?.(o.Context)
        }))
    }
    thv(o)
    {
        var t = new Set;
        for (const e of o)
        {
            var r = e.Participant.MovedRoleId;
            void 0 !== r && t.add(r)
        }
        return [...t]
    }
    ehv(o; t = [])
    {
        return {
            Committed: o,
            MovedRoleIds: t
        }
    }
    async Tk0(o)
    {
        var t = o.RelocationRequest;
        r = this.XV0.OriginTransform;
        if (!r) return !0;
        var e = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(r, t.StartCoordinate);
        r = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(r, t.TargetCoordinate);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "移动板移动", ["entityId", o.Controller.Entity.Id], ["from", t.StartCoordinate], ["to", t.TargetCoordinate]), o.Controller.PlayMoveAudio();
        try
        {
            return await new WuWaGoWorldMoveDriver_1.WuWaGoWorldMoveDriver(
            {
                Targets: t.GridController.BuildWorldMoveTargets(t),
                FromWorldPosition: e,
                ToWorldPosition: r,
                Speed: this.CJ0(),
                DurationMs: WuWaGoGridMutationService.pJ0
            }).Run()
        }
        finally
        {
            o.Controller.StopMoveSmokeEffect(!1)
        }
    }
    CJ0()
    {
        var o = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.MovableFloorMoveSpeed;
        return void 0 !== o && 0 < o ? o : !(o = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.SingleGridSize) || o <= 0 ? void 0 : o / (WuWaGoGridMutationService.pJ0 / 1e3)
    }
}(exports.WuWaGoGridMutationService = WuWaGoGridMutationService).pJ0 = 150;
//# sourceMappingURL=WuWaGoGridMutationService.js.map
