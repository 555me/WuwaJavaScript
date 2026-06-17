"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchWeeklyChoice = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FloroRanchWeeklyChoice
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
    get Desc()
    {

        return this.desc()
    }
    get NameParam()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.nameparamLength(); this.nameparam, this)
    }
    get NeedRemoveToyCount()
    {

        return this.needremovetoycount()
    }
    get NeedEmptyGridCount()
    {

        return this.needemptygridcount()
    }
    get ToyRelateQuality()
    {

        return this.toyrelatequality()
    }
    get GetToyRelateQuality()
    {

        return this.gettoyrelatequality()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsFloroRanchWeeklyChoice(t, e)
    {

        return (e || new FloroRanchWeeklyChoice).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {

        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    GetNameparamAt(t)
    {

        return this.nameparam(t)
    }
    nameparam(t, e)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, e) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    nameparamLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    needremovetoycount()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    needemptygridcount()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    toyrelatequality()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    gettoyrelatequality()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.FloroRanchWeeklyChoice = FloroRanchWeeklyChoice;
//# sourceMappingURL=FloroRanchWeeklyChoice.js.map
