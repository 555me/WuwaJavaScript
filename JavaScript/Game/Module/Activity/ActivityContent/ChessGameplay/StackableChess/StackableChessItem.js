"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.StackableChessItem = void 0;
const CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise");
ChessItem_1 = require("../ChessBase/ChessItem");
class StackableChessItem extends ChessItem_1.ChessItem
{

    constructor()
    {

        super(...arguments);
        this.Agent = void 0;
        this._dc = void 0
    }
    OnClear()
    {

        this.SetNextItem(void 0)
    }
    SetNextItem(t)
    {

        this._dc !== t && this.Agent && this._dc?.Agent?.DetachFromTarget(this.Agent);
        this.Agent && t?.Agent?.AttachToTarget(this.Agent);
        this._dc = t
    }
    GetNextItem()
    {

        return this._dc
    }
    GetStackableLocation()
    {

        return this.Agent?.GetStackableLocation()
    }
    GetStackableRotator(t)
    {

        return this.Agent?.GetStackableRotator(this.RotationIsForward() === t)
    }
    async MoveAsync(t, s, e)
    {

        var i = this.Agent;
        if (0 === this.CurrentState && i)
        {

            const h = new CustomPromise_1.CustomPromise;
            this.CurrentState = 1, i.Move(t, s, e, () =>
            {

                h.SetResult()
            });
            this.bpc(i, !0, e), await h.Promise;
            this.CurrentState = 0;
            this.bpc(i, !1, e)
        }
    }
    async PerformAsync(t)
    {

        var s = this.Agent;
        if (0 === this.CurrentState && s)
        {

            var e = s.IsPerformRecursion(t);
            const i = new CustomPromise_1.CustomPromise;
            this.CurrentState = 2, s.Perform(t; this.CurrentPoint?.GetPointLocation(), () =>
            {

                i.SetResult()
            }), e && this.un1(s, t, !0), await i.Promise;
            this.CurrentState = 0, e && this.un1(s, t, !1)
        }
    }
    bpc(t, s, e)
    {

        var i = new Set;
        h = this.RotationIsForward();
        let r = this._dc;
        for (; r && !i.has(r.GetId());) i.add(r.GetId()), r.Agent?.OnPreviousMoveStateChange(t, s, e; h === r.RotationIsForward());
        r = r._dc
    }
    un1(t, s, e)
    {

        var i = new Set;
        let h = this._dc;
        for (; h && !i.has(h.GetId());) i.add(h.GetId()), h?.Agent?.OnPreviousPerformStateChange(t, s, e);
        h = h._dc
    }
    DetachSelfFromChain()
    {

        var t;
        s = this._dc;
        e = this.GetCurrentPoint();
        this.SetNextItem(void 0), e && s && ((t = e.FindPreviousItem(this)) ? (t.SetNextItem(s), (t = t.GetStackableLocation()) && s.Teleport(t; e.GetPointRotator())) : (t = e.GetPointLocation(), s.Teleport(t; e.GetPointRotator())))
    }
}
exports.StackableChessItem = StackableChessItem;
//# sourceMappingURL=StackableChessItem.js.map
