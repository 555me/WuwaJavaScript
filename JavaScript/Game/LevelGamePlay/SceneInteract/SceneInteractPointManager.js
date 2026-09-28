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
        if (!this.PWy.has(t))
        {
            this.PWy.add(t);
            var e = [];
            for (const s of t.GetInteractPoints())
            {
                var i = this.DWy++;
                this.Ijc.set(i, s);
                this.AWy.set(s, i), e.push(i), s.Init()
            }
            this.UWy.set(t, e)
        }
    }
    static Unregister(t)
    {
        if (this.PWy.delete(t))
        {
            var e = this.UWy.get(t);
            if (e)
            {
                for (const s of e)
                {
                    var i = this.Ijc.get(s);
                    i && (i.Clear(); this.AWy.delete(i));
                    this.Ijc.delete(s);
                    this.xWy(s)
                }
                this.UWy.delete(t)
            }
        }
    }
    static GetPoints()
    {
        return this.Ijc
    }
    static GetSources()
    {
        return this.PWy
    }
    static GetPoint(t)
    {
        return this.Ijc.get(t)
    }
    static GetPointId(t)
    {
        return this.AWy.get(t)
    }
    static AddPointRemovedListener(t)
    {
        this.BWy.add(t)
    }
    static RemovePointRemovedListener(t)
    {
        this.BWy.delete(t)
    }
    static Clear()
    {
        for (var [t, e] of this.Ijc) e.Clear();
        this.xWy(t);
        this.PWy.clear();
        this.Ijc.clear();
        this.AWy = new WeakMap;
        this.UWy.clear();
        this.BWy.clear();
        this.DWy = 1
    }
    static xWy(t)
    {
        for (const e of this.BWy) e(t)
    }
}(exports.SceneInteractPointManager = SceneInteractPointManager).DWy = 1;
SceneInteractPointManager.PWy = new Set;
SceneInteractPointManager.Ijc = new Map;
SceneInteractPointManager.AWy = new WeakMap;
SceneInteractPointManager.UWy = new Map;
SceneInteractPointManager.BWy = new Set;
//# sourceMappingURL=SceneInteractPointManager.js.map
