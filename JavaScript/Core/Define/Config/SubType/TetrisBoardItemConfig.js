"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TetrisBoardItemConfig = void 0;
class TetrisBoardItemConfig
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get Color()
    {

        return this.color()
    }
    get Gem()
    {

        return this.gem()
    }
    get Seal()
    {

        return this.seal()
    }
    get Block()
    {

        return this.block()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsTetrisBoardItemConfig(t, s)
    {

        return (s || new TetrisBoardItemConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    color()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    gem()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    seal()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    block()
    {

        var t = this.J7.__offset(this.z7, 10);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.TetrisBoardItemConfig = TetrisBoardItemConfig;
//# sourceMappingURL=TetrisBoardItemConfig.js.map
