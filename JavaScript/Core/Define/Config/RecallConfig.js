"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class RecallConfig
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get RecallId()
    {
        return this.recallid()
    }
    get NeedFinishQuestIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.needfinishquestidsLength(); this.needfinishquestids, this)
    }
    get QuestIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.questidsLength(); this.questids, this)
    }
    get RecallQuests()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.recallquestsLength(); this.recallquestsKey; this.recallquestsValue, this)
    }
    recallquestsKey(t)
    {
        return this.recallquests(t)?.key()
    }
    recallquestsValue(t)
    {
        return this.recallquests(t)?.value()
    }
    get ExitGuideQuestId()
    {
        return this.exitguidequestid()
    }
    get DungeonEntranceId()
    {
        return this.dungeonentranceid()
    }
    get DungeonIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.dungeonidsLength(); this.dungeonids, this)
    }
    get DungeonIdMap()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.dungeonidmapLength(); this.dungeonidmapKey; this.dungeonidmapValue, this)
    }
    dungeonidmapKey(t)
    {
        return this.dungeonidmap(t)?.key()
    }
    dungeonidmapValue(t)
    {
        return this.dungeonidmap(t)?.value()
    }
    get LevelPlayIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.levelplayidsLength(); this.levelplayids, this)
    }
    get RecallLevels()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.recalllevelsLength(); this.recalllevelsKey; this.recalllevelsValue, this)
    }
    recalllevelsKey(t)
    {
        return this.recalllevels(t)?.key()
    }
    recalllevelsValue(t)
    {
        return this.recalllevels(t)?.value()
    }
    get EntryTags()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.entrytagsLength(); this.entrytags, this)
    }
    get FunctionIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.functionidsLength(); this.functionids, this)
    }
    get QuestName()
    {
        return this.questname()
    }
    get ChapterName()
    {
        return this.chaptername()
    }
    get SmallChapterName()
    {
        return this.smallchaptername()
    }
    get AreaTexture()
    {
        return this.areatexture()
    }
    get FunctionViewTexture()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.functionviewtextureLength(); this.functionviewtexture, this)
    }
    get LoadingId()
    {
        return this.loadingid()
    }
    get VideoDownLoadVersion()
    {
        return this.videodownloadversion()
    }
    get BlockList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.blocklistLength(); this.blocklist, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRecallConfig(t, s)
    {
        return (s || new RecallConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    recallid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetNeedfinishquestidsAt(t)
    {
        return this.needfinishquestids(t)
    }
    needfinishquestids(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    needfinishquestidsLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    needfinishquestidsArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetQuestidsAt(t)
    {
        return this.questids(t)
    }
    questids(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    questidsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    questidsArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRecallquestsAt(t, s)
    {
        return this.recallquests(t)
    }
    recallquests(t, s)
    {
        var i = this.J7.__offset(this.z7, 10);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    recallquestsLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    exitguidequestid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dungeonentranceid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDungeonidsAt(t)
    {
        return this.dungeonids(t)
    }
    dungeonids(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    dungeonidsLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    dungeonidsArray()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDungeonidmapAt(t, s)
    {
        return this.dungeonidmap(t)
    }
    dungeonidmap(t, s)
    {
        var i = this.J7.__offset(this.z7, 18);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    dungeonidmapLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetLevelplayidsAt(t)
    {
        return this.levelplayids(t)
    }
    levelplayids(t)
    {
        var s = this.J7.__offset(this.z7, 20);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    levelplayidsLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    levelplayidsArray()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRecalllevelsAt(t, s)
    {
        return this.recalllevels(t)
    }
    recalllevels(t, s)
    {
        var i = this.J7.__offset(this.z7, 22);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    recalllevelsLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetEntrytagsAt(t)
    {
        return this.entrytags(t)
    }
    entrytags(t, s)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    entrytagsLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetFunctionidsAt(t)
    {
        return this.functionids(t)
    }
    functionids(t)
    {
        var s = this.J7.__offset(this.z7, 26);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    functionidsLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    functionidsArray()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    questname(t)
    {
        var s = this.J7.__offset(this.z7, 28);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    chaptername(t)
    {
        var s = this.J7.__offset(this.z7, 30);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    smallchaptername(t)
    {
        var s = this.J7.__offset(this.z7, 32);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    areatexture(t)
    {
        var s = this.J7.__offset(this.z7, 34);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetFunctionviewtextureAt(t)
    {
        return this.functionviewtexture(t)
    }
    functionviewtexture(t, s)
    {
        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    functionviewtextureLength()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    loadingid()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    videodownloadversion()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBlocklistAt(t)
    {
        return this.blocklist(t)
    }
    blocklist(t)
    {
        var s = this.J7.__offset(this.z7, 42);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    blocklistLength()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    blocklistArray()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RecallConfig = RecallConfig;
//# sourceMappingURL=RecallConfig.js.map
