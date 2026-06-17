"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LineCrossGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class LineCrossGroup
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get GroupId()
    {

        return this.groupid()
    }
    get NeedFinishGroup()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.needfinishgroupLength(); this.needfinishgroup, this)
    }
    get ChallengeList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.challengelistLength(); this.challengelist, this)
    }
    get Name()
    {

        return this.name()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsLineCrossGroup(t, s)
    {

        return (s || new LineCrossGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    groupid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetNeedfinishgroupAt(t)
    {

        return this.needfinishgroup(t)
    }
    needfinishgroup(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    needfinishgroupLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    needfinishgroupArray()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetChallengelistAt(t)
    {

        return this.challengelist(t)
    }
    challengelist(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    challengelistLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    challengelistArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.LineCrossGroup = LineCrossGroup;
//# sourceMappingURL=LineCrossGroup.js.map
