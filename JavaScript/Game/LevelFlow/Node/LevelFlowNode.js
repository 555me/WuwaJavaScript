"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowNode = void 0;
class LevelFlowNode
{

    constructor(t, s)
    {

        this.NodeId = 0;
        this.qXd = 0;
        this.d_u = void 0;
        this.lNe = void 0;
        this.y5o = [];
        this.GXd = new Set;
        this.FXd = t =>
        {

            t ? (this.qXd = 2; this.NXd()) : (this.qXd = 4; this.d_u(this, !1))
        };
        this.AXd = (t, s) =>
        {

            s ? (this.GXd.delete(t); 0 === this.GXd.size && (this.qXd = 3; this.d_u(this, !0))) : (this.qXd = 4; this.d_u(this, !1))
        };
        this.NodeId = LevelFlowNode.f_r++;
        this.lNe = t;
        this.y5o = s
    }
    BindCompleteCallBack(t)
    {

        this.d_u = t
    }
    Enter()
    {

        this.lNe ? (this.qXd = 1; this.lNe.BindCompleteCallBack(this.FXd); this.lNe.Enter()) : (this.qXd = 2; this.NXd())
    }
    Exit()
    {

        this.d_u = void 0
    }
    Tick(t)
    {

        if (1 === this.NodeState) this.lNe.Tick(t);
        else if (2 === this.NodeState)
            for (const s of this.GXd) s.Tick(t)
    }
    Reset()
    {

        if (0 !== this.NodeState)
            if (1 === this.NodeState) this.lNe?.Reset();
            else
            {

                this.lNe?.Reset();
                for (const t of this.y5o) t.Reset()
            }
    }
    NXd()
    {

        this.GXd.clear();
        for (const t of this.y5o) this.GXd.add(t), t.BindCompleteCallBack(this.AXd);
        for (const s of this.y5o) s.Execute()
    }
    get NodeState()
    {

        return this.qXd
    }
}(exports.LevelFlowNode = LevelFlowNode).f_r = 0;
//# sourceMappingURL=LevelFlowNode.js.map
