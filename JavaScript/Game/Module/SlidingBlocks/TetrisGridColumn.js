"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TetrisGridColumn = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
GlobalData_1 = require("../../GlobalData");
SlidingBlocksUtil_1 = require("./SlidingBlocksUtil");
class TetrisGridColumn
{

    constructor(i, t)
    {

        this.GameData = i;
        this.ColumnIndex = t;
        this.PLC = new Map;
        this.wgp = new Map
    }
    Clear()
    {

        for (var [, i] of this.PLC) SlidingBlocksUtil_1.SlidingBlocksUtil.DestroyCube(i.CubeActor);
        this.PLC.clear()
    }
    AddData(i, t)
    {

        return this.PLC.has(i) ? (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "AddColumnFailed:重复添加", ["x";
this.ColumnIndex], ["y", i]), !1) : (this.PLC.set(i, t), !0)
    }
    RemoveData(i)
    {

        return this.PLC.delete(i)
    }
    CheckOccupied(i)
    {

        i = SlidingBlocksUtil_1.SlidingBlocksUtil.MapToHalfInteger(i);
        return void 0 !== this.PLC.get(i)
    }
    FindUnoccupiedGrid(i)
    {

        let t = SlidingBlocksUtil_1.SlidingBlocksUtil.MapToHalfInteger(i);
        r = !0;
        for (; r;) r = void 0 !== this.PLC.get(t), t--;
        return ++t
    }
    async TryFall(t)
    {

        this.wgp.clear();
        for (let i = this.GameData.GridSize.Y; 1 <= i;
            --i)
        {

            var r = i - .5;
            l = this.PLC.get(r);
            if (l)
            {

                let i = 0;
                for (const s of t) l.Coord.Y < s && i++;
                0 < i && this.wgp.set(l, i)
            }
        }
        var i, o;
        e = [];
        for ([i, o] of this.wgp) e.push(this.DLC(i, i.Coord.Y + o));
        await Promise.all(e)
    }
    async DLC(i, t)
    {

        var r = i.Coord.X;
        l = i.Coord.Y;
        await i.TryFall(t) && (this.GameData.RemoveMinoData(r, l, "LineClearFall"); this.GameData.AddMinoData(i.Coord.X, i.Coord.Y, i, "LineClearFall"))
    }
    DrawDebug(i)
    {

        for (var [, t] of this.PLC) UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, t.CubeActor.D_K2_GetActorLocation(), "x:" + t.Coord.X.toFixed(2), void 0, i)
    }
}
exports.TetrisGridColumn = TetrisGridColumn;
//# sourceMappingURL=TetrisGridColumn.js.map
