"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhotoFightRewardTab = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhotoFightRewardTab
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get TabId()
    {

        return this.tabid()
    }
    get ActivityId()
    {

        return this.activityid()
    }
    get Texture()
    {

        return this.texture()
    }
    get TabTitle()
    {

        return this.tabtitle()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPhotoFightRewardTab(t, i)
    {

        return (i || new PhotoFightRewardTab).__init(t.readInt32(t.position()) + t.position(), t)
    }
    tabid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    texture(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    tabtitle(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.PhotoFightRewardTab = PhotoFightRewardTab;
//# sourceMappingURL=PhotoFightRewardTab.js.map
