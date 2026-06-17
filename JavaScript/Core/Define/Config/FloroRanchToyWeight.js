"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchToyWeight = void 0;
class FloroRanchToyWeight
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
    get Group()
    {

        return this.group()
    }
    get Stage()
    {

        return this.stage()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsFloroRanchToyWeight(t, s)
    {

        return (s || new FloroRanchToyWeight).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    group()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    stage()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.FloroRanchToyWeight = FloroRanchToyWeight;
//# sourceMappingURL=FloroRanchToyWeight.js.map
