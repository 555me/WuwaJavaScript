"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseWave = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TrapDefenseWave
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
    get WaveId()
    {

        return this.waveid()
    }
    get TrapDefenseLevelId()
    {

        return this.trapdefenselevelid()
    }
    get RewardGold()
    {

        return this.rewardgold()
    }
    get BdDrawConfigId()
    {

        return this.bddrawconfigid()
    }
    get BdDrawCount()
    {

        return this.bddrawcount()
    }
    get BdDrawConfigIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bddrawconfigidsLength(); this.bddrawconfigids, this)
    }
    get GurantteBdDrawRefreshCount()
    {

        return this.guranttebddrawrefreshcount()
    }
    get GurantteBdDrawRefreshGold()
    {

        return this.guranttebddrawrefreshgold()
    }
    get ShopConfigId()
    {

        return this.shopconfigid()
    }
    get ReadStageEnhanceTips()
    {

        return this.readstageenhancetips()
    }
    get WaveEnhanceTips()
    {

        return this.waveenhancetips()
    }
    get WaveWarningTips()
    {

        return this.wavewarningtips()
    }
    get MapId()
    {

        return this.mapid()
    }
    get SplineList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.splinelistLength(); this.splinelist, this)
    }
    get CampEntityId()
    {

        return this.campentityid()
    }
    get WaveGainings()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.wavegainingsLength(); this.wavegainings, this)
    }
    get CanBuildMachine()
    {

        return this.canbuildmachine()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsTrapDefenseWave(t, i)
    {

        return (i || new TrapDefenseWave).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    waveid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    trapdefenselevelid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardgold()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bddrawconfigid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bddrawcount()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBddrawconfigidsAt(t)
    {

        return this.bddrawconfigids(t)
    }
    bddrawconfigids(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    bddrawconfigidsLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bddrawconfigidsArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    guranttebddrawrefreshcount()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    guranttebddrawrefreshgold()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopconfigid()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    readstageenhancetips(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    waveenhancetips(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    wavewarningtips(t)
    {

        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    mapid()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSplinelistAt(t)
    {

        return this.splinelist(t)
    }
    splinelist(t)
    {

        var i = this.J7.__offset(this.z7, 32);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    splinelistLength()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    splinelistArray()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    campentityid()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWavegainingsAt(t)
    {

        return this.wavegainings(t)
    }
    wavegainings(t)
    {

        var i = this.J7.__offset(this.z7, 36);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    wavegainingsLength()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    wavegainingsArray()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    canbuildmachine()
    {

        var t = this.J7.__offset(this.z7, 38);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.TrapDefenseWave = TrapDefenseWave;
//# sourceMappingURL=TrapDefenseWave.js.map
