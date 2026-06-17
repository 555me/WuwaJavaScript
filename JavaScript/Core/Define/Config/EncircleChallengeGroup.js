"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EncircleChallengeGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class EncircleChallengeGroup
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
    get Challenges()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.challengesLength(); this.challenges, this)
    }
    get PreviousGroup()
    {

        return this.previousgroup()
    }
    get OpenDay()
    {

        return this.openday()
    }
    get LevelTitle()
    {

        return this.leveltitle()
    }
    get ReduceDiffCnt()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.reducediffcntLength(); this.reducediffcnt, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsEncircleChallengeGroup(t, i)
    {

        return (i || new EncircleChallengeGroup).__init(t.readInt32(t.position()) + t.position(), t)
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
    GetChallengesAt(t)
    {

        return this.challenges(t)
    }
    challenges(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    challengesLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    challengesArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    previousgroup()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    openday()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    leveltitle(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetReducediffcntAt(t)
    {

        return this.reducediffcnt(t)
    }
    reducediffcnt(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    reducediffcntLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    reducediffcntArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.EncircleChallengeGroup = EncircleChallengeGroup;
//# sourceMappingURL=EncircleChallengeGroup.js.map
