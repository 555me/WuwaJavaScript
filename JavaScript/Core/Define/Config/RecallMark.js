"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallMark = void 0;
class RecallMark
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
    get RecallId()
    {
        return this.recallid()
    }
    get MarkId()
    {
        return this.markid()
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsRecallMark(t, r)
    {
        return (r || new RecallMark).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recallid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    markid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RecallMark = RecallMark;
//# sourceMappingURL=RecallMark.js.map
