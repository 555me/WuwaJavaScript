"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleTowerBranch = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class RoleTowerBranch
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
    get Type()
    {
        return this.type()
    }
    get AddTime()
    {
        return this.addtime()
    }
    get BranchTitle()
    {
        return this.branchtitle()
    }
    get BranchDes()
    {
        return this.branchdes()
    }
    get BranchDesParam()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.branchdesparamLength(); this.branchdesparam, this)
    }
    get BranchTokenList()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.branchtokenlistLength(); this.branchtokenlistKey; this.branchtokenlistValue, this)
    }
    branchtokenlistKey(t)
    {
        return this.branchtokenlist(t)?.key()
    }
    branchtokenlistValue(t)
    {
        return this.branchtokenlist(t)?.value()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRoleTowerBranch(t, s)
    {
        return (s || new RoleTowerBranch).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    addtime()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    branchtitle(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    branchdes(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetBranchdesparamAt(t)
    {
        return this.branchdesparam(t)
    }
    branchdesparam(t, s)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    branchdesparamLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetBranchtokenlistAt(t, s)
    {
        return this.branchtokenlist(t)
    }
    branchtokenlist(t, s)
    {
        var i = this.J7.__offset(this.z7, 16);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    branchtokenlistLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.RoleTowerBranch = RoleTowerBranch;
//# sourceMappingURL=RoleTowerBranch.js.map
