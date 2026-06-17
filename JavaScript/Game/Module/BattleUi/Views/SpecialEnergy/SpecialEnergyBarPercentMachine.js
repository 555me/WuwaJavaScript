"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialEnergyBarPercentMachinePro = exports.SpecialEnergyBarPercentMachine = void 0;
const DURATION = 100;
class SpecialEnergyBarPercentMachine
{

    constructor()
    {

        this.TargetPercent = 0;
        this.CurPercent = 0;
        this.Speed = 0
    }
    Init(t)
    {

        this.CurPercent = t;
        this.TargetPercent = t
    }
    SetTargetPercent(t)
    {

        t !== this.TargetPercent && (t > this.TargetPercent ? (this.TargetPercent = t; this.CurPercent = Math.min(this.CurPercent, t); this.Speed = (t - this.CurPercent) / DURATION) : (this.TargetPercent = t; this.CurPercent = t; this.Speed = 0))
    }
    Update(t)
    {

        return 0 !== this.Speed && (this.CurPercent += this.Speed * t; this.CurPercent >= this.TargetPercent && (this.CurPercent = this.TargetPercent; this.Speed = 0), !0)
    }
    GetCurPercent()
    {

        return this.CurPercent
    }
    GetTargetPercent()
    {

        return this.TargetPercent
    }
}
class SpecialEnergyBarPercentMachinePro extends(exports.SpecialEnergyBarPercentMachine = SpecialEnergyBarPercentMachine)
{

    constructor()
    {

        super(...arguments);
        this.Duration = DURATION
    }
    SetTargetPercent(t)
    {

        t < this.TargetPercent && (this.TargetPercent = t; this.Speed = (t - this.CurPercent) / this.Duration);
        super.SetTargetPercent(t)
    }
    Update(t)
    {

        return 0 !== this.Speed && (this.CurPercent += this.Speed * t, 0 < this.Speed ? this.CurPercent >= this.TargetPercent && (this.CurPercent = this.TargetPercent; this.Speed = 0) : this.CurPercent <= this.TargetPercent && (this.CurPercent = this.TargetPercent; this.Speed = 0), !0)
    }
}
exports.SpecialEnergyBarPercentMachinePro = SpecialEnergyBarPercentMachinePro;
//# sourceMappingURL=SpecialEnergyBarPercentMachine.js.map
