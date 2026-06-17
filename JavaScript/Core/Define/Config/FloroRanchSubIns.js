"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchSubIns = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
DicIntString_1 = require("./SubType/DicIntString");
class FloroRanchSubIns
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
    get Difficulty()
    {

        return this.difficulty()
    }
    get Tag()
    {

        return this.tag()
    }
    get Race()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.raceLength(); this.race, this)
    }
    get Stage()
    {

        return this.stage()
    }
    get StageDays()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.stagedaysLength(); this.stagedays, this)
    }
    get Goal()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.goalLength(); this.goal, this)
    }
    get FirstTechReward()
    {

        return this.firsttechreward()
    }
    get TechReward()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.techrewardLength(); this.techreward, this)
    }
    get ToyReward()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.toyrewardLength(); this.toyreward, this)
    }
    get FirstWinReward()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.firstwinrewardLength(); this.firstwinrewardKey; this.firstwinrewardValue, this)
    }
    firstwinrewardKey(t)
    {

        return this.firstwinreward(t)?.key()
    }
    firstwinrewardValue(t)
    {

        return this.firstwinreward(t)?.value()
    }
    get Terrain()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.terrainLength(); this.terrainKey; this.terrainValue, this)
    }
    terrainKey(t)
    {

        return this.terrain(t)?.key()
    }
    terrainValue(t)
    {

        return this.terrain(t)?.value()
    }
    get CardBase()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.cardbaseLength(); this.cardbase, this)
    }
    get Card()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.cardLength(); this.cardKey; this.cardValue, this)
    }
    cardKey(t)
    {

        return this.card(t)?.key()
    }
    cardValue(t)
    {

        return this.card(t)?.value()
    }
    get StartToy()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.starttoyLength(); this.starttoy, this)
    }
    get EventGroup()
    {

        return this.eventgroup()
    }
    get EndlessMode()
    {

        return this.endlessmode()
    }
    get EnvironmentText()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.environmenttextLength(); this.environmenttext, this)
    }
    get RecommendCards()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.recommendcardsLength(); this.recommendcards, this)
    }
    get RecommendToys()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.recommendtoysLength(); this.recommendtoys, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsFloroRanchSubIns(t, s)
    {

        return (s || new FloroRanchSubIns).__init(t.readInt32(t.position()) + t.position(), t)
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
    difficulty()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tag()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRaceAt(t)
    {

        return this.race(t)
    }
    race(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    raceLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    raceArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    stage()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetStagedaysAt(t)
    {

        return this.stagedays(t)
    }
    stagedays(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    stagedaysLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    stagedaysArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetGoalAt(t)
    {

        return this.goal(t)
    }
    goal(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    goalLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    goalArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    firsttechreward()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTechrewardAt(t)
    {

        return this.techreward(t)
    }
    techreward(t)
    {

        var s = this.J7.__offset(this.z7, 22);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    techrewardLength()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    techrewardArray()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetToyrewardAt(t)
    {

        return this.toyreward(t)
    }
    toyreward(t)
    {

        var s = this.J7.__offset(this.z7, 24);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    toyrewardLength()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    toyrewardArray()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetFirstwinrewardAt(t, s)
    {

        return this.firstwinreward(t)
    }
    firstwinreward(t, s)
    {

        var i = this.J7.__offset(this.z7, 26);
        return i ? (s || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    firstwinrewardLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetTerrainAt(t, s)
    {

        return this.terrain(t)
    }
    terrain(t, s)
    {

        var i = this.J7.__offset(this.z7, 28);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    terrainLength()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetCardbaseAt(t)
    {

        return this.cardbase(t)
    }
    cardbase(t)
    {

        var s = this.J7.__offset(this.z7, 30);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    cardbaseLength()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    cardbaseArray()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetCardAt(t, s)
    {

        return this.card(t)
    }
    card(t, s)
    {

        var i = this.J7.__offset(this.z7, 32);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    cardLength()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetStarttoyAt(t)
    {

        return this.starttoy(t)
    }
    starttoy(t)
    {

        var s = this.J7.__offset(this.z7, 34);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    starttoyLength()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    starttoyArray()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    eventgroup()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    endlessmode()
    {

        var t = this.J7.__offset(this.z7, 38);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    GetEnvironmenttextAt(t)
    {

        return this.environmenttext(t)
    }
    environmenttext(t, s)
    {

        var i = this.J7.__offset(this.z7, 40);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    environmenttextLength()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetRecommendcardsAt(t)
    {

        return this.recommendcards(t)
    }
    recommendcards(t)
    {

        var s = this.J7.__offset(this.z7, 42);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    recommendcardsLength()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendcardsArray()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRecommendtoysAt(t)
    {

        return this.recommendtoys(t)
    }
    recommendtoys(t)
    {

        var s = this.J7.__offset(this.z7, 44);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    recommendtoysLength()
    {

        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendtoysArray()
    {

        var t = this.J7.__offset(this.z7, 44);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.FloroRanchSubIns = FloroRanchSubIns;
//# sourceMappingURL=FloroRanchSubIns.js.map
