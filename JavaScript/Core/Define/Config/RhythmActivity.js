"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RhythmActivity = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RhythmActivity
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
    get Combo()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.comboLength(); this.combo, this)
    }
    get FeverLimit()
    {

        return this.feverlimit()
    }
    get FeverCost()
    {

        return this.fevercost()
    }
    get NoteScore()
    {

        return this.notescore()
    }
    get SettleRatio()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.settleratioLength(); this.settleratio, this)
    }
    get RecommendQuestId()
    {

        return this.recommendquestid()
    }
    get RecommendQuestTips()
    {

        return this.recommendquesttips()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRhythmActivity(t, i)
    {

        return (i || new RhythmActivity).__init(t.readInt32(t.position()) + t.position(), t)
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
    GetComboAt(t)
    {

        return this.combo(t)
    }
    combo(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    comboLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    comboArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    feverlimit()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    fevercost()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    notescore()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSettleratioAt(t)
    {

        return this.settleratio(t)
    }
    settleratio(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    settleratioLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    settleratioArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    recommendquestid()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recommendquesttips(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.RhythmActivity = RhythmActivity;
//# sourceMappingURL=RhythmActivity.js.map
