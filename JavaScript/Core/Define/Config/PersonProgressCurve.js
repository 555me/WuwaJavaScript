"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PersonProgressCurve = void 0;
class PersonProgressCurve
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
    get Progress()
    {

        return this.progress()
    }
    get DropId()
    {

        return this.dropid()
    }
    get MotorPreviewId()
    {

        return this.motorpreviewid()
    }
    get ShowEffect()
    {

        return this.showeffect()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsPersonProgressCurve(t, r)
    {

        return (r || new PersonProgressCurve).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    progress()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    motorpreviewid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showeffect()
    {

        var t = this.J7.__offset(this.z7, 12);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.PersonProgressCurve = PersonProgressCurve;
//# sourceMappingURL=PersonProgressCurve.js.map
