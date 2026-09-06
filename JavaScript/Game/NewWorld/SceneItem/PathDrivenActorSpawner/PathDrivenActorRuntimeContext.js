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
        this.EOy = new Map;
        this.IOy = 0
    }
    get Version()
    {
        return this.IOy
    }
    get StagnationCount()
    {
        return this.EOy.size
    }
    IsStagnated(t)
    {
        return this.EOy.has(t)
    }
    MarkStagnated(t, e)
    {
        var s = this.EOy.get(t) ?? 0;
        e = s | e;
        return e !== s && (this.EOy.set(t, e); 0 === s) && (this.IOy++, !0)
    }
    UnmarkStagnated(t, e)
    {
        var s = this.EOy.get(t);
        return void 0 !== s && (e = s & ~e) !== s && (0 != e ? (this.EOy.set(t, e), !1) : (this.EOy.delete(t); this.IOy++, !0))
    }
    RemoveActor(t)
    {
        this.UnmarkStagnated(t, exports.STAGNATION_SOURCE_ALL)
    }
    Reset()
    {
        this.EOy.size <= 0 || (this.EOy.clear(); this.IOy++)
    }
}
exports.PathDrivenActorRuntimeContext = PathDrivenActorRuntimeContext;
//# sourceMappingURL=PathDrivenActorRuntimeContext.js.map
