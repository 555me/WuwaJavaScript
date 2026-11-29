"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaAudio = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntString_1 = require("./SubType/DicIntString");
class MechaAudio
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
    get FootstepEvent()
    {
        return this.footstepevent()
    }
    get FoleyEvent()
    {
        return this.foleyevent()
    }
    get DodgeEvent()
    {
        return this.dodgeevent()
    }
    get LostHealthEventMap()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.losthealtheventmapLength(); this.losthealtheventmapKey; this.losthealtheventmapValue, this)
    }
    losthealtheventmapKey(t)
    {
        return this.losthealtheventmap(t)?.key()
    }
    losthealtheventmapValue(t)
    {
        return this.losthealtheventmap(t)?.value()
    }
    get DeathEvent()
    {
        return this.deathevent()
    }
    get EnterWaterEvent()
    {
        return this.enterwaterevent()
    }
    get LeaveWaterEvent()
    {
        return this.leavewaterevent()
    }
    get HoverUpEvent()
    {
        return this.hoverupevent()
    }
    get HoverDownEvent()
    {
        return this.hoverdownevent()
    }
    get StuntEvent()
    {
        return this.stuntevent()
    }
    get OpenTreasureBoxEvent()
    {
        return this.opentreasureboxevent()
    }
    get ForbiddenAreaEvent()
    {
        return this.forbiddenareaevent()
    }
    get MechaOnlyAreaEvent()
    {
        return this.mechaonlyareaevent()
    }
    get SpeedLimitAreaEvent()
    {
        return this.speedlimitareaevent()
    }
    get EnterBattleEvent()
    {
        return this.enterbattleevent()
    }
    get KillTargetEvent()
    {
        return this.killtargetevent()
    }
    get RedNameAreaEvent()
    {
        return this.rednameareaevent()
    }
    get StuntSkillIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.stuntskillidsLength(); this.stuntskillids, this)
    }
    get EnterFightDistance()
    {
        return this.enterfightdistance()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsMechaAudio(t, e)
    {
        return (e || new MechaAudio).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    footstepevent(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    foleyevent(t)
    {
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    dodgeevent(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    GetLosthealtheventmapAt(t, e)
    {
        return this.losthealtheventmap(t)
    }
    losthealtheventmap(t, e)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? (e || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    losthealtheventmapLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    deathevent(t)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    enterwaterevent(t)
    {
        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    leavewaterevent(t)
    {
        var e = this.J7.__offset(this.z7, 18);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    hoverupevent(t)
    {
        var e = this.J7.__offset(this.z7, 20);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    hoverdownevent(t)
    {
        var e = this.J7.__offset(this.z7, 22);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    stuntevent(t)
    {
        var e = this.J7.__offset(this.z7, 24);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    opentreasureboxevent(t)
    {
        var e = this.J7.__offset(this.z7, 26);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    forbiddenareaevent(t)
    {
        var e = this.J7.__offset(this.z7, 28);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    mechaonlyareaevent(t)
    {
        var e = this.J7.__offset(this.z7, 30);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    speedlimitareaevent(t)
    {
        var e = this.J7.__offset(this.z7, 32);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    enterbattleevent(t)
    {
        var e = this.J7.__offset(this.z7, 34);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    killtargetevent(t)
    {
        var e = this.J7.__offset(this.z7, 36);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    rednameareaevent(t)
    {
        var e = this.J7.__offset(this.z7, 38);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    GetStuntskillidsAt(t)
    {
        return this.stuntskillids(t)
    }
    stuntskillids(t)
    {
        var e = this.J7.__offset(this.z7, 40);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    stuntskillidsLength()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    stuntskillidsArray()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    enterfightdistance()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readInt32(this.z7 + t) : 1e3
    }
}
exports.MechaAudio = MechaAudio;
//# sourceMappingURL=MechaAudio.js.map
