"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagStronghold = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FlagStronghold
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
    get MarkId()
    {

        return this.markid()
    }
    get ChallengeLevelId()
    {

        return this.challengelevelid()
    }
    get AreaId()
    {

        return this.areaid()
    }
    get Type()
    {

        return this.type()
    }
    get DropId()
    {

        return this.dropid()
    }
    get EntityConfigId()
    {

        return this.entityconfigid()
    }
    get Name()
    {

        return this.name()
    }
    get MonsterLevel()
    {

        return this.monsterlevel()
    }
    get MonsterIconPath()
    {

        return this.monstericonpath()
    }
    get MonsterDesc()
    {

        return this.monsterdesc()
    }
    get UiRelativePos()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.uirelativeposLength(); this.uirelativepos, this)
    }
    get Index()
    {

        return this.index()
    }
    get RecommendLevel()
    {

        return this.recommendlevel()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsFlagStronghold(t, i)
    {

        return (i || new FlagStronghold).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    markid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    challengelevelid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    areaid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    entityconfigid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    monsterlevel()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    monstericonpath(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    monsterdesc(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetUirelativeposAt(t)
    {

        return this.uirelativepos(t)
    }
    uirelativepos(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    uirelativeposLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    uirelativeposArray()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    index()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recommendlevel()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.FlagStronghold = FlagStronghold;
//# sourceMappingURL=FlagStronghold.js.map
