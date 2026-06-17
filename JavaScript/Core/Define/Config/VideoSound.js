"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.VideoSound = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class VideoSound
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get CaptionId()
    {

        return this.captionid()
    }
    get CgName()
    {

        return this.cgname()
    }
    get GirlOrBoy()
    {

        return this.girlorboy()
    }
    get EventPath()
    {

        return this.eventpath()
    }
    get StartMoment()
    {

        return this.startmoment()
    }
    get EndMoment()
    {

        return this.endmoment()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsVideoSound(t, i)
    {

        return (i || new VideoSound).__init(t.readInt32(t.position()) + t.position(), t)
    }
    captionid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cgname(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    girlorboy()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 2
    }
    eventpath(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    startmoment()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    endmoment()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readFloat32(this.z7 + t) : -1
    }
}
exports.VideoSound = VideoSound;
//# sourceMappingURL=VideoSound.js.map
