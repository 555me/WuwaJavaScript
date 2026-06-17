"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewbieCourseV2 = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class NewbieCourseV2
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
    get ActivityId()
    {
        return this.activityid()
    }
    get TargetLevel()
    {
        return this.targetlevel()
    }
    get Reward()
    {
        return this.reward()
    }
    get WeaponPreviewList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.weaponpreviewlistLength(); this.weaponpreviewlist, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsNewbieCourseV2(t, i)
    {
        return (i || new NewbieCourseV2).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    targetlevel()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    reward()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWeaponpreviewlistAt(t)
    {
        return this.weaponpreviewlist(t)
    }
    weaponpreviewlist(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    weaponpreviewlistLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    weaponpreviewlistArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.NewbieCourseV2 = NewbieCourseV2;
//# sourceMappingURL=NewbieCourseV2.js.map
