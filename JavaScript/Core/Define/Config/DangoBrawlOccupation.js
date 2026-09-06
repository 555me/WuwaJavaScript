"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOccupation = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class DangoBrawlOccupation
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
    get WobblePlateId()
    {
        return this.wobbleplateid()
    }
    get AccumulatePro()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.accumulateproLength(); this.accumulateproKey; this.accumulateproValue, this)
    }
    accumulateproKey(t)
    {
        return this.accumulatepro(t)?.key()
    }
    accumulateproValue(t)
    {
        return this.accumulatepro(t)?.value()
    }
    get CoreItemAttr()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.coreitemattrLength(); this.coreitemattr, this)
    }
    get Name()
    {
        return this.name()
    }
    get RoleName()
    {
        return this.rolename()
    }
    get Color()
    {
        return this.color()
    }
    get ColorBackpack()
    {
        return this.colorbackpack()
    }
    get SpineAtlasPaths()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.spineatlaspathsLength(); this.spineatlaspaths, this)
    }
    get SpineSkeletonDataPaths()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.spineskeletondatapathsLength(); this.spineskeletondatapaths, this)
    }
    get SpineAnim()
    {
        return this.spineanim()
    }
    get Icon()
    {
        return this.icon()
    }
    get IconTitle()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.icontitleLength(); this.icontitle, this)
    }
    get IconSmall()
    {
        return this.iconsmall()
    }
    get IconTransparent()
    {
        return this.icontransparent()
    }
    get IconRound()
    {
        return this.iconround()
    }
    get Desc()
    {
        return this.desc()
    }
    get RoleDesc()
    {
        return this.roledesc()
    }
    get TagIdList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.tagidlistLength(); this.tagidlist, this)
    }
    get IconSubTitle()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.iconsubtitleLength(); this.iconsubtitle, this)
    }
    get SpeIcon()
    {
        return this.speicon()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDangoBrawlOccupation(t, i)
    {
        return (i || new DangoBrawlOccupation).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    wobbleplateid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAccumulateproAt(t, i)
    {
        return this.accumulatepro(t)
    }
    accumulatepro(t, i)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    accumulateproLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetCoreitemattrAt(t)
    {
        return this.coreitemattr(t)
    }
    coreitemattr(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    coreitemattrLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    coreitemattrArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    rolename(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    color(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    colorbackpack(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetSpineatlaspathsAt(t)
    {
        return this.spineatlaspaths(t)
    }
    spineatlaspaths(t, i)
    {
        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    spineatlaspathsLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSpineskeletondatapathsAt(t)
    {
        return this.spineskeletondatapaths(t)
    }
    spineskeletondatapaths(t, i)
    {
        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    spineskeletondatapathsLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    spineanim(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetIcontitleAt(t)
    {
        return this.icontitle(t)
    }
    icontitle(t, i)
    {
        var s = this.J7.__offset(this.z7, 28);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    icontitleLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    iconsmall(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icontransparent(t)
    {
        var i = this.J7.__offset(this.z7, 32);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconround(t)
    {
        var i = this.J7.__offset(this.z7, 34);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    roledesc(t)
    {
        var i = this.J7.__offset(this.z7, 38);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetTagidlistAt(t)
    {
        return this.tagidlist(t)
    }
    tagidlist(t)
    {
        var i = this.J7.__offset(this.z7, 40);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    tagidlistLength()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    tagidlistArray()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetIconsubtitleAt(t)
    {
        return this.iconsubtitle(t)
    }
    iconsubtitle(t, i)
    {
        var s = this.J7.__offset(this.z7, 42);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    iconsubtitleLength()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    speicon(t)
    {
        var i = this.J7.__offset(this.z7, 44);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.DangoBrawlOccupation = DangoBrawlOccupation;
//# sourceMappingURL=DangoBrawlOccupation.js.map
