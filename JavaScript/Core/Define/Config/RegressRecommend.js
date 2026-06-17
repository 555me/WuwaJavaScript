"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RegressRecommend = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RegressRecommend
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
    get ActivityGroup()
    {

        return this.activitygroup()
    }
    get Sort()
    {

        return this.sort()
    }
    get Icon()
    {

        return this.icon()
    }
    get Title()
    {

        return this.title()
    }
    get TagIcon()
    {

        return this.tagicon()
    }
    get ShowReward()
    {

        return this.showreward()
    }
    get JumpParam()
    {

        return this.jumpparam()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRegressRecommend(t, s)
    {

        return (s || new RegressRecommend).__init(t.readInt32(t.position()) + t.position(), t)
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
    activitygroup()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sort()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    title(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    tagicon(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    showreward()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    jumpparam()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RegressRecommend = RegressRecommend;
//# sourceMappingURL=RegressRecommend.js.map
