"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpringFestivalSkipEntry = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SpringFestivalSkipEntry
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
    get Activity()
    {

        return this.activity()
    }
    get Name()
    {

        return this.name()
    }
    get JumpId()
    {

        return this.jumpid()
    }
    get FinishCondition()
    {

        return this.finishcondition()
    }
    get UnlockCondition()
    {

        return this.unlockcondition()
    }
    get TrackPosition()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.trackpositionLength(); this.trackposition, this)
    }
    get TrackIconPath()
    {

        return this.trackiconpath()
    }
    get IsTeleport()
    {

        return this.isteleport()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSpringFestivalSkipEntry(t, i)
    {

        return (i || new SpringFestivalSkipEntry).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activity()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    jumpid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finishcondition()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockcondition()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTrackpositionAt(t)
    {

        return this.trackposition(t)
    }
    trackposition(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    trackpositionLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    trackpositionArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    trackiconpath(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    isteleport()
    {

        var t = this.J7.__offset(this.z7, 20);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.SpringFestivalSkipEntry = SpringFestivalSkipEntry;
//# sourceMappingURL=SpringFestivalSkipEntry.js.map
