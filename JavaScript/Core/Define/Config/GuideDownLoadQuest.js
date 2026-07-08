"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuideDownLoadQuest = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GuideDownLoadQuest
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
    get QuestId()
    {
        return this.questid()
    }
    get SubPackageList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.subpackagelistLength(); this.subpackagelist, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsGuideDownLoadQuest(t, s)
    {
        return (s || new GuideDownLoadQuest).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSubpackagelistAt(t)
    {
        return this.subpackagelist(t)
    }
    subpackagelist(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    subpackagelistLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    subpackagelistArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.GuideDownLoadQuest = GuideDownLoadQuest;
//# sourceMappingURL=GuideDownLoadQuest.js.map
