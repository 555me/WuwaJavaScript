"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DaemonHackConfigCsv = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DaemonHackConfigCsv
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
    get CodeMap()
    {

        return this.codemap()
    }
    get CodeMatrix()
    {

        return this.codematrix()
    }
    get CodeBufferSize()
    {

        return this.codebuffersize()
    }
    get TargetCodes()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.targetcodesLength(); this.targetcodes, this)
    }
    get CountDown()
    {

        return this.countdown()
    }
    get FailThreshold()
    {

        return this.failthreshold()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsDaemonHackConfigCsv(t, s)
    {

        return (s || new DaemonHackConfigCsv).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    codemap(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    codematrix(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    codebuffersize()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTargetcodesAt(t)
    {

        return this.targetcodes(t)
    }
    targetcodes(t, s)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    targetcodesLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    countdown()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    failthreshold()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DaemonHackConfigCsv = DaemonHackConfigCsv;
//# sourceMappingURL=DaemonHackConfigCsv.js.map
