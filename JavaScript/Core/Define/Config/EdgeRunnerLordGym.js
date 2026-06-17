"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EdgeRunnerLordGym = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class EdgeRunnerLordGym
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
    get IsHard()
    {

        return this.ishard()
    }
    get InstId()
    {

        return this.instid()
    }
    get PlayId()
    {

        return this.playid()
    }
    get RewardId()
    {

        return this.rewardid()
    }
    get TrialRole()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.trialroleLength(); this.trialrole, this)
    }
    get UpRole()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.uproleLength(); this.uprole, this)
    }
    get LevelTitle()
    {

        return this.leveltitle()
    }
    get Title()
    {

        return this.title()
    }
    get BuffDesc()
    {

        return this.buffdesc()
    }
    get BuffNum()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.buffnumLength(); this.buffnum, this)
    }
    get Level()
    {

        return this.level()
    }
    get MeshId()
    {

        return this.meshid()
    }
    get Zoom()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.zoomLength(); this.zoom, this)
    }
    get Location()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.locationLength(); this.location, this)
    }
    get Rotator()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.rotatorLength(); this.rotator, this)
    }
    get LordUISceneEffect()
    {

        return this.lorduisceneeffect()
    }
    get MaterialController()
    {

        return this.materialcontroller()
    }
    get StandAnim()
    {

        return this.standanim()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsEdgeRunnerLordGym(t, i)
    {

        return (i || new EdgeRunnerLordGym).__init(t.readInt32(t.position()) + t.position(), t)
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
    ishard()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    playid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTrialroleAt(t)
    {

        return this.trialrole(t)
    }
    trialrole(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    trialroleLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    trialroleArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUproleAt(t)
    {

        return this.uprole(t)
    }
    uprole(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    uproleLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    uproleArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    leveltitle(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    title(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    buffdesc(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetBuffnumAt(t)
    {

        return this.buffnum(t)
    }
    buffnum(t, i)
    {

        var s = this.J7.__offset(this.z7, 26);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    buffnumLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    level()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    meshid()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetZoomAt(t)
    {

        return this.zoom(t)
    }
    zoom(t)
    {

        var i = this.J7.__offset(this.z7, 32);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    zoomLength()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    zoomArray()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetLocationAt(t)
    {

        return this.location(t)
    }
    location(t)
    {

        var i = this.J7.__offset(this.z7, 34);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    locationLength()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    locationArray()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRotatorAt(t)
    {

        return this.rotator(t)
    }
    rotator(t)
    {

        var i = this.J7.__offset(this.z7, 36);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    rotatorLength()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rotatorArray()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    lorduisceneeffect(t)
    {

        var i = this.J7.__offset(this.z7, 38);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    materialcontroller(t)
    {

        var i = this.J7.__offset(this.z7, 40);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    standanim(t)
    {

        var i = this.J7.__offset(this.z7, 42);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.EdgeRunnerLordGym = EdgeRunnerLordGym;
//# sourceMappingURL=EdgeRunnerLordGym.js.map
