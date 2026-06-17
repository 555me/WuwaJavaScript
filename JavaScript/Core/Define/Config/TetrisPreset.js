"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TetrisPreset = void 0;
class TetrisPreset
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
    get LevelId()
    {

        return this.levelid()
    }
    get Round()
    {

        return this.round()
    }
    get ShapeId()
    {

        return this.shapeid()
    }
    get Color()
    {

        return this.color()
    }
    get Gem()
    {

        return this.gem()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsTetrisPreset(t, s)
    {

        return (s || new TetrisPreset).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    round()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shapeid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    color()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    gem()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.TetrisPreset = TetrisPreset;
//# sourceMappingURL=TetrisPreset.js.map
