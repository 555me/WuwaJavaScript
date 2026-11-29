"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneInteractPointManager = void 0;
class SceneInteractPointManager
{
    static get PointSize()
    {
        return this.Ijc.size
    }
    static Register(t)
    {
        if (!this.isS.has(t))
        {
            this.isS.add(t);
            var e = [];
            for (const s of t.GetInteractPoints())
            {
                var i = this.rsS++;
                this.Ijc.set(i, s);
                this.osS.set(s, i), e.push(i), s.Init()
            }
            this.nsS.set(t, e)
        }
    }
    static Unregister(t)
    {
        if (this.isS.delete(t))
        {
            var e = this.nsS.get(t);
            if (e)
            {
                for (const s of e)
                {
                    var i = this.Ijc.get(s);
                    i && (i.Clear(); this.osS.delete(i));
                    this.Ijc.delete(s);
                    this.ssS(s)
                }
                this.nsS.delete(t)
            }
        }
    }
    static GetPoints()
    {
        return this.Ijc
    }
    static GetSources()
    {
        return this.isS
    }
    static GetPoint(t)
    {
        return this.Ijc.get(t)
    }
    static GetPointId(t)
    {
        return this.osS.get(t)
    }
    static AddPointRemovedListener(t)
    {
        this.asS.add(t)
    }
    static RemovePointRemovedListener(t)
    {
        this.asS.delete(t)
    }
    static Clear()
    {
        for (var [t, e] of this.Ijc) e.Clear();
        this.ssS(t);
        this.isS.clear();
        this.Ijc.clear();
        this.osS = new WeakMap;
        this.nsS.clear();
        this.asS.clear();
        this.rsS = 1
    }
    static ssS(t)
    {
        for (const e of this.asS) e(t)
    }
}(exports.SceneInteractPointManager = SceneInteractPointManager).rsS = 1;
SceneInteractPointManager.isS = new Set;
SceneInteractPointManager.Ijc = new Map;
SceneInteractPointManager.osS = new WeakMap;
SceneInteractPointManager.nsS = new Map;
SceneInteractPointManager.asS = new Set;
//# sourceMappingURL=SceneInteractPointManager.js.map
