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
        if (!this.rrS.has(t))
        {
            this.rrS.add(t);
            var e = [];
            for (const s of t.GetInteractPoints())
            {
                var i = this.orS++;
                this.Ijc.set(i, s);
                this.nrS.set(s, i), e.push(i), s.Init()
            }
            this.srS.set(t, e)
        }
    }
    static Unregister(t)
    {
        if (this.rrS.delete(t))
        {
            var e = this.srS.get(t);
            if (e)
            {
                for (const s of e)
                {
                    var i = this.Ijc.get(s);
                    i && (i.Clear(); this.nrS.delete(i));
                    this.Ijc.delete(s);
                    this.arS(s)
                }
                this.srS.delete(t)
            }
        }
    }
    static GetPoints()
    {
        return this.Ijc
    }
    static GetSources()
    {
        return this.rrS
    }
    static GetPoint(t)
    {
        return this.Ijc.get(t)
    }
    static GetPointId(t)
    {
        return this.nrS.get(t)
    }
    static AddPointRemovedListener(t)
    {
        this.hrS.add(t)
    }
    static RemovePointRemovedListener(t)
    {
        this.hrS.delete(t)
    }
    static Clear()
    {
        for (var [t, e] of this.Ijc) e.Clear();
        this.arS(t);
        this.rrS.clear();
        this.Ijc.clear();
        this.nrS = new WeakMap;
        this.srS.clear();
        this.hrS.clear();
        this.orS = 1
    }
    static arS(t)
    {
        for (const e of this.hrS) e(t)
    }
}(exports.SceneInteractPointManager = SceneInteractPointManager).orS = 1;
SceneInteractPointManager.rrS = new Set;
SceneInteractPointManager.Ijc = new Map;
SceneInteractPointManager.nrS = new WeakMap;
SceneInteractPointManager.srS = new Map;
SceneInteractPointManager.hrS = new Set;
//# sourceMappingURL=SceneInteractPointManager.js.map
