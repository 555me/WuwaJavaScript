"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DartMode = void 0;
class DartMode
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {
        return this.id()
    }
    get Total()
    {
        return this.total()
    }
    get MaxTurn()
    {
        return this.maxturn()
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsDartMode(t, r)
    {
        return (r || new DartMode).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    total()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxturn()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DartMode = DartMode;
//# sourceMappingURL=DartMode.js.map
