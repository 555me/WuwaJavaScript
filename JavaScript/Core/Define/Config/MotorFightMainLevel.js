"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFightMainLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorFightMainLevel
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get LevelId()
    {

        return this.levelid()
    }
    get InstId()
    {

        return this.instid()
    }
    get PreLevelId()
    {

        return this.prelevelid()
    }
    get LevelType()
    {

        return this.leveltype()
    }
    get SubLevels()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.sublevelsLength(); this.sublevels, this)
    }
    get PlayerHp()
    {

        return this.playerhp()
    }
    get BaseWorldSpeed()
    {

        return this.baseworldspeed()
    }
    get SceneSegmentLength()
    {

        return this.scenesegmentlength()
    }
    get Effects()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.effectsLength(); this.effects, this)
    }
    get BigScore()
    {

        return this.bigscore()
    }
    get SkillEnable()
    {

        return this.skillenable()
    }
    get NormalMusic()
    {

        return this.normalmusic()
    }
    get BossMusic()
    {

        return this.bossmusic()
    }
    get StopMusic()
    {

        return this.stopmusic()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMotorFightMainLevel(t, s)
    {

        return (s || new MotorFightMainLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    levelid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    prelevelid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    leveltype()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSublevelsAt(t)
    {

        return this.sublevels(t)
    }
    sublevels(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    sublevelsLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    sublevelsArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    playerhp()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    baseworldspeed()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readFloat32(this.z7 + t) : 100
    }
    scenesegmentlength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readFloat32(this.z7 + t) : 1e4
    }
    GetEffectsAt(t)
    {

        return this.effects(t)
    }
    effects(t)
    {

        var s = this.J7.__offset(this.z7, 20);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    effectsLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    effectsArray()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    bigscore()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 20
    }
    skillenable()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    normalmusic(t)
    {

        var s = this.J7.__offset(this.z7, 26);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    bossmusic(t)
    {

        var s = this.J7.__offset(this.z7, 28);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    stopmusic(t)
    {

        var s = this.J7.__offset(this.z7, 30);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.MotorFightMainLevel = MotorFightMainLevel;
//# sourceMappingURL=MotorFightMainLevel.js.map
