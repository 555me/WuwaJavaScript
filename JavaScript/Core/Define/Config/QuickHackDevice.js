"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackDevice = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class QuickHackDevice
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
    get SkillIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.skillidsLength(); this.skillids, this)
    }
    get RefreshSkillListByTarget()
    {

        return this.refreshskilllistbytarget()
    }
    get TargetSelectType()
    {

        return this.targetselecttype()
    }
    get TargetSelectMaxDistance()
    {

        return this.targetselectmaxdistance()
    }
    get TargetScreenRadius()
    {

        return this.targetscreenradius()
    }
    get OnScreenTargetGameplayCueIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.onscreentargetgameplaycueidsLength(); this.onscreentargetgameplaycueids, this)
    }
    get TargetGameplayCueIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.targetgameplaycueidsLength(); this.targetgameplaycueids, this)
    }
    get OnScreenTargetTag()
    {

        return this.onscreentargettag()
    }
    get SelectTargetTag()
    {

        return this.selecttargettag()
    }
    get RamResourceType()
    {

        return this.ramresourcetype()
    }
    get RamResourceParam()
    {

        return this.ramresourceparam()
    }
    get TimeScaleMode()
    {

        return this.timescalemode()
    }
    get TimeScaleDuration()
    {

        return this.timescaleduration()
    }
    get TimeDilation()
    {

        return this.timedilation()
    }
    get FirstPersonCamera()
    {

        return this.firstpersoncamera()
    }
    get DurationLimit()
    {

        return this.durationlimit()
    }
    get UiType()
    {

        return this.uitype()
    }
    get SkillEffectiveTargetSize()
    {

        return this.skilleffectivetargetsize()
    }
    get UseTargetHighlightCondition()
    {

        return this.usetargethighlightcondition()
    }
    get OpenMonsterHackMark()
    {

        return this.openmonsterhackmark()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsQuickHackDevice(t, i)
    {

        return (i || new QuickHackDevice).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSkillidsAt(t)
    {

        return this.skillids(t)
    }
    skillids(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    skillidsLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    skillidsArray()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    refreshskilllistbytarget()
    {

        var t = this.J7.__offset(this.z7, 8);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    targetselecttype()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    targetselectmaxdistance()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 2e3
    }
    targetscreenradius()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : -1
    }
    GetOnscreentargetgameplaycueidsAt(t)
    {

        return this.onscreentargetgameplaycueids(t)
    }
    onscreentargetgameplaycueids(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readFloat64(this.J7.__vector(this.z7 + i) + 8 * t) : 0
    }
    onscreentargetgameplaycueidsLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    onscreentargetgameplaycueidsArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetTargetgameplaycueidsAt(t)
    {

        return this.targetgameplaycueids(t)
    }
    targetgameplaycueids(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readFloat64(this.J7.__vector(this.z7 + i) + 8 * t) : 0
    }
    targetgameplaycueidsLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    targetgameplaycueidsArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    onscreentargettag(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    selecttargettag(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    ramresourcetype()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ramresourceparam()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    timescalemode()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    timescaleduration()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : -1
    }
    timedilation()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    firstpersoncamera()
    {

        var t = this.J7.__offset(this.z7, 34);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    durationlimit()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    uitype()
    {

        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    skilleffectivetargetsize()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : -1
    }
    usetargethighlightcondition()
    {

        var t = this.J7.__offset(this.z7, 42);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    openmonsterhackmark()
    {

        var t = this.J7.__offset(this.z7, 44);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.QuickHackDevice = QuickHackDevice;
//# sourceMappingURL=QuickHackDevice.js.map
