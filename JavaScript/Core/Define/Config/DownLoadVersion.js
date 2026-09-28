"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DownLoadVersion = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DownLoadVersion
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Version()
    {
        return this.version()
    }
    get Type()
    {
        return this.type()
    }
    get Title()
    {
        return this.title()
    }
    get SortId()
    {
        return this.sortid()
    }
    get HelpTitle()
    {
        return this.helptitle()
    }
    get HelpDesc()
    {
        return this.helpdesc()
    }
    get Pic()
    {
        return this.pic()
    }
    get IsRecommend()
    {
        return this.isrecommend()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsDownLoadVersion(t, s)
    {
        return (s || new DownLoadVersion).__init(t.readInt32(t.position()) + t.position(), t)
    }
    version()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    title(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    helptitle(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    helpdesc(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    pic(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    isrecommend()
    {
        var t = this.J7.__offset(this.z7, 18);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.DownLoadVersion = DownLoadVersion;
//# sourceMappingURL=DownLoadVersion.js.map
