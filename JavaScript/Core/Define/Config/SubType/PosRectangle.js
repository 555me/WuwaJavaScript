"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PosRectangle = void 0;
class PosRectangle
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get XMin()
    {

        return this.xmin()
    }
    get YMin()
    {

        return this.ymin()
    }
    get XMax()
    {

        return this.xmax()
    }
    get YMax()
    {

        return this.ymax()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsPosRectangle(t, s)
    {

        return (s || new PosRectangle).__init(t.readInt32(t.position()) + t.position(), t)
    }
    xmin()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ymin()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    xmax()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ymax()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PosRectangle = PosRectangle;
//# sourceMappingURL=PosRectangle.js.map
