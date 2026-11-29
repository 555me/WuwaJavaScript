"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Area = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class Area
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get AreaId()
    {
        return this.areaid()
    }
    get Level()
    {
        return this.level()
    }
    get CountryId()
    {
        return this.countryid()
    }
    get DeliveryMarkId()
    {
        return this.deliverymarkid()
    }
    get AreaName()
    {
        return this.areaname()
    }
    get MapConfigId()
    {
        return this.mapconfigid()
    }
    get DungeonId()
    {
        return this.dungeonid()
    }
    get Title()
    {
        return this.title()
    }
    get Father()
    {
        return this.father()
    }
    get Tag()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.tagLength(); this.tag, this)
    }
    get Record()
    {
        return this.record()
    }
    get Tips()
    {
        return this.tips()
    }
    get IsInitActived()
    {
        return this.isinitactived()
    }
    get CurveId()
    {
        return this.curveid()
    }
    get WorldMonsterLevelMax()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.worldmonsterlevelmaxLength(); this.worldmonsterlevelmaxKey; this.worldmonsterlevelmaxValue, this)
    }
    worldmonsterlevelmaxKey(t)
    {
        return this.worldmonsterlevelmax(t)?.key()
    }
    worldmonsterlevelmaxValue(t)
    {
        return this.worldmonsterlevelmax(t)?.value()
    }
    get WeatherGroupId()
    {
        return this.weathergroupid()
    }
    get WuYinQuID()
    {
        return this.wuyinquid()
    }
    get StateId()
    {
        return this.stateid()
    }
    get AtmosphereId()
    {
        return this.atmosphereid()
    }
    get EdgeWallName()
    {
        return this.edgewallname()
    }
    get DeliveryMarkType()
    {
        return this.deliverymarktype()
    }
    get SortIndex()
    {
        return this.sortindex()
    }
    get EnterAreaTags()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.enterareatagsLength(); this.enterareatagsKey; this.enterareatagsValue, this)
    }
    enterareatagsKey(t)
    {
        return this.enterareatags(t)?.key()
    }
    enterareatagsValue(t)
    {
        return this.enterareatags(t)?.value()
    }
    get LeaveAreaTags()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.leaveareatagsLength(); this.leaveareatagsKey; this.leaveareatagsValue, this)
    }
    leaveareatagsKey(t)
    {
        return this.leaveareatags(t)?.key()
    }
    leaveareatagsValue(t)
    {
        return this.leaveareatags(t)?.value()
    }
    get PhantomFormationId()
    {
        return this.phantomformationid()
    }
    get PhantomFormationMultiSwitch()
    {
        return this.phantomformationmultiswitch()
    }
    get SunSpiritAreaCollectMaxNum()
    {
        return this.sunspiritareacollectmaxnum()
    }
    get IsDisableInExplore()
    {
        return this.isdisableinexplore()
    }
    get IsPlayerPosNeedCheck()
    {
        return this.isplayerposneedcheck()
    }
    get IsEnableSceneInteractionEffects()
    {
        return this.isenablesceneinteractioneffects()
    }
    get FunctionIDs()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.functionidsLength(); this.functionidsKey; this.functionidsValue, this)
    }
    functionidsKey(t)
    {
        return this.functionids(t)?.key()
    }
    functionidsValue(t)
    {
        return this.functionids(t)?.value()
    }
    get OutAreaBorderConfigId()
    {
        return this.outareaborderconfigid()
    }
    get TreasureChestStatTypes()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.treasurecheststattypesLength(); this.treasurecheststattypes, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsArea(t, s)
    {
        return (s || new Area).__init(t.readInt32(t.position()) + t.position(), t)
    }
    areaid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    countryid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    deliverymarkid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    areaname(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    mapconfigid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 8
    }
    dungeonid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 8
    }
    title(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    father()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTagAt(t)
    {
        return this.tag(t)
    }
    tag(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    tagLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    tagArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    record()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tips()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isinitactived()
    {
        var t = this.J7.__offset(this.z7, 28);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    curveid()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWorldmonsterlevelmaxAt(t, s)
    {
        return this.worldmonsterlevelmax(t)
    }
    worldmonsterlevelmax(t, s)
    {
        var i = this.J7.__offset(this.z7, 32);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    worldmonsterlevelmaxLength()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    weathergroupid()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    wuyinquid()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    stateid()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    atmosphereid()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    edgewallname(t)
    {
        var s = this.J7.__offset(this.z7, 42);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    deliverymarktype()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortindex()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetEnterareatagsAt(t, s)
    {
        return this.enterareatags(t)
    }
    enterareatags(t, s)
    {
        var i = this.J7.__offset(this.z7, 48);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    enterareatagsLength()
    {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetLeaveareatagsAt(t, s)
    {
        return this.leaveareatags(t)
    }
    leaveareatags(t, s)
    {
        var i = this.J7.__offset(this.z7, 50);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    leaveareatagsLength()
    {
        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    phantomformationid()
    {
        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    phantomformationmultiswitch()
    {
        var t = this.J7.__offset(this.z7, 54);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    sunspiritareacollectmaxnum()
    {
        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isdisableinexplore()
    {
        var t = this.J7.__offset(this.z7, 58);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    isplayerposneedcheck()
    {
        var t = this.J7.__offset(this.z7, 60);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    isenablesceneinteractioneffects()
    {
        var t = this.J7.__offset(this.z7, 62);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFunctionidsAt(t, s)
    {
        return this.functionids(t)
    }
    functionids(t, s)
    {
        var i = this.J7.__offset(this.z7, 64);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    functionidsLength()
    {
        var t = this.J7.__offset(this.z7, 64);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    outareaborderconfigid()
    {
        var t = this.J7.__offset(this.z7, 66);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTreasurecheststattypesAt(t)
    {
        return this.treasurecheststattypes(t)
    }
    treasurecheststattypes(t)
    {
        var s = this.J7.__offset(this.z7, 68);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    treasurecheststattypesLength()
    {
        var t = this.J7.__offset(this.z7, 68);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    treasurecheststattypesArray()
    {
        var t = this.J7.__offset(this.z7, 68);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.Area = Area;
//# sourceMappingURL=Area.js.map
