"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomDirectRefining = void 0;
class PhantomDirectRefining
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
    get FetterGroup()
    {

        return this.fettergroup()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPhantomDirectRefining(t, i)
    {

        return (i || new PhantomDirectRefining).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    fettergroup()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PhantomDirectRefining = PhantomDirectRefining;
//# sourceMappingURL=PhantomDirectRefining.js.map
