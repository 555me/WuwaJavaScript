"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchActivity = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FloroRanchActivity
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
    get ActivityType()
    {

        return this.activitytype()
    }
    get TechTreeCoinId()
    {

        return this.techtreecoinid()
    }
    get ResetGachaBaseCost()
    {

        return this.resetgachabasecost()
    }
    get ResetGachaRiseCost()
    {

        return this.resetgacharisecost()
    }
    get ResetShopBaseCost()
    {

        return this.resetshopbasecost()
    }
    get ResetShopRiseCost()
    {

        return this.resetshoprisecost()
    }
    get UnlimitedParamBase()
    {

        return this.unlimitedparambase()
    }
    get UnlimitedParamRise()
    {

        return this.unlimitedparamrise()
    }
    get EventCD()
    {

        return this.eventcd()
    }
    get Speed()
    {

        return this.speed()
    }
    get MilestoneItemId()
    {

        return this.milestoneitemid()
    }
    get CardItemId()
    {

        return this.carditemid()
    }
    get MaxToyNum()
    {

        return this.maxtoynum()
    }
    get TechPointItem()
    {

        return this.techpointitem()
    }
    get AnimalNumLimit()
    {

        return this.animalnumlimit()
    }
    get ComicIntervalTime()
    {

        return this.comicintervaltime()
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
    get Spine()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.spineLength(); this.spine, this)
    }
    get SpineSkeletonData()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.spineskeletondataLength(); this.spineskeletondata, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsFloroRanchActivity(t, i)
    {

        return (i || new FloroRanchActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activitytype()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    techtreecoinid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    resetgachabasecost()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    resetgacharisecost()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    resetshopbasecost()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    resetshoprisecost()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlimitedparambase()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlimitedparamrise()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    eventcd()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    speed()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    milestoneitemid()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    carditemid()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxtoynum()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    techpointitem()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    animalnumlimit()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    comicintervaltime()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recommendquestid()
    {

        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRecommendquestlinklistAt(t)
    {

        return this.recommendquestlinklist(t)
    }
    recommendquestlinklist(t)
    {

        var i = this.J7.__offset(this.z7, 40);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    recommendquestlinklistLength()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendquestlinklistArray()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    recommendquestlabel(t)
    {

        var i = this.J7.__offset(this.z7, 42);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetSpineAt(t)
    {

        return this.spine(t)
    }
    spine(t, i)
    {

        var s = this.J7.__offset(this.z7, 44);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    spineLength()
    {

        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSpineskeletondataAt(t)
    {

        return this.spineskeletondata(t)
    }
    spineskeletondata(t, i)
    {

        var s = this.J7.__offset(this.z7, 46);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    spineskeletondataLength()
    {

        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.FloroRanchActivity = FloroRanchActivity;
//# sourceMappingURL=FloroRanchActivity.js.map
