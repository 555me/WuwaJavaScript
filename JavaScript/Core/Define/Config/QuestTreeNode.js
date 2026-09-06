"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestTreeNode = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class QuestTreeNode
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
    get ChapterId()
    {
        return this.chapterid()
    }
    get QuestArray()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.questarrayLength(); this.questarray, this)
    }
    get CompleteQuestID()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.completequestidLength(); this.completequestid, this)
    }
    get Name()
    {
        return this.name()
    }
    get QuestChapterName()
    {
        return this.questchaptername()
    }
    get QuestType()
    {
        return this.questtype()
    }
    get NodeType()
    {
        return this.nodetype()
    }
    get MainQuestNode()
    {
        return this.mainquestnode()
    }
    get PreNode()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.prenodeLength(); this.prenode, this)
    }
    get NextNode()
    {
        return this.nextnode()
    }
    get IsChapterEnding()
    {
        return this.ischapterending()
    }
    get IncludeNodes()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.includenodesLength(); this.includenodes, this)
    }
    get UnlockConditions()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.unlockconditionsLength(); this.unlockconditions, this)
    }
    get ChapterName()
    {
        return this.chaptername()
    }
    get AccessPath()
    {
        return this.accesspath()
    }
    get AccessDesc()
    {
        return this.accessdesc()
    }
    get ShowQuestReward()
    {
        return this.showquestreward()
    }
    get SortOrder()
    {
        return this.sortorder()
    }
    get Summary()
    {
        return this.summary()
    }
    get ImageSmall()
    {
        return this.imagesmall()
    }
    get ImageSmallFemale()
    {
        return this.imagesmallfemale()
    }
    get ImageLarge()
    {
        return this.imagelarge()
    }
    get ImageLargeFemale()
    {
        return this.imagelargefemale()
    }
    get RecallId()
    {
        return this.recallid()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsQuestTreeNode(t, s)
    {
        return (s || new QuestTreeNode).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    chapterid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetQuestarrayAt(t)
    {
        return this.questarray(t)
    }
    questarray(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    questarrayLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    questarrayArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetCompletequestidAt(t)
    {
        return this.completequestid(t)
    }
    completequestid(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    completequestidLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    completequestidArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    questchaptername(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    questtype()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    nodetype()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mainquestnode()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPrenodeAt(t)
    {
        return this.prenode(t)
    }
    prenode(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    prenodeLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    prenodeArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    nextnode()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ischapterending()
    {
        var t = this.J7.__offset(this.z7, 26);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    GetIncludenodesAt(t)
    {
        return this.includenodes(t)
    }
    includenodes(t)
    {
        var s = this.J7.__offset(this.z7, 28);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    includenodesLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    includenodesArray()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUnlockconditionsAt(t)
    {
        return this.unlockconditions(t)
    }
    unlockconditions(t)
    {
        var s = this.J7.__offset(this.z7, 30);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    unlockconditionsLength()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    unlockconditionsArray()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    chaptername(t)
    {
        var s = this.J7.__offset(this.z7, 32);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    accesspath()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    accessdesc(t)
    {
        var s = this.J7.__offset(this.z7, 36);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    showquestreward()
    {
        var t = this.J7.__offset(this.z7, 38);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    sortorder()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    summary(t)
    {
        var s = this.J7.__offset(this.z7, 42);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    imagesmall(t)
    {
        var s = this.J7.__offset(this.z7, 44);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    imagesmallfemale(t)
    {
        var s = this.J7.__offset(this.z7, 46);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    imagelarge(t)
    {
        var s = this.J7.__offset(this.z7, 48);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    imagelargefemale(t)
    {
        var s = this.J7.__offset(this.z7, 50);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    recallid()
    {
        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.QuestTreeNode = QuestTreeNode;
//# sourceMappingURL=QuestTreeNode.js.map
