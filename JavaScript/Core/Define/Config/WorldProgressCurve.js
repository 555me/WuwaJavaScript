"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WorldProgressCurve = void 0;
class WorldProgressCurve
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
    get OpenDay()
    {

        return this.openday()
    }
    get PersonalScore()
    {

        return this.personalscore()
    }
    get Percent()
    {

        return this.percent()
    }
    get DropId()
    {

        return this.dropid()
    }
    get MotorPreviewId()
    {

        return this.motorpreviewid()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsWorldProgressCurve(t, r)
    {

        return (r || new WorldProgressCurve).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    openday()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    personalscore()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    percent()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    motorpreviewid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.WorldProgressCurve = WorldProgressCurve;
//# sourceMappingURL=WorldProgressCurve.js.map
