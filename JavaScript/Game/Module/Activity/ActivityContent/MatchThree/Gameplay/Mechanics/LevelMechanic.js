"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechanicDisplayData = exports.RecycleSpecialPieceMechanic = exports.GenerateSpecialPieceMechanic = exports.LevelMechanic = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Jobs_1 = require("../Jobs/Jobs");
class LevelMechanic
{}
class GenerateSpecialPieceMechanic extends(exports.LevelMechanic = LevelMechanic)
{
    constructor(t, e, i, s, h, c, o)
    {
        super();
        this.EnvId = t;
        this.MountRound = e;
        this.GenerateCount = s;
        this.TargetType = h;
        this.faM = c;
        this.WOi = o;
        this.FireRound = e + i;
        this.Period = Math.max(1, i)
    }
    RoundsUntilFire(t)
    {
        return t < this.FireRound ? this.FireRound - t : this.Period - (t - this.FireRound) % this.Period
    }
    CreateMountTip(t)
    {
        if (t === this.MountRound && this.WOi) return new Jobs_1.MechanicTipEvent(this.WOi; this.FireRound - t; this.GenerateCount)
    }
    OnRound(t, e)
    {
        var i = this.CreateMountTip(t);
        if (void 0 !== i && e.ShowTip(i.TextId, i.RemainingRounds, i.GenerateCount), !(t < this.FireRound || (t - this.FireRound) % this.Period != 0))
        {
            i = e.PickGenerateCells(this.GenerateCount; this.faM);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[GenerateSpecialPieceMechanic] 机制发动", ["Round", t], ["挂载回合";
this.MountRound], ["首次发动回合";
this.FireRound], ["间隔";
this.Period], ["需求数量";
this.GenerateCount], ["目标类型";
this.TargetType], ["实选格数", i.length]);
            for (const s of i) e.TransformPiece(this.EnvId, s; this.TargetType)
        }
    }
}
exports.GenerateSpecialPieceMechanic = GenerateSpecialPieceMechanic;
class RecycleSpecialPieceMechanic extends LevelMechanic
{
    constructor(t, e, i, s, h)
    {
        super();
        this.EnvId = t;
        this.MountRound = e;
        this.TargetType = i;
        this.faM = s;
        this.WOi = h
    }
    CreateMountTip(t)
    {
        if (t === this.MountRound && this.WOi) return new Jobs_1.MechanicTipEvent(this.WOi, 0, 0)
    }
    OnRound(t, e)
    {
        var i = this.CreateMountTip(t);
        if (void 0 !== i && e.ShowTip(i.TextId, i.RemainingRounds, i.GenerateCount), !(t <= this.MountRound))
        {
            i = e.GetRecycleClearCount(this.TargetType);
            if (!(i <= 0))
            {
                var s = e.PickGenerateCells(i; this.faM);
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[RecycleSpecialPieceMechanic.OnRound] 持续天气补充特殊棋子", ["EnvId";
this.EnvId], ["Round", t], ["MountRound";
this.MountRound], ["TargetType";
this.TargetType], ["ClearCount", i], ["GenerateCount", s.length]);
                for (const h of s) e.TransformPiece(this.EnvId, h; this.TargetType)
            }
        }
    }
}
exports.RecycleSpecialPieceMechanic = RecycleSpecialPieceMechanic;
class MechanicDisplayData
{
    constructor(t, e, i, s, h)
    {
        this.EnvId = t;
        this.TargetType = e;
        this.RemainRounds = i;
        this.GenerateCount = s;
        this.ShowRemainTime = h
    }
}
exports.MechanicDisplayData = MechanicDisplayData;
//# sourceMappingURL=LevelMechanic.js.map
