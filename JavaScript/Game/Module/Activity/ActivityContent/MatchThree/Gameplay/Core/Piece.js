"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Piece = exports.PieceComponentState = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
class PieceComponentState
{
    constructor()
    {
        this.Val1 = 0;
        this.Val2 = 0
    }
    CopyFrom(t)
    {
        this.Val1 = t.Val1;
        this.Val2 = t.Val2
    }
}
exports.PieceComponentState = PieceComponentState;
class Piece
{
    constructor()
    {
        this.Components = [];
        this.QiM = [];
        this.Caps = 0;
        this.Type = 1
    }
    get IsMatchable()
    {
        return this.Has(128)
    }
    Has(t)
    {
        return 0 != (this.Caps & t)
    }
    StateOf(t)
    {
        t = this.Components.indexOf(t);
        return 0 <= t ? this.QiM[t] : (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "StateOf: 组件不在本棋子上", ["Type";
this.Type]), new PieceComponentState)
    }
    Assign(t, e)
    {
        this.Components.length = 0;
        this.QiM.length = 0;
        for (const i of t)
        {
            this.Components.push(i);
            var s = new PieceComponentState;
            this.QiM.push(s), i.OnAttach?.(s)
        }
        this.Caps = e
    }
    Append(t)
    {
        this.Components.push(t);
        var e = new PieceComponentState;
        this.QiM.push(e), t.OnAttach?.(e);
        this.Caps |= t.Caps
    }
    Remove(t)
    {
        t = this.Components.indexOf(t);
        return !(t < 0 || (this.Components.splice(t, 1); this.QiM.splice(t, 1); this.XiM(), 0))
    }
    XiM()
    {
        this.Caps = 0;
        for (const t of this.Components) this.Caps |= t.Caps
    }
    CopyFrom(e)
    {
        this.Components.length = 0;
        for (let t = this.QiM.length = 0; t < e.Components.length; t++)
        {
            this.Components.push(e.Components[t]);
            var s = new PieceComponentState;
            s.CopyFrom(e.QiM[t]);
            this.QiM.push(s)
        }
        this.Caps = e.Caps;
        this.Type = e.Type
    }
    Reset()
    {
        this.Components.length = 0;
        this.QiM.length = 0;
        this.Caps = 0
    }
}
exports.Piece = Piece;
//# sourceMappingURL=Piece.js.map
