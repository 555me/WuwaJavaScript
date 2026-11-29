"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Board = exports.Cell = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
MatchThreeConfig_1 = require("../MatchThreeConfig");
MatchThreeGameplayDefine_1 = require("../MatchThreeGameplayDefine");
PieceComponentFactory_1 = require("./Components/PieceComponentFactory");
Piece_1 = require("./Piece");
class Cell
{
    constructor()
    {
        this.Piece = void 0
    }
}
exports.Cell = Cell;
class PiecePrototype
{
    constructor(e, t, r, i)
    {
        this.Components = e;
        this.Caps = t;
        this.Energy = r;
        this.Score = i
    }
}
class Board
{
    constructor()
    {
        this.xfM = [];
        this.kfM = [];
        this.GfM = [];
        this.OfM = [];
        this.qfM = new Map;
        for (let e = 0; e < MatchThreeGameplayDefine_1.ROWS; e++)
        {
            var t = [];
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++) t.push(new Cell);
            this.xfM.push(t)
        }
    }
    InBounds(e, t)
    {
        return 0 <= e && e < MatchThreeGameplayDefine_1.ROWS && 0 <= t && t < MatchThreeGameplayDefine_1.COLS
    }
    GetPiece(e, t)
    {
        return this.xfM[e][t].Piece
    }
    SetPiece(e, t, r)
    {
        this.xfM[e][t].Piece = r
    }
    SwapPiece(e, t)
    {
        var r = this.xfM[e.Row][e.Col].Piece;
        this.xfM[e.Row][e.Col].Piece = this.xfM[t.Row][t.Col].Piece;
        this.xfM[t.Row][t.Col].Piece = r
    }
    HasPieceWithComponentType(e)
    {
        return void 0 !== this.FindFirstPieceWithComponentTypes([e])
    }
    FindFirstPieceWithComponentTypes(r)
    {
        if (0 !== r.length)
            for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
                for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
                {
                    var i = this.xfM[t][e].Piece;
                    if (i)
                        for (const a of i.Components)
                            if (r.includes(PieceComponentFactory_1.PieceComponentFactory.GetComponentType(a))) return new MatchThreeGameplayDefine_1.GridPosition(t, e)
                }
    }
    RentPiece(e, t)
    {
        var r = this.kfM.pop() ?? new Piece_1.Piece;
        return r.Reset(), void 0 !== e && this.FfM(r, e, t), r
    }
    ReplacePiece(e, t, r, i)
    {
        if (this.xfM[e][t].Piece) return r = this.RentPiece(r, i);
        this.NfM(e, t, r), r
    }
    RecolorPiece(e, t, r)
    {
        var i = this.xfM[e][t].Piece;
        if (i && MatchThreeGameplayDefine_1.NormalPieceTypes.has(i.Type) && MatchThreeGameplayDefine_1.NormalPieceTypes.has(r)) return i.Type === r ? i : (i = this.VfM(e, t)) ? (i.Type = r; this.NfM(e, t, i), i) : void 0
    }
    AppendComponents(e, t, r)
    {
        var i = this.VfM(e, t);
        if (i)
        {
            for (const h of r)
            {
                var a = PieceComponentFactory_1.PieceComponentFactory.Create(h);
                a && i.Append(a)
            }
            return this.NfM(e, t, i), i
        }
    }
    VfM(e, t)
    {
        e = this.xfM[e][t].Piece;
        if (e) return (t = this.RentPiece()).CopyFrom(e), t
    }
    NfM(e, t, r)
    {
        var i = this.xfM[e][t].Piece;
        this.xfM[e][t].Piece = r, i && this.ReturnPiece(i)
    }
    FfM(t, e, r)
    {
        var i = this.HfM(e);
        if (t.Type = e, r && 0 !== r.length)
        {
            var a = [...i.Components];
            let e = i.Caps;
            for (const o of r)
            {
                var h = PieceComponentFactory_1.PieceComponentFactory.Create(o);
                h && (a.push(h), e |= h.Caps)
            }
            t.Assign(a, e)
        }
        else t.Assign(i.Components, i.Caps)
    }
    ReturnPiece(e)
    {
        this.GfM.push(e)
    }
    RotateRecycleBuffer()
    {
        this.kfM.push(...this.OfM);
        this.OfM.length = 0;
        var e = this.OfM;
        this.OfM = this.GfM;
        this.GfM = e
    }
    ClearPiece(e, t)
    {
        var r = this.xfM[e][t].Piece;
        r && (this.xfM[e][t].Piece = void 0; this.ReturnPiece(r))
    }
    GetPieceGain(e)
    {
        e = this.HfM(e);
        return [e.Energy, e.Score]
    }
    HfM(e)
    {
        var t = this.qfM.get(e);
        if (t) return t;
        var t = MatchThreeConfig_1.MatchThreeConfig.GetPieceConfig(e);
        r = [];
        let i = 0;
        for (const h of t?.BornComponents ?? [])
        {
            var a = PieceComponentFactory_1.PieceComponentFactory.Create(h);
            a && (r.push(a), i |= a.Caps)
        }
        t = new PiecePrototype(r, i, t?.Energy ?? 0, t?.Score ?? 0);
        return this.qfM.set(e, t), t
    }
    Apply(e)
    {
        var r = MatchThreeConfig_1.MatchThreeConfig.GetBoardConfigList(e);
        if (!r || r.length !== MatchThreeGameplayDefine_1.ROWS) return Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "初始棋盘配置缺失或行数不符", ["BoardId", e], ["行数", r?.length ?? 0], ["棋盘", MatchThreeGameplayDefine_1.ROWS]), !1;
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                this.ClearPiece(t, e);
                var i = this.jfM(r[t], e);
                i && 0 !== i.length && 0 !== i[0] && this.SetPiece(t, e; this.RentPiece(i[0], 1 < i.length ? i.slice(1) : void 0))
            }
        return !0
    }
    jfM(e, t)
    {
        switch (t)
        {
            case 0:
                return e.Column1;
            case 1:
                return e.Column2;
            case 2:
                return e.Column3;
            case 3:
                return e.Column4;
            case 4:
                return e.Column5;
            case 5:
                return e.Column6;
            case 6:
                return e.Column7;
            case 7:
                return e.Column8;
            default:
                return
        }
    }
}
exports.Board = Board;
//# sourceMappingURL=Board.js.map
