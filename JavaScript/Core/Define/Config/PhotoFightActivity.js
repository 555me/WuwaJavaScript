"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoFightActivity = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhotoFightActivity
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
    get InstId()
    {
        return this.instid()
    }
    get PreInstId()
    {
        return this.preinstid()
    }
    get SortId()
    {
        return this.sortid()
    }
    get TrailRole()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.trailroleLength(); this.trailrole, this)
    }
    get PreSelectRoleList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.preselectrolelistLength(); this.preselectrolelist, this)
    }
    get TargetRoles()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.targetrolesLength(); this.targetroles, this)
    }
    get LevelName()
    {
        return this.levelname()
    }
    get LevelSimpleName()
    {
        return this.levelsimplename()
    }
    get IsDifficulty()
    {
        return this.isdifficulty()
    }
    get RoleBigTexture()
    {
        return this.rolebigtexture()
    }
    get TaskDescriptionText()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.taskdescriptiontextLength(); this.taskdescriptiontext, this)
    }
    get NpcHeadIcon()
    {
        return this.npcheadicon()
    }
    get NpcDialogue()
    {
        return this.npcdialogue()
    }
    get LoadingId()
    {
        return this.loadingid()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPhotoFightActivity(t, i)
    {
        return (i || new PhotoFightActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    preinstid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTrailroleAt(t)
    {
        return this.trailrole(t)
    }
    trailrole(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    trailroleLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    trailroleArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetPreselectrolelistAt(t)
    {
        return this.preselectrolelist(t)
    }
    preselectrolelist(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    preselectrolelistLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    preselectrolelistArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetTargetrolesAt(t)
    {
        return this.targetroles(t)
    }
    targetroles(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    targetrolesLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    targetrolesArray()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    levelname(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    levelsimplename(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    isdifficulty()
    {
        var t = this.J7.__offset(this.z7, 22);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    rolebigtexture(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetTaskdescriptiontextAt(t)
    {
        return this.taskdescriptiontext(t)
    }
    taskdescriptiontext(t, i)
    {
        var s = this.J7.__offset(this.z7, 26);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    taskdescriptiontextLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    npcheadicon(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    npcdialogue(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    loadingid()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PhotoFightActivity = PhotoFightActivity;
//# sourceMappingURL=PhotoFightActivity.js.map
