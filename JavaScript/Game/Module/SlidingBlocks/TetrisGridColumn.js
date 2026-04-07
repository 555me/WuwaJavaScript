"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisGridColumn = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    GlobalData_1 = require("../../GlobalData"),
    SlidingBlocksUtil_1 = require("./SlidingBlocksUtil");
class TetrisGridColumn {
    constructor(i, t) {
        this.GameData = i, this.ColumnIndex = t, this.OEC = new Map, this.GEC = []
    }
    Clear() {
        for (var [, i] of this.OEC) SlidingBlocksUtil_1.SlidingBlocksUtil.DestroyCube(i.CubeActor);
        this.OEC.clear()
    }
    AddData(i, t) {
        return this.OEC.has(i) ? (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "AddColumnFailed:重复添加", ["x", this.ColumnIndex], ["y", i]), !1) : (this.OEC.set(i, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "AddColumn", ["x", this.ColumnIndex], ["y", i]), !0)
    }
    RemoveData(i) {
        var t = this.OEC.delete(i);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "RemoveColumn", ["x", this.ColumnIndex], ["y", i]), t
    }
    CheckOccupied(i) {
        return void 0 !== this.OEC.get(i)
    }
    async TryFall() {
        this.GEC.length = 0;
        for (let i = 10; 1 <= i; --i) {
            var t = i - .5,
                t = this.OEC.get(t);
            t && this.GEC.push(t)
        }
        var o = [];
        for (let i = 0; i < this.GEC.length; i++) {
            var s = this.GEC[i],
                r = this.GameData.GridSize.Y - .5 - i;
            o.push(this.FEC(s, r))
        }
        await Promise.all(o)
    }
    async FEC(i, t) {
        var o = i.Coord.X,
            s = i.Coord.Y;
        await i.TryFall(t) && (this.GameData.RemoveMinoData(o, s), this.GameData.AddMinoData(i.Coord.X, i.Coord.Y, i))
    }
    DrawDebug(i) {
        for (var [, t] of this.OEC) UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, t.CubeActor.D_K2_GetActorLocation(), "x:" + t.Coord.X.toFixed(2), void 0, i)
    }
}
exports.TetrisGridColumn = TetrisGridColumn;
//# sourceMappingURL=TetrisGridColumn.js.map