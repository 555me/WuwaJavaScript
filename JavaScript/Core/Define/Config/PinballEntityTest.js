"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballEntityTest = void 0;
const Vector_1 = require("./SubType/Vector");
class PinballEntityTest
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
    get MapId()
    {

        return this.mapid()
    }
    get KscEntityId()
    {

        return this.kscentityid()
    }
    get Location()
    {

        return this.location()
    }
    get Rotation()
    {

        return this.rotation()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPinballEntityTest(t, i)
    {

        return (i || new PinballEntityTest).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mapid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    kscentityid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    location(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        return i ? (t || new Vector_1.Vector).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    rotation(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        return i ? (t || new Vector_1.Vector).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
}
exports.PinballEntityTest = PinballEntityTest;
//# sourceMappingURL=PinballEntityTest.js.map
