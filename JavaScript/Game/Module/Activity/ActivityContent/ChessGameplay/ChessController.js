"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ChessController = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../../../Core/Framework/ControllerBase"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    WaitEntityTask_1 = require("../../../../World/Define/WaitEntityTask");
class ChessController extends ControllerBase_1.ControllerBase {
    static async InitChessGameAsync(e, o, r, t = 0) {
        ModelManager_1.ModelManager.ChessModel.ClearAll();
        var a = [];
        for (const M of o) a.push(M.CreatureDataId);
        const s = new CustomPromise_1.CustomPromise;
        WaitEntityTask_1.WaitEntityTask.Create("InitChessGame", a, () => {
            s.SetResult()
        }), await s.Promise, ModelManager_1.ModelManager.ChessModel.UpdateChessMode(t);
        for (const l of e) ModelManager_1.ModelManager.ChessModel.AddChessboardPoint(l.Id, l.Location, l
            .Rotation, l.BackwardRotation, l.SortIndex);
        for (const i of o) {
            var n = ModelManager_1.ModelManager.CreatureModel.GetEntity(i.CreatureDataId);
            n?.IsInit && (ModelManager_1.ModelManager.ChessModel.AddChessItem(i.Id, n, i.RotationIsForward ?? !
                0), ChessController.TeleportItemToPoint(i.Id, i.InitPointId))
        }
        ModelManager_1.ModelManager.ChessModel.UpdateTerminalPoint(r)
    }
    static async MoveItemToPointAsync(e, o, r = !0) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Chess", 48, "ChessItemMove Begin", ["ItemId", e], [
            "TargetPointId", o
        ]);
        var t, a = ModelManager_1.ModelManager.ChessModel.GetChessItem(e),
            s = ModelManager_1.ModelManager.ChessModel.GetChessboardPoint(o);
        a && s && (a.GetCurrentPoint()
                ?.ItemLeave(a), t = r === (r = a.RotationIsForward()), r = s.GetMoveLocationAndRotator(r),
                await a.MoveAsync(r[0], r[1], t), s.ItemEnter(a), ChessController.eOc()), Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("Chess", 48, "ChessItemMove End", ["ItemId", e], ["TargetPointId", o])
    }
    static async ChessItemPerformAsync(e, o) {
        e = ModelManager_1.ModelManager.ChessModel.GetChessItem(e);
        e && await e.PerformAsync(o)
    }
    static TeleportItemToPoint(e, o) {
        var r, e = ModelManager_1.ModelManager.ChessModel.GetChessItem(e),
            o = ModelManager_1.ModelManager.ChessModel.GetChessboardPoint(o);
        e && o && (e.GetCurrentPoint()
            ?.ItemLeave(e), r = o.GetMoveLocationAndRotator(e.RotationIsForward()), e.Teleport(r[0], r[1]),
            o.ItemEnter(e), ChessController.eOc())
    }
    static ChangeItemToMaxPriorityInPoint(e) {
        e = ModelManager_1.ModelManager.ChessModel.GetChessItem(e);
        e?.GetCurrentPoint()
            ?.ChangeItemToMaxPriority(e), ChessController.eOc()
    }
    static BatchTeleportItemsToPointSorted(e) {
        var o = ModelManager_1.ModelManager.ChessModel?.GetChessManager();
        o && o.BatchTeleportItemsToPointSorted ? (o.BatchTeleportItemsToPointSorted(e), ChessController.eOc()) :
            Log_1.Log.CheckError() && Log_1.Log.Error("Chess", 48,
                "ChessManager 不支持 BatchTeleportItemsToPointSorted 操作")
    }
    static eOc() {
        ModelManager_1.ModelManager.ChessModel.CacheRankingItemIdList = void 0
    }
    static GetRankingItemIdList() {
        var e = ModelManager_1.ModelManager.ChessModel.CacheRankingItemIdList;
        if (e) return e;
        e = ModelManager_1.ModelManager.ChessModel.GetTerminalPoint();
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("Chess", 48, "未设置终点，无法比较优先级"), ModelManager_1
            .ModelManager.ChessModel.GetChessItemIdList();
        const a = e.GetSortIndex();
        e = ModelManager_1.ModelManager.ChessModel.GetChessItemIdList((e, o) => {
            var r = e.GetReachTerminalTimes(),
                t = o.GetReachTerminalTimes();
            return r !== t ? t - r : (t = e.GetCurrentPoint(), r = o.GetCurrentPoint(), t && r ? t
                .GetId() === r.GetId() ? t.ComparePriority(e, o) : (e = a - t.GetSortIndex(), o =
                    a - r.GetSortIndex(), 0 == e ? 1 : 0 == o ? -1 : 0 < e * o ? e - o : o - e) : (
                    Log_1.Log.CheckError() && Log_1.Log.Error("Chess", 48, "棋子所在点位不存在"), 0))
        });
        return ModelManager_1.ModelManager.ChessModel.CacheRankingItemIdList = e
    }
}
exports.ChessController = ChessController;
//# sourceMappingURL=ChessController.js.map
