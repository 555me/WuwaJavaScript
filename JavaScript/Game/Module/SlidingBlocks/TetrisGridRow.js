"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisGridRow = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    GlobalData_1 = require("../../GlobalData"),
    SlidingBlocksUtil_1 = require("./SlidingBlocksUtil");
class TetrisGridRow {
    constructor(i, t, r) {
        this.GameData = i, this.RowIndex = t, this.RowSize = r, this.OEC = new Map
    }
    Clear() {
        this.OEC.clear()
    }
    AddData(i, t) {
        return this.OEC.set(i, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "AddRow", ["x", i], ["y", this.RowIndex]), !0
    }
    RemoveData(i) {
        var t = this.OEC.delete(i);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "RemoveRow", ["x", i], ["y", this.RowIndex]), t
    }
    NEC() {
        return this.OEC.size >= this.RowSize
    }
    TryExecuteLineClear() {
        if (!this.NEC()) return !1;
        for (const t of Array.from(this.OEC.keys())) {
            var i = this.OEC.get(t);
            SlidingBlocksUtil_1.SlidingBlocksUtil.DestroyCube(i.CubeActor), this.GameData.RemoveMinoData(i.Coord.X, this.RowIndex)
        }
        return !0
    }
    DrawDebug(i) {
        for (var [, t] of this.OEC) UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, t.CubeActor.D_K2_GetActorLocation(), `

y:` + t.Coord.Y.toFixed(2), void 0, i)
    }
}
exports.TetrisGridRow = TetrisGridRow;
//# sourceMappingURL=TetrisGridRow.js.map