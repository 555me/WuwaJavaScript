"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DirectTrainActivity = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DirectTrainActivity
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
    get SkipQuestId()
    {

        return this.skipquestid()
    }
    get IsForceRemind()
    {

        return this.isforceremind()
    }
    get ForceRemindCond()
    {

        return this.forceremindcond()
    }
    get SkipQuestCondition()
    {

        return this.skipquestcondition()
    }
    get PrefabResource()
    {

        return this.prefabresource()
    }
    get RecommendQuestId()
    {

        return this.recommendquestid()
    }
    get RecommendQuestLinkList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.recommendquestlinklistLength(); this.recommendquestlinklist, this)
    }
    get RecommendQuestLabel()
    {

        return this.recommendquestlabel()
    }
    get SkipTipTitle()
    {

        return this.skiptiptitle()
    }
    get SkipTipContent()
    {

        return this.skiptipcontent()
    }
    get LimitInstanceId()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.limitinstanceidLength(); this.limitinstanceid, this)
    }
    get LimitInstanceText()
    {

        return this.limitinstancetext()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDirectTrainActivity(t, i)
    {

        return (i || new DirectTrainActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    skipquestid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isforceremind()
    {

        var t = this.J7.__offset(this.z7, 8);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    forceremindcond()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    skipquestcondition()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    prefabresource(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    recommendquestid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRecommendquestlinklistAt(t)
    {

        return this.recommendquestlinklist(t)
    }
    recommendquestlinklist(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    recommendquestlinklistLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendquestlinklistArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    recommendquestlabel(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    skiptiptitle(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    skiptipcontent(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetLimitinstanceidAt(t)
    {

        return this.limitinstanceid(t)
    }
    limitinstanceid(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    limitinstanceidLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    limitinstanceidArray()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    limitinstancetext(t)
    {

        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.DirectTrainActivity = DirectTrainActivity;
//# sourceMappingURL=DirectTrainActivity.js.map
