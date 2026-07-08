"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoLevelGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoLevelGroup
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
    get ActivityId()
    {
        return this.activityid()
    }
    get PerId()
    {
        return this.perid()
    }
    get LevelId()
    {
        return this.levelid()
    }
    get Name()
    {
        return this.name()
    }
    get TitleBg()
    {
        return this.titlebg()
    }
    get DifficultyGroup()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.difficultygroupLength(); this.difficultygroup, this)
    }
    get SecondGroup()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.secondgroupLength(); this.secondgroup, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsKurotatoLevelGroup(t, i)
    {
        return (i || new KurotatoLevelGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    perid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    titlebg(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetDifficultygroupAt(t)
    {
        return this.difficultygroup(t)
    }
    difficultygroup(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    difficultygroupLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    difficultygroupArray()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSecondgroupAt(t)
    {
        return this.secondgroup(t)
    }
    secondgroup(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    secondgroupLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    secondgroupArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.KurotatoLevelGroup = KurotatoLevelGroup;
//# sourceMappingURL=KurotatoLevelGroup.js.map
