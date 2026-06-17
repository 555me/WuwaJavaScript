"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBuildingType = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TrapDefenseBuildingType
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
    get ActivityId()
    {

        return this.activityid()
    }
    get SortId()
    {

        return this.sortid()
    }
    get Name()
    {

        return this.name()
    }
    get TemplateId()
    {

        return this.templateid()
    }
    get DamageType()
    {

        return this.damagetype()
    }
    get PlacementType()
    {

        return this.placementtype()
    }
    get MaxLevel()
    {

        return this.maxlevel()
    }
    get InitMaxLevel()
    {

        return this.initmaxlevel()
    }
    get IsInitUnlocked()
    {

        return this.isinitunlocked()
    }
    get BranchCount()
    {

        return this.branchcount()
    }
    get AttrShow()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.attrshowLength(); this.attrshow, this)
    }
    get Icon()
    {

        return this.icon()
    }
    get VideoName()
    {

        return this.videoname()
    }
    get VideoPath()
    {

        return this.videopath()
    }
    get CanRotate()
    {

        return this.canrotate()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsTrapDefenseBuildingType(t, i)
    {

        return (i || new TrapDefenseBuildingType).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    templateid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagetype()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    placementtype()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxlevel()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    initmaxlevel()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 2
    }
    isinitunlocked()
    {

        var t = this.J7.__offset(this.z7, 22);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    branchcount()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    GetAttrshowAt(t)
    {

        return this.attrshow(t)
    }
    attrshow(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    attrshowLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attrshowArray()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    icon(t)
    {

        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    videoname(t)
    {

        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    videopath(t)
    {

        var i = this.J7.__offset(this.z7, 32);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    canrotate()
    {

        var t = this.J7.__offset(this.z7, 34);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.TrapDefenseBuildingType = TrapDefenseBuildingType;
//# sourceMappingURL=TrapDefenseBuildingType.js.map
