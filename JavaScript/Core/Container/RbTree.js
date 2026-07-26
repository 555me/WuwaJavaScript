"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RbTree = void 0;
const Json_1 = require("../Common/Json");
Log_1 = require("../Common/Log");
Queue_1 = require("./Queue");
class RbNode
{
    constructor()
    {
        this.Parent = void 0;
        this.Left = void 0;
        this.Right = void 0;
        this.Item = void 0;
        this.IsRed = !1
    }
    BreakChildLink(i)
    {
        this.Left === i ? this.Left = void 0 : this.Right === i ? this.Right = void 0 : Log_1.Log.CheckError() && Log_1.Log.Error("Core", 6, "待移除的节点并非其子节点")
    }
    Clear()
    {
        this.Parent = void 0;
        this.Left = void 0;
        this.Right = void 0;
        this.Item = void 0;
        this.IsRed = !1
    }
}
class RbTree
{
    constructor(i)
    {
        this.E7 = i;
        this.q7 = new Array;
        this.G7 = new Map;
        this.t6 = 0;
        this.gc = void 0;
        this.N7 = void 0
    }
    Clear()
    {
        for (var [, i] of this.G7) i.Clear();
        this.q7.push(i);
        this.G7.clear();
        this.t6 = 0;
        this.gc = void 0;
        this.N7 = void 0
    }
    get IsEmpty()
    {
        return !this.gc
    }
    get Size()
    {
        return this.t6
    }
    get ExtremelyLeft()
    {
        return this.N7?.Item
    }
    RemoveExtremelyLeft()
    {
        this.O7(this.N7)
    }
    Insert(t)
    {
        if (this.G7.has(t)) Log_1.Log.CheckError() && Log_1.Log.Error("Core", 6, "Item已经在RbTree里面了", ["Item", t]);
        else
        {
            let i = this.q7.pop();
            (i = i || new RbNode).Item = t;
            i.IsRed = !0;
            this.k7(i)
        }
    }
    Remove(i)
    {
        var t = this.G7.get(i);
        void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("Core", 6, "Item不在RbTree里面", ["Item", i]) : this.O7(t)
    }
    k7(t)
    {
        if (++this.t6; this.G7.set(t.Item, t); this.gc)
        {
            let i = this.gc;
            for (;;)
                if (this.E7(t.Item, i.Item) < 0)
                {
                    if (!i.Left)
                    {
                        (i.Left = t).Parent = i;
                        break
                    }
                    i = i.Left
                }
            else
            {
                if (!i.Right)
                {
                    (i.Right = t).Parent = i;
                    break
                }
                i = i.Right
            }
            this.F7(t);
            this.V7()
        }
        else this.gc = t;
        this.gc.IsRed = !1;
        this.N7 = t
    }
    O7(i)
    {
        --this.t6;
        this.G7.delete(i.Item);
        let s = i;
        for (; s.Left || s.Right;)
        {
            let i = 0;
            t = s.Left;
            if (t)
                for (i = 1; t.Right;) i++;
            t = t.Right;
            let e = 0;
            r = s.Right;
            if (r)
                for (e = 1; r.Left;) ++e;
            r = r.Left;
            s = i >= e ? (s.Item = t.Item; this.G7.set(s.Item, s), t) : (s.Item = r.Item; this.G7.set(s.Item, s), r)
        }
        var t;
        i = s.Parent;
        i ? (this.N7 === s && (this.N7 = i), s.IsRed ? (i.BreakChildLink(s), s.Clear(); this.q7.push(s)) : (t = i.Left === s, i.BreakChildLink(s), s.Clear(); this.q7.push(s); this.H7(i, t); this.V7())) : (this.gc = void 0; this.N7 = void 0, s.Clear(); this.q7.push(s))
    }
    F7(i)
    {
        this.gc.IsRed = !1;
        let t = i;
        for (; t.IsRed && t.Parent;)
        {
            var e = t.Parent;
            if (!e.IsRed)
            {
                if (e.Left?.IsRed && e.Right?.IsRed)
                {
                    e.Left.IsRed = !1;
                    e.Right.IsRed = !1;
                    e.IsRed = !0;
                    t = e;
                    continue
                }
                break
            }
            var r = e.Parent;
            r.Left?.IsRed && r.Right?.IsRed ? (r.Left.IsRed = !1; r.Right.IsRed = !1; r.IsRed = !0; t = r) : t === e.Left ? r.Left === e ? (t.IsRed = !1; this.j7(r); t = e) : (e.IsRed = !1; this.j7(e); this.W7(r)) : r.Left === e ? (e.IsRed = !1; this.W7(e); this.j7(r)) : (t.IsRed = !1; this.W7(r); t = e)
        }
    }
    H7(i, t)
    {
        let e = t;
        r = i;
        for (; r;)
        {
            if (r.IsRed)
            {
                e ? (r.IsRed = !1; r.Right.IsRed = !0, r.Right.Left?.IsRed ? this.F7(r.Right.Left) : r.Right.Right?.IsRed && this.F7(r.Right.Right)) : (r.IsRed = !1; r.Left.IsRed = !0, r.Left.Left?.IsRed ? this.F7(r.Left.Left) : r.Left.Right?.IsRed && this.F7(r.Left.Right));
                break
            }
            if (e)
            {
                if (r.Right.IsRed)
                {
                    r.Right.IsRed = !1;
                    var s = r.Right.Left;
                    s.IsRed = !0;
                    this.W7(r), s.Left?.IsRed ? this.F7(s.Left) : s.Right?.IsRed && this.F7(s.Right);
                    break
                }
                if (r.Right.Right?.IsRed)
                {
                    r.Right.Right.IsRed = !1;
                    this.W7(r);
                    break
                }
                if (r.Right.Left?.IsRed)
                {
                    r.Right.Left.IsRed = !1;
                    this.j7(r.Right);
                    this.W7(r);
                    break
                }
                r.Right.IsRed = !0
            }
            else
            {
                if (r.Left.IsRed)
                {
                    r.Left.IsRed = !1;
                    s = r.Left.Right;
                    s.IsRed = !0;
                    this.j7(r), s.Right?.IsRed ? this.F7(s.Right) : s.Left?.IsRed && this.F7(s.Left);
                    break
                }
                if (r.Left.Left?.IsRed)
                {
                    r.Left.Left.IsRed = !1;
                    this.j7(r);
                    break
                }
                if (r.Left.Right?.IsRed)
                {
                    r.Left.Right.IsRed = !1;
                    this.W7(r.Left);
                    this.j7(r);
                    break
                }
                r.Left.IsRed = !0
            }
            if (!r.Parent) break;
            e = r.Parent.Left === r;
            r = r.Parent
        }
    }
    V7()
    {
        for (; this.gc.Parent;) this.gc = this.gc.Parent;
        for (this.gc.IsRed = !1; this.N7.Parent?.Right === this.N7;) this.N7 = this.N7.Parent;
        for (; this.N7.Left;) this.N7 = this.N7.Left
    }
    j7(i)
    {
        var t = i.Parent;
        e = i.Left;
        r = e.Right;
        e.Parent = t, (e.Right = i).Parent = e, (i.Left = r) && (r.Parent = i), t && (t.Left === i ? t.Left = e : t.Right = e)
    }
    W7(i)
    {
        var t = i.Parent;
        e = i.Right;
        r = e.Left;
        e.Parent = t, (e.Left = i).Parent = e, (i.Right = r) && (r.Parent = i), t && (t.Left === i ? t.Left = e : t.Right = e)
    }
    ForEach(t)
    {
        if (this.gc)
        {
            let i = this.N7;
            for (; i;)
            {
                if (!t(i.Item)) return;
                if (i.Right)
                    for (i = i.Right; i.Left;) i = i.Left;
                else
                {
                    if (!i.Parent) break;
                    for (; i.Parent;)
                    {
                        if (i === i.Parent.Left)
                        {
                            i = i.Parent;
                            break
                        }
                        if (i = i.Parent; this.gc === i) return
                    }
                }
            }
        }
    }
    ForEachReverse(t)
    {
        if (this.gc)
        {
            let i = this.gc;
            for (; i.Right;) i = i.Right;
            for (; i;)
            {
                if (!t(i.Item)) return;
                if (i.Left)
                    for (i = i.Left; i.Right;) i = i.Right;
                else
                {
                    if (!i.Parent) break;
                    for (; i.Parent;)
                    {
                        if (i === i.Parent.Right)
                        {
                            i = i.Parent;
                            break
                        }
                        if (i = i.Parent; this.gc === i) return
                    }
                }
            }
        }
    }
    ForEachFrom(t, e)
    {
        if (this.gc)
        {
            let i = this.G7.get(t);
            if (i)
                for (; i;)
                {
                    if (!e(i.Item)) return;
                    if (i.Right)
                        for (i = i.Right; i.Left;) i = i.Left;
                    else
                    {
                        if (!i.Parent) break;
                        for (; i.Parent;)
                        {
                            if (i === i.Parent.Left)
                            {
                                i = i.Parent;
                                break
                            }
                            if (i = i.Parent; this.gc === i) return
                        }
                    }
                }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Core", 105, "From不在RbTree里面", ["From", t])
        }
    }
    CheckRbTree()
    {
        if (this.gc)
        {
            if (this.gc.Parent || this.gc.IsRed) return !1;
            let i = this.gc;
            for (; i.Left;) i = i.Left;
            if (i !== this.N7) return Log_1.Log.CheckError() && Log_1.Log.Error("Core", 6, "Extremely Left Error."), !1;
            var e = new Queue_1.Queue;
            r = (e.Push(this.gc), new Queue_1.Queue);
            r.Push(1);
            let t = -1;
            for (; !e.Empty;)
            {
                var s = e.Pop();
                h = r.Pop();
                if (!s.Left || !s.Right)
                    if (t < 0) t = h;
                    else if (t !== h) return !1;
                if (s.Left)
                {
                    if (s.Left.IsRed && s.IsRed) return !1;
                    e.Push(s.Left), r.Push(s.Left.IsRed ? h : h + 1)
                }
                if (s.Right)
                {
                    if (s.Right.IsRed && s.IsRed) return !1;
                    e.Push(s.Right), r.Push(s.Right.IsRed ? h : h + 1)
                }
            }
        }
        return !0
    }
    PrintRbTree()
    {
        if (this.gc)
        {
            let t = new Queue_1.Queue;
            e = (t.Push(this.gc), 1);
            r = new Queue_1.Queue;
            for (; 0 < e;)
            {
                e = 0;
                let i = "";
                for (; !t.Empty;)
                {
                    var s = t.Pop();
                    s ? (s.IsRed ? i += `		(${Json_1.Json.Encode(s.Item)})` : i += `		` + Json_1.Json.Encode(s.Item), r.Push(s.Left), r.Push(s.Right), s.Left && e++, s.Right && e++) : (i += "\t\tNA", r.Push(void 0), r.Push(void 0))
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Core", 6, i);
                var h = t;
                t = r;
                r = h
            }
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Core", 6, "EmptyTree")
    }
}
exports.RbTree = RbTree;
//# sourceMappingURL=RbTree.js.map
