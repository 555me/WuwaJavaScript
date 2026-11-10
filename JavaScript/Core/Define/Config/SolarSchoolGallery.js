"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolGallery = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolGallery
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
    get SortId()
    {
        return this.sortid()
    }
    get Type()
    {
        return this.type()
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get UnlockCondition()
    {
        return this.unlockcondition()
    }
    get DropId()
    {
        return this.dropid()
    }
    get IsLockHide()
    {
        return this.islockhide()
    }
    get ClientCondition()
    {
        return this.clientcondition()
    }
    get Param()
    {
        return this.param()
    }
    get IconMale()
    {
        return this.iconmale()
    }
    get IconFemale()
    {
        return this.iconfemale()
    }
    get DetailResourceMale()
    {
        return this.detailresourcemale()
    }
    get DetailResourceFemale()
    {
        return this.detailresourcefemale()
    }
    get AudioResource()
    {
        return this.audioresource()
    }
    get Video()
    {
        return this.video()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolGallery(t, i)
    {
        return (i || new SolarSchoolGallery).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 28
    }
    unlockcondition()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    islockhide()
    {
        var t = this.J7.__offset(this.z7, 16);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    clientcondition()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    param()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    iconmale(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconfemale(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    detailresourcemale(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    detailresourcefemale(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    audioresource(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    video(t)
    {
        var i = this.J7.__offset(this.z7, 32);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.SolarSchoolGallery = SolarSchoolGallery;
//# sourceMappingURL=SolarSchoolGallery.js.map
