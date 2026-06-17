"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.StackableChessboardPoint = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
ChessboradPoint_1 = require("../ChessBase/ChessboradPoint");
class StackableChessboardPoint extends ChessboradPoint_1.ChessboardPoint
{

    constructor()
    {

        super(...arguments);
        this.iGi = void 0;
        this.cdc = void 0;
        this.s7 = 0
    }
    GetMoveLocationAndRotator(t = !0)
    {

        var i = this.cdc?.GetStackableLocation();
        s = this.cdc?.GetStackableRotator(t);
        return i && s ? [i, s] : super.GetMoveLocationAndRotator(t)
    }
    ItemEnter(t)
    {

        var i = new Set;
        let s = 1;
        e = (t.SetCurrentPoint(this), t);
        r = t.GetNextItem();
        for (; void 0 !== r;)
        {

            if (i.has(r.GetId()))
            {

                Log_1.Log.CheckError() && Log_1.Log.Error("Chess", 48, "ItemEnter 发生循环，数据错误");
                break
            }
            s++;
            r.SetCurrentPoint(this);
            e = r, i.add(r.GetId());
            r = r.GetNextItem()
        }
        this.cdc ? this.cdc.SetNextItem(t) : this.iGi = t;
        this.cdc = e;
        this.s7 += s
    }
    ItemLeave(t)
    {

        var e = t;
        if (e === this.iGi) this.iGi = void 0;
        this.cdc = void 0;
        this.s7 = 0;
        else
        {

            let t = void 0;
            i = 0;
            s = this.iGi;
            for (; i < this.s7 && s !== e;) s = (t = s)?.GetNextItem(), i++;
            i !== this.s7 && (this.cdc = t; this.cdc?.SetNextItem(void 0); this.s7 = i)
        }
    }
    ChangeItemToMaxPriority(s)
    {

        if (!(this.s7 <= 1) && this.iGi && this.cdc)
        {

            var e = s.GetId();
            if (e !== this.cdc.GetId())
            {

                var r = s.GetNextItem();
                if (r)
                {

                    var h = this.GetPointLocation();
                    o = this.GetPointRotator(s.RotationIsForward());
                    if (e === this.iGi.GetId())
                    {

                        s.SetNextItem(void 0);
                        const n = this.cdc.GetStackableLocation();
                        s.Teleport(n || h, o);
                        this.cdc.SetNextItem(s);
                        this.cdc = s, r.Teleport(h, o), void(this.iGi = r)
                    }
                    else
                    {

                        let t = 0;
                        i = this.iGi;
                        for (; t < this.s7;)
                        {

                            var a = i.GetNextItem();
                            if (!a) return;
                            if (a.GetId() === e) break;
                            i = a, t++
                        }
                        i.SetNextItem(void 0);
                        s.SetNextItem(void 0);
                        const n = this.cdc.GetStackableLocation();
                        s.Teleport(n || h, o);
                        this.cdc.SetNextItem(s);
                        this.cdc = s;
                        s = i.GetStackableLocation();
                        r.Teleport(s || h, o);
                        i.SetNextItem(r)
                    }
                }
            }
        }
    }
    ComparePriority(t, i)
    {

        var s = t.GetId();
        e = i.GetId();
        let r = 0;
        h = this.iGi;
        for (; h && r < this.s7;)
        {

            var o = h.GetId();
            if (o === s) return 1;
            if (o === e) return -1;
            h = h.GetNextItem(), r++
        }
        return 0
    }
    HasItem()
    {

        return 0 < this.s7
    }
    FindPreviousItem(i)
    {

        if (this.iGi && i !== this.iGi)
        {

            let t = this.iGi;
            for (; t;)
            {

                if (t.GetNextItem() === i) return t;
                t = t.GetNextItem()
            }
        }
    }
    GetHeadItem()
    {

        return this.iGi
    }
}
exports.StackableChessboardPoint = StackableChessboardPoint;
//# sourceMappingURL=StackableChessboradPoint.js.map
