"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CalabashSkin = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class CalabashSkin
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
    get IsShow()
    {

        return this.isshow()
    }
    get ItemType()
    {

        return this.itemtype()
    }
    get Name()
    {

        return this.name()
    }
    get Icon()
    {

        return this.icon()
    }
    get IconMiddle()
    {

        return this.iconmiddle()
    }
    get IconSmall()
    {

        return this.iconsmall()
    }
    get TypeDescription()
    {

        return this.typedescription()
    }
    get BgDescription()
    {

        return this.bgdescription()
    }
    get AttributesDescription()
    {

        return this.attributesdescription()
    }
    get QualityId()
    {

        return this.qualityid()
    }
    get MainTypeId()
    {

        return this.maintypeid()
    }
    get ShowUseButton()
    {

        return this.showusebutton()
    }
    get ModelId()
    {

        return this.modelid()
    }
    get TransformId()
    {

        return this.transformid()
    }
    get SwitchEffect()
    {

        return this.switcheffect()
    }
    get ShowWhenLocked()
    {

        return this.showwhenlocked()
    }
    get SortIndex()
    {

        return this.sortindex()
    }
    get MaxCapcity()
    {

        return this.maxcapcity()
    }
    get ItemAccess()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.itemaccessLength(); this.itemaccess, this)
    }
    get ShowInInventory()
    {

        return this.showininventory()
    }
    get ObtainedShow()
    {

        return this.obtainedshow()
    }
    get ObtainedShowDescription()
    {

        return this.obtainedshowdescription()
    }
    get ShowInBag()
    {

        return this.showinbag()
    }
    get Destructible()
    {

        return this.destructible()
    }
    get RedDotDisableRule()
    {

        return this.reddotdisablerule()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsCalabashSkin(t, i)
    {

        return (i || new CalabashSkin).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isshow()
    {

        var t = this.J7.__offset(this.z7, 6);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    itemtype()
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
    icon(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconmiddle(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconsmall(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    typedescription(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgdescription(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    attributesdescription(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    qualityid()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maintypeid()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showusebutton()
    {

        var t = this.J7.__offset(this.z7, 28);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    modelid()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    transformid()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    switcheffect(t)
    {

        var i = this.J7.__offset(this.z7, 34);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    showwhenlocked()
    {

        var t = this.J7.__offset(this.z7, 36);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    sortindex()
    {

        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxcapcity()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 99
    }
    GetItemaccessAt(t)
    {

        return this.itemaccess(t)
    }
    itemaccess(t)
    {

        var i = this.J7.__offset(this.z7, 42);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    itemaccessLength()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    itemaccessArray()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    showininventory()
    {

        var t = this.J7.__offset(this.z7, 44);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    obtainedshow()
    {

        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    obtainedshowdescription(t)
    {

        var i = this.J7.__offset(this.z7, 48);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    showinbag()
    {

        var t = this.J7.__offset(this.z7, 50);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    destructible()
    {

        var t = this.J7.__offset(this.z7, 52);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    reddotdisablerule()
    {

        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
}
exports.CalabashSkin = CalabashSkin;
//# sourceMappingURL=CalabashSkin.js.map
