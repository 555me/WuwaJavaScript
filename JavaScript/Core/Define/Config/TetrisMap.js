"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TetrisMap = void 0;
const TetrisBoardItemConfig_1 = require("./SubType/TetrisBoardItemConfig");
class TetrisMap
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
    get MapID()
    {

        return this.mapid()
    }
    get Column1()
    {

        return this.column1()
    }
    get Column2()
    {

        return this.column2()
    }
    get Column3()
    {

        return this.column3()
    }
    get Column4()
    {

        return this.column4()
    }
    get Column5()
    {

        return this.column5()
    }
    get Column6()
    {

        return this.column6()
    }
    get Column7()
    {

        return this.column7()
    }
    get Column8()
    {

        return this.column8()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsTetrisMap(t, i)
    {

        return (i || new TetrisMap).__init(t.readInt32(t.position()) + t.position(), t)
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
    column1(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        return i ? (t || new TetrisBoardItemConfig_1.TetrisBoardItemConfig).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    column2(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        return i ? (t || new TetrisBoardItemConfig_1.TetrisBoardItemConfig).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    column3(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        return i ? (t || new TetrisBoardItemConfig_1.TetrisBoardItemConfig).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    column4(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        return i ? (t || new TetrisBoardItemConfig_1.TetrisBoardItemConfig).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    column5(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        return i ? (t || new TetrisBoardItemConfig_1.TetrisBoardItemConfig).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    column6(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        return i ? (t || new TetrisBoardItemConfig_1.TetrisBoardItemConfig).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    column7(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        return i ? (t || new TetrisBoardItemConfig_1.TetrisBoardItemConfig).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    column8(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        return i ? (t || new TetrisBoardItemConfig_1.TetrisBoardItemConfig).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
}
exports.TetrisMap = TetrisMap;
//# sourceMappingURL=TetrisMap.js.map
