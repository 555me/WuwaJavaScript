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
        this.s5S = [];
        this.a5S = [];
        this.h5S = [];
        this.l5S = [];
        this._5S = new Map;
        for (let e = 0; e < MatchThreeGameplayDefine_1.ROWS; e++)
        {
            var t = [];
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++) t.push(new Cell);
            this.s5S.push(t)
        }
    }
    InBounds(e, t)
    {
        return 0 <= e && e < MatchThreeGameplayDefine_1.ROWS && 0 <= t && t < MatchThreeGameplayDefine_1.COLS
    }
    GetPiece(e, t)
    {
        return this.s5S[e][t].Piece
    }
    SetPiece(e, t, r)
    {
        this.s5S[e][t].Piece = r
    }
    SwapPiece(e, t)
    {
        var r = this.s5S[e.Row][e.Col].Piece;
        this.s5S[e.Row][e.Col].Piece = this.s5S[t.Row][t.Col].Piece;
        this.s5S[t.Row][t.Col].Piece = r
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
                    var i = this.s5S[t][e].Piece;
                    if (i)
                        for (const a of i.Components)
                            if (r.includes(PieceComponentFactory_1.PieceComponentFactory.GetComponentType(a))) return new MatchThreeGameplayDefine_1.GridPosition(t, e)
                }
    }
    RentPiece(e, t)
    {
        var r = this.a5S.pop() ?? new Piece_1.Piece;
        return r.Reset(), void 0 !== e && this.u5S(r, e, t), r
    }
    ReplacePiece(e, t, r, i)
    {
        if (this.s5S[e][t].Piece) return r = this.RentPiece(r, i);
        this.c5S(e, t, r), r
    }
    RecolorPiece(e, t, r)
    {
        var i = this.s5S[e][t].Piece;
        if (i && MatchThreeGameplayDefine_1.NormalPieceTypes.has(i.Type) && MatchThreeGameplayDefine_1.NormalPieceTypes.has(r)) return i.Type === r ? i : (i = this.d5S(e, t)) ? (i.Type = r; this.c5S(e, t, i), i) : void 0
    }
    AppendComponents(e, t, r)
    {
        var i = this.d5S(e, t);
        if (i)
        {
            for (const h of r)
            {
                var a = PieceComponentFactory_1.PieceComponentFactory.Create(h);
                a && i.Append(a)
            }
            return this.c5S(e, t, i), i
        }
    }
    d5S(e, t)
    {
        e = this.s5S[e][t].Piece;
        if (e) return (t = this.RentPiece()).CopyFrom(e), t
    }
    c5S(e, t, r)
    {
        var i = this.s5S[e][t].Piece;
        this.s5S[e][t].Piece = r, i && this.ReturnPiece(i)
    }
    u5S(t, e, r)
    {
        var i = this.m5S(e);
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
        this.h5S.push(e)
    }
    RotateRecycleBuffer()
    {
        this.a5S.push(...this.l5S);
        this.l5S.length = 0;
        var e = this.l5S;
        this.l5S = this.h5S;
        this.h5S = e
    }
    ClearPiece(e, t)
    {
        var r = this.s5S[e][t].Piece;
        r && (this.s5S[e][t].Piece = void 0; this.ReturnPiece(r))
    }
    GetPieceGain(e)
    {
        e = this.m5S(e);
        return [e.Energy, e.Score]
    }
    m5S(e)
    {
        var t = this._5S.get(e);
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
        return this._5S.set(e, t), t
    }
    Apply(e)
    {
        var r = MatchThreeConfig_1.MatchThreeConfig.GetBoardConfigList(e);
        if (!r || r.length !== MatchThreeGameplayDefine_1.ROWS) return Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "初始棋盘配置缺失或行数不符", ["BoardId", e], ["行数", r?.length ?? 0], ["棋盘", MatchThreeGameplayDefine_1.ROWS]), !1;
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                this.ClearPiece(t, e);
                var i = this.g5S(r[t], e);
                i && 0 !== i.length && 0 !== i[0] && this.SetPiece(t, e; this.RentPiece(i[0], 1 < i.length ? i.slice(1) : void 0))
            }
        return !0
    }
    g5S(e, t)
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
