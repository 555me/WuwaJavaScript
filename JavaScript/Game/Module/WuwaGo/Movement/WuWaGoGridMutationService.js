"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWaGoGridMutationService = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    WuWaGoGlobal_1 = require("../WuWaGoGlobal"),
    WuWaGoUtil_1 = require("../WuWaGoUtil"),
    WuWaGoWorldMoveDriver_1 = require("./WuWaGoWorldMoveDriver");
class WuWaGoGridMutationService {
    constructor(o) {
        this.XV0 = o
    }
    async ExecuteMovableFloorBatch(o, t) {
        var r = [];
        for (const s of o) {
            var a = s.CreateMoveRequest();
            a && r.push(a)
        }
        if (0 !== r.length)
            if (this.Mk0(r, t)) {
                var o = this.Ek0(r),
                    e = (this.Ik0(o), await Promise.all(r.map(async o => this.Tk0(o))), this.XV0);
                for (const u of r) e.RemoveGridByKey(u.RelocationRequest.OldKey);
                for (const n of r) {
                    var i = n.RelocationRequest;
                    e.RegisterRelocatedGrid(i.Grid, i.TargetCoordinate)
                }
                for (const c of r) {
                    for (const W of c.RelocationRequest.Participants) W.CommitGridMove?.(c.RelocationRequest);
                    c.Controller.FinishMoveRequest()
                }
                e.RebuildAllGridLinks(), await this.Rk0(o), Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18,
                    "移动板批量提交完成", ["batchSource", t], ["count", r.length])
            } else this.Lk0(r, t)
    }
    Mk0(o, t) {
        var r = new Set(o.map(o => o.RelocationRequest.OldKey)),
            a = new Set,
            e = this.XV0;
        for (const u of o) {
            var i = u.RelocationRequest;
            if (a.has(i.TargetKey)) return Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18,
                "移动板批量提交失败：目标坐标重复", ["batchSource", t], ["entityId", u.Controller.Entity.Id], ["pbDataId", u
                    .Controller.Entity.EntityPbDataId
                ], ["targetKey", i.TargetKey]), !1;
            a.add(i.TargetKey);
            var s = e.GetGridByKey(i.TargetKey);
            if (s && !r.has(i.TargetKey)) return Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18,
                "移动板批量提交失败：目标坐标被非本批次Grid占用", ["batchSource", t], ["entityId", u.Controller.Entity.Id], [
                    "pbDataId", u.Controller.Entity.EntityPbDataId
                ], ["targetKey", i.TargetKey], ["occupiedGridId", s.Id]), !1
        }
        return !0
    }
    Lk0(o, t) {
        for (const r of o) r.Controller.CancelPendingMove();
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "移动板批量提交已回滚", ["batchSource", t], ["count", o.length])
    }
    Ek0(o) {
        var t = new Map;
        for (const r of o)
            for (const a of r.RelocationRequest.Participants) t.has(a.ParticipantKey) || t.set(a.ParticipantKey, {
                Participant: a,
                Context: r.RelocationRequest
            });
        return [...t.values()]
    }
    Ik0(o) {
        for (const t of o) t.Participant.BeforeGridMove?.(t.Context)
    }
    async Rk0(o) {
        await Promise.all(o.map(async o => {
            await o.Participant.AfterGridMove?.(o.Context)
        }))
    }
    async Tk0(o) {
        var t, r = o.RelocationRequest,
            a = this.XV0.OriginTransform;
        a && (t = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(a, r.StartCoordinate), a = WuWaGoUtil_1
            .WuWaGoUtil.GetWorldPositionByCoordinate(a, r.TargetCoordinate), Log_1.Log.CheckInfo() && Log_1.Log
            .Info("WuWaGo", 18, "移动板移动", ["entityId", o.Controller.Entity.Id], ["from", r.StartCoordinate], [
                "to", r.TargetCoordinate
            ]), await new WuWaGoWorldMoveDriver_1.WuWaGoWorldMoveDriver({
                Targets: r.GridController.BuildWorldMoveTargets(r),
                FromWorldPosition: t,
                ToWorldPosition: a,
                Speed: this.CJ0(),
                DurationMs: WuWaGoGridMutationService.pJ0
            })
            .Run())
    }
    CJ0() {
        var o = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.MovableFloorMoveSpeed;
        return void 0 !== o && 0 < o ? o : !(o = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.SingleGridSize) || o <= 0 ?
            void 0 : o / (WuWaGoGridMutationService.pJ0 / 1e3)
    }
}(exports.WuWaGoGridMutationService = WuWaGoGridMutationService)
.pJ0 = 150;
//# sourceMappingURL=WuWaGoGridMutationService.js.map
