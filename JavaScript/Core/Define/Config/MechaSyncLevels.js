"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaSyncLevels = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MechaSyncLevels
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
    get InstId()
    {
        return this.instid()
    }
    get PreLevelId()
    {
        return this.prelevelid()
    }
    get DefaultRoleId()
    {
        return this.defaultroleid()
    }
    get TargetScore()
    {
        return this.targetscore()
    }
    get NormalWaveCount()
    {
        return this.normalwavecount()
    }
    get IconPath()
    {
        return this.iconpath()
    }
    get WarningDesc()
    {
        return this.warningdesc()
    }
    get SyncBuffDesc()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.syncbuffdescLength(); this.syncbuffdesc, this)
    }
    get SyncBuffSimpleDesc()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.syncbuffsimpledescLength(); this.syncbuffsimpledesc, this)
    }
    get SyncBuffDescInLevelDetail()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.syncbuffdescinleveldetailLength(); this.syncbuffdescinleveldetail, this)
    }
    get DetailDesc()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.detaildescLength(); this.detaildesc, this)
    }
    get DetailSimpleDesc()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.detailsimpledescLength(); this.detailsimpledesc, this)
    }
    get DetailDescInLevelDetail()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.detaildescinleveldetailLength(); this.detaildescinleveldetail, this)
    }
    get LevelType()
    {
        return this.leveltype()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsMechaSyncLevels(t, e)
    {
        return (e || new MechaSyncLevels).__init(t.readInt32(t.position()) + t.position(), t)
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
    instid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    prelevelid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defaultroleid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    targetscore()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    normalwavecount()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    iconpath(t)
    {
        var e = this.J7.__offset(this.z7, 18);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    warningdesc(t)
    {
        var e = this.J7.__offset(this.z7, 20);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    GetSyncbuffdescAt(t)
    {
        return this.syncbuffdesc(t)
    }
    syncbuffdesc(t, e)
    {
        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, e) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    syncbuffdescLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSyncbuffsimpledescAt(t)
    {
        return this.syncbuffsimpledesc(t)
    }
    syncbuffsimpledesc(t, e)
    {
        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, e) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    syncbuffsimpledescLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSyncbuffdescinleveldetailAt(t)
    {
        return this.syncbuffdescinleveldetail(t)
    }
    syncbuffdescinleveldetail(t, e)
    {
        var s = this.J7.__offset(this.z7, 26);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, e) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    syncbuffdescinleveldetailLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetDetaildescAt(t)
    {
        return this.detaildesc(t)
    }
    detaildesc(t, e)
    {
        var s = this.J7.__offset(this.z7, 28);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, e) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    detaildescLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetDetailsimpledescAt(t)
    {
        return this.detailsimpledesc(t)
    }
    detailsimpledesc(t, e)
    {
        var s = this.J7.__offset(this.z7, 30);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, e) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    detailsimpledescLength()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetDetaildescinleveldetailAt(t)
    {
        return this.detaildescinleveldetail(t)
    }
    detaildescinleveldetail(t, e)
    {
        var s = this.J7.__offset(this.z7, 32);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, e) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    detaildescinleveldetailLength()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    leveltype()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MechaSyncLevels = MechaSyncLevels;
//# sourceMappingURL=MechaSyncLevels.js.map
