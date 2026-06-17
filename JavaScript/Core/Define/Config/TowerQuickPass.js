"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TowerQuickPass = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TowerQuickPass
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
    get Num()
    {

        return this.num()
    }
    get QuickPassInst()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.quickpassinstLength(); this.quickpassinst, this)
    }
    get TipText()
    {

        return this.tiptext()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsTowerQuickPass(t, s)
    {

        return (s || new TowerQuickPass).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    num()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetQuickpassinstAt(t)
    {

        return this.quickpassinst(t)
    }
    quickpassinst(t, s)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    quickpassinstLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    tiptext(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.TowerQuickPass = TowerQuickPass;
//# sourceMappingURL=TowerQuickPass.js.map
