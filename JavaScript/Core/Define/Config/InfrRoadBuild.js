"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InfrRoadBuild = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class InfrRoadBuild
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
    get MarkId()
    {

        return this.markid()
    }
    get DungeonId()
    {

        return this.dungeonid()
    }
    get ConditionId()
    {

        return this.conditionid()
    }
    get BuildQuest()
    {

        return this.buildquest()
    }
    get BuildConditionQuestId()
    {

        return this.buildconditionquestid()
    }
    get JumpId()
    {

        return this.jumpid()
    }
    get Difficulty()
    {

        return this.difficulty()
    }
    get Requirement()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.requirementLength(); this.requirementKey; this.requirementValue, this)
    }
    requirementKey(t)
    {

        return this.requirement(t)?.key()
    }
    requirementValue(t)
    {

        return this.requirement(t)?.value()
    }
    get FireExpReward()
    {

        return this.fireexpreward()
    }
    get GiftCount()
    {

        return this.giftcount()
    }
    get GiftCD()
    {

        return this.giftcd()
    }
    get WeightPasser()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.weightpasserLength(); this.weightpasserKey; this.weightpasserValue, this)
    }
    weightpasserKey(t)
    {

        return this.weightpasser(t)?.key()
    }
    weightpasserValue(t)
    {

        return this.weightpasser(t)?.value()
    }
    get LoadDataLayers()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.loaddatalayersLength(); this.loaddatalayers, this)
    }
    get UnloadDataLayers()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.unloaddatalayersLength(); this.unloaddatalayers, this)
    }
    get Name()
    {

        return this.name()
    }
    get Description()
    {

        return this.description()
    }
    get BuildDoneDes()
    {

        return this.builddonedes()
    }
    get EffectDes()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.effectdesLength(); this.effectdes, this)
    }
    get BuildDoneEffectDes()
    {

        return this.builddoneeffectdes()
    }
    get QuestDescription()
    {

        return this.questdescription()
    }
    get Length()
    {

        return this.length()
    }
    get InfoPicturePath()
    {

        return this.infopicturepath()
    }
    get BodyCameraSettingsName()
    {

        return this.bodycamerasettingsname()
    }
    get DisableMark()
    {

        return this.disablemark()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsInfrRoadBuild(t, i)
    {

        return (i || new InfrRoadBuild).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    markid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dungeonid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditionid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    buildquest()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    buildconditionquestid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    jumpid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    difficulty()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    GetRequirementAt(t, i)
    {

        return this.requirement(t)
    }
    requirement(t, i)
    {

        var s = this.J7.__offset(this.z7, 20);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    requirementLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    fireexpreward()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    giftcount()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    giftcd()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWeightpasserAt(t, i)
    {

        return this.weightpasser(t)
    }
    weightpasser(t, i)
    {

        var s = this.J7.__offset(this.z7, 28);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    weightpasserLength()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetLoaddatalayersAt(t)
    {

        return this.loaddatalayers(t)
    }
    loaddatalayers(t)
    {

        var i = this.J7.__offset(this.z7, 30);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    loaddatalayersLength()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    loaddatalayersArray()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUnloaddatalayersAt(t)
    {

        return this.unloaddatalayers(t)
    }
    unloaddatalayers(t)
    {

        var i = this.J7.__offset(this.z7, 32);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    unloaddatalayersLength()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    unloaddatalayersArray()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 34);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    description(t)
    {

        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    builddonedes(t)
    {

        var i = this.J7.__offset(this.z7, 38);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetEffectdesAt(t)
    {

        return this.effectdes(t)
    }
    effectdes(t, i)
    {

        var s = this.J7.__offset(this.z7, 40);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    effectdesLength()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    builddoneeffectdes(t)
    {

        var i = this.J7.__offset(this.z7, 42);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    questdescription(t)
    {

        var i = this.J7.__offset(this.z7, 44);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    length()
    {

        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    infopicturepath(t)
    {

        var i = this.J7.__offset(this.z7, 48);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bodycamerasettingsname(t)
    {

        var i = this.J7.__offset(this.z7, 50);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    disablemark()
    {

        var t = this.J7.__offset(this.z7, 52);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.InfrRoadBuild = InfrRoadBuild;
//# sourceMappingURL=InfrRoadBuild.js.map
