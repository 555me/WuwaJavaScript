"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SilentAreaDetection = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class SilentAreaDetection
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
    get GuideId()
    {
        return this.guideid()
    }
    get LevelPlayList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.levelplaylistLength(); this.levelplaylist, this)
    }
    get InstanceSubTypeDescription()
    {
        return this.instancesubtypedescription()
    }
    get DangerType()
    {
        return this.dangertype()
    }
    get Secondary()
    {
        return this.secondary()
    }
    get TypeDescription2()
    {
        return this.typedescription2()
    }
    get MatType()
    {
        return this.mattype()
    }
    get AttributesDescriptionLock()
    {
        return this.attributesdescriptionlock()
    }
    get AttributesDescriptionUnlock()
    {
        return this.attributesdescriptionunlock()
    }
    get BigIcon()
    {
        return this.bigicon()
    }
    get Icon()
    {
        return this.icon()
    }
    get LockBigIcon()
    {
        return this.lockbigicon()
    }
    get TemporaryIconUnLock()
    {
        return this.temporaryiconunlock()
    }
    get TemporaryIconlock()
    {
        return this.temporaryiconlock()
    }
    get ShowReward()
    {
        return this.showreward()
    }
    get ShowRewardMap()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.showrewardmapLength(); this.showrewardmapKey; this.showrewardmapValue, this)
    }
    showrewardmapKey(t)
    {
        return this.showrewardmap(t)?.key()
    }
    showrewardmapValue(t)
    {
        return this.showrewardmap(t)?.value()
    }
    get ShowRewardMapCalabash()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.showrewardmapcalabashLength(); this.showrewardmapcalabashKey; this.showrewardmapcalabashValue, this)
    }
    showrewardmapcalabashKey(t)
    {
        return this.showrewardmapcalabash(t)?.key()
    }
    showrewardmapcalabashValue(t)
    {
        return this.showrewardmapcalabash(t)?.value()
    }
    get BeginTimeStamp()
    {
        return this.begintimestamp()
    }
    get PreOpenId()
    {
        return this.preopenid()
    }
    get MarkId()
    {
        return this.markid()
    }
    get LockCon()
    {
        return this.lockcon()
    }
    get MapId()
    {
        return this.mapid()
    }
    get PhantomId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.phantomidLength(); this.phantomid, this)
    }
    get FirstDropId()
    {
        return this.firstdropid()
    }
    get AdditionalId()
    {
        return this.additionalid()
    }
    get SortId()
    {
        return this.sortid()
    }
    get NewContent()
    {
        return this.newcontent()
    }
    get DetectionTabType()
    {
        return this.detectiontabtype()
    }
    get PhantomFetterGroup()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.phantomfettergroupLength(); this.phantomfettergroup, this)
    }
    get WeaponFetterGroup()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.weaponfettergroupLength(); this.weaponfettergroup, this)
    }
    get PeriodicityChallengeType()
    {
        return this.periodicitychallengetype()
    }
    get DetectionTitlePanel()
    {
        return this.detectiontitlepanel()
    }
    get LeftBgSprite()
    {
        return this.leftbgsprite()
    }
    get RightBgSprite()
    {
        return this.rightbgsprite()
    }
    get LeftBgTexture()
    {
        return this.leftbgtexture()
    }
    get DungeonId()
    {
        return this.dungeonid()
    }
    get JumpType()
    {
        return this.jumptype()
    }
    get InstanceDungeonEntranceId()
    {
        return this.instancedungeonentranceid()
    }
    get JumpWithSubDungeonId()
    {
        return this.jumpwithsubdungeonid()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSilentAreaDetection(t, i)
    {
        return (i || new SilentAreaDetection).__init(t.readInt32(t.position()) + t.position(), t)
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
    guideid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetLevelplaylistAt(t)
    {
        return this.levelplaylist(t)
    }
    levelplaylist(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    levelplaylistLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    levelplaylistArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    instancesubtypedescription(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    dangertype()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    secondary()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    typedescription2()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mattype()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    attributesdescriptionlock(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    attributesdescriptionunlock(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bigicon(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    lockbigicon(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    temporaryiconunlock(t)
    {
        var i = this.J7.__offset(this.z7, 32);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    temporaryiconlock(t)
    {
        var i = this.J7.__offset(this.z7, 34);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    showreward()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetShowrewardmapAt(t, i)
    {
        return this.showrewardmap(t)
    }
    showrewardmap(t, i)
    {
        var s = this.J7.__offset(this.z7, 38);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    showrewardmapLength()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetShowrewardmapcalabashAt(t, i)
    {
        return this.showrewardmapcalabash(t)
    }
    showrewardmapcalabash(t, i)
    {
        var s = this.J7.__offset(this.z7, 40);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    showrewardmapcalabashLength()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    begintimestamp()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    preopenid()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    markid()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lockcon()
    {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mapid()
    {
        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.readInt32(this.z7 + t) : 8
    }
    GetPhantomidAt(t)
    {
        return this.phantomid(t)
    }
    phantomid(t)
    {
        var i = this.J7.__offset(this.z7, 52);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    phantomidLength()
    {
        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    phantomidArray()
    {
        var t = this.J7.__offset(this.z7, 52);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    firstdropid()
    {
        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    additionalid()
    {
        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 58);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    newcontent(t)
    {
        var i = this.J7.__offset(this.z7, 60);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    detectiontabtype()
    {
        var t = this.J7.__offset(this.z7, 62);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPhantomfettergroupAt(t)
    {
        return this.phantomfettergroup(t)
    }
    phantomfettergroup(t)
    {
        var i = this.J7.__offset(this.z7, 64);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    phantomfettergroupLength()
    {
        var t = this.J7.__offset(this.z7, 64);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    phantomfettergroupArray()
    {
        var t = this.J7.__offset(this.z7, 64);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetWeaponfettergroupAt(t)
    {
        return this.weaponfettergroup(t)
    }
    weaponfettergroup(t)
    {
        var i = this.J7.__offset(this.z7, 66);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    weaponfettergroupLength()
    {
        var t = this.J7.__offset(this.z7, 66);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    weaponfettergroupArray()
    {
        var t = this.J7.__offset(this.z7, 66);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    periodicitychallengetype()
    {
        var t = this.J7.__offset(this.z7, 68);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    detectiontitlepanel()
    {
        var t = this.J7.__offset(this.z7, 70);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    leftbgsprite(t)
    {
        var i = this.J7.__offset(this.z7, 72);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    rightbgsprite(t)
    {
        var i = this.J7.__offset(this.z7, 74);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    leftbgtexture(t)
    {
        var i = this.J7.__offset(this.z7, 76);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    dungeonid()
    {
        var t = this.J7.__offset(this.z7, 78);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    jumptype()
    {
        var t = this.J7.__offset(this.z7, 80);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instancedungeonentranceid()
    {
        var t = this.J7.__offset(this.z7, 82);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    jumpwithsubdungeonid()
    {
        var t = this.J7.__offset(this.z7, 84);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SilentAreaDetection = SilentAreaDetection;
//# sourceMappingURL=SilentAreaDetection.js.map
