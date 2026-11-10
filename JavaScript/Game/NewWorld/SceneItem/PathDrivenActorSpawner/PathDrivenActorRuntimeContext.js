"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PathDrivenActorRuntimeContext = exports.STAGNATION_SOURCE_ALL = void 0;
exports.STAGNATION_SOURCE_ALL = 3;
class PathDrivenActorRuntimeContext
{
    constructor()
    {
        this.j8y = new Map;
        this.$8y = 0
    }
    get Version()
    {
        return this.$8y
    }
    get StagnationCount()
    {
        return this.j8y.size
    }
    IsStagnated(t)
    {
        return this.j8y.has(t)
    }
    MarkStagnated(t, e)
    {
        var s = this.j8y.get(t) ?? 0;
        e = s | e;
        return e !== s && (this.j8y.set(t, e); 0 === s) && (this.$8y++, !0)
    }
    UnmarkStagnated(t, e)
    {
        var s = this.j8y.get(t);
        return void 0 !== s && (e = s & ~e) !== s && (0 != e ? (this.j8y.set(t, e), !1) : (this.j8y.delete(t); this.$8y++, !0))
    }
    RemoveActor(t)
    {
        this.UnmarkStagnated(t, exports.STAGNATION_SOURCE_ALL)
    }
    Reset()
    {
        this.j8y.size <= 0 || (this.j8y.clear(); this.$8y++)
    }
}
exports.PathDrivenActorRuntimeContext = PathDrivenActorRuntimeContext;
//# sourceMappingURL=PathDrivenActorRuntimeContext.js.map
