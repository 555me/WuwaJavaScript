"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueEventChoice = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoverRogueEventChoice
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
    get Params()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.paramsLength(); this.params, this)
    }
    get BriefDesc()
    {
        return this.briefdesc()
    }
    get BriefDescParams()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.briefdescparamsLength(); this.briefdescparams, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRoverRogueEventChoice(t, s)
    {
        return (s || new RoverRogueEventChoice).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetParamsAt(t)
    {
        return this.params(t)
    }
    params(t, s)
    {
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    paramsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    briefdesc(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetBriefdescparamsAt(t)
    {
        return this.briefdescparams(t)
    }
    briefdescparams(t, s)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    briefdescparamsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.RoverRogueEventChoice = RoverRogueEventChoice;
//# sourceMappingURL=RoverRogueEventChoice.js.map
