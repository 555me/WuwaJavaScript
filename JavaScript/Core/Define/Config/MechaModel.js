"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaModel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class MechaModel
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
    get Name()
    {
        return this.name()
    }
    get Icon()
    {
        return this.icon()
    }
    get OnEnterVoicePool()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.onentervoicepoolLength(); this.onentervoicepool, this)
    }
    get OnDiySuccessVoicePool()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.ondiysuccessvoicepoolLength(); this.ondiysuccessvoicepool, this)
    }
    get BanDiyPartType()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.bandiyparttypeLength(); this.bandiyparttype, this)
    }
    get BindToRole()
    {
        return this.bindtorole()
    }
    get UiMeshId()
    {
        return this.uimeshid()
    }
    get UiScenePerformanceABP()
    {
        return this.uisceneperformanceabp()
    }
    get PreviewUiCamera()
    {
        return this.previewuicamera()
    }
    get DiyUiCamera()
    {
        return this.diyuicamera()
    }
    get DefaultPartItem()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.defaultpartitemLength(); this.defaultpartitemKey; this.defaultpartitemValue, this)
    }
    defaultpartitemKey(t)
    {
        return this.defaultpartitem(t)?.key()
    }
    defaultpartitemValue(t)
    {
        return this.defaultpartitem(t)?.value()
    }
    get PartUiCamera()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.partuicameraLength(); this.partuicameraKey; this.partuicameraValue, this)
    }
    partuicameraKey(t)
    {
        return this.partuicamera(t)?.key()
    }
    partuicameraValue(t)
    {
        return this.partuicamera(t)?.value()
    }
    get OverviewUiCamera()
    {
        return this.overviewuicamera()
    }
    get LevelUpViewCameraHandleName()
    {
        return this.levelupviewcamerahandlename()
    }
    get QualityId()
    {
        return this.qualityid()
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
    get RedDotDisableRule()
    {
        return this.reddotdisablerule()
    }
    get ShowInBag()
    {
        return this.showinbag()
    }
    get ObtainedShowDescription()
    {
        return this.obtainedshowdescription()
    }
    get AttributesDescription()
    {
        return this.attributesdescription()
    }
    get ItemAccess()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.itemaccessLength(); this.itemaccess, this)
    }
    get ManouevreTraitName()
    {
        return this.manouevretraitname()
    }
    get ManouevreTraitDescription()
    {
        return this.manouevretraitdescription()
    }
    get ManouevreTraitIcon()
    {
        return this.manouevretraiticon()
    }
    get ManouevreTraitVideoPath()
    {
        return this.manouevretraitvideopath()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMechaModel(t, i)
    {
        return (i || new MechaModel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetOnentervoicepoolAt(t)
    {
        return this.onentervoicepool(t)
    }
    onentervoicepool(t, i)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, i) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    onentervoicepoolLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetOndiysuccessvoicepoolAt(t)
    {
        return this.ondiysuccessvoicepool(t)
    }
    ondiysuccessvoicepool(t, i)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, i) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    ondiysuccessvoicepoolLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetBandiyparttypeAt(t)
    {
        return this.bandiyparttype(t)
    }
    bandiyparttype(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    bandiyparttypeLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bandiyparttypeArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    bindtorole()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    uimeshid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    uisceneperformanceabp(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    previewuicamera()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    diyuicamera()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDefaultpartitemAt(t, i)
    {
        return this.defaultpartitem(t)
    }
    defaultpartitem(t, i)
    {
        var e = this.J7.__offset(this.z7, 26);
        return e ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    defaultpartitemLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetPartuicameraAt(t, i)
    {
        return this.partuicamera(t)
    }
    partuicamera(t, i)
    {
        var e = this.J7.__offset(this.z7, 28);
        return e ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    partuicameraLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    overviewuicamera(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    levelupviewcamerahandlename(t)
    {
        var i = this.J7.__offset(this.z7, 32);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    qualityid()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    iconmiddle(t)
    {
        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconsmall(t)
    {
        var i = this.J7.__offset(this.z7, 38);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    typedescription(t)
    {
        var i = this.J7.__offset(this.z7, 40);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgdescription(t)
    {
        var i = this.J7.__offset(this.z7, 42);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    reddotdisablerule()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showinbag()
    {
        var t = this.J7.__offset(this.z7, 46);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    obtainedshowdescription(t)
    {
        var i = this.J7.__offset(this.z7, 48);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    attributesdescription(t)
    {
        var i = this.J7.__offset(this.z7, 50);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetItemaccessAt(t)
    {
        return this.itemaccess(t)
    }
    itemaccess(t)
    {
        var i = this.J7.__offset(this.z7, 52);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    itemaccessLength()
    {
        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    itemaccessArray()
    {
        var t = this.J7.__offset(this.z7, 52);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    manouevretraitname(t)
    {
        var i = this.J7.__offset(this.z7, 54);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    manouevretraitdescription(t)
    {
        var i = this.J7.__offset(this.z7, 56);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    manouevretraiticon(t)
    {
        var i = this.J7.__offset(this.z7, 58);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    manouevretraitvideopath(t)
    {
        var i = this.J7.__offset(this.z7, 60);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.MechaModel = MechaModel;
//# sourceMappingURL=MechaModel.js.map
