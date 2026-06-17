"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleShieldPercentMachine = void 0;
const DURATION = 100;
class MotorcycleShieldPercentMachine
{

    constructor()
    {

        this.Sst = 0;
        this.yst = 0;
        this.Ist = 0;
        this.Duration = DURATION
    }
    Init(t)
    {

        this.yst = t;
        this.Sst = t;
        this.Ist = 0
    }
    SetTargetPercent(t)
    {

        t !== this.Sst && (this.Sst = t; this.Ist = (t - this.yst) / this.Duration)
    }
    Update(t)
    {

        return 0 !== this.Ist && (0 < this.Ist ? (this.yst += this.Ist * t; this.yst >= this.Sst && (this.yst = this.Sst; this.Ist = 0)) : (this.yst += this.Ist * t; this.yst <= this.Sst && (this.yst = this.Sst; this.Ist = 0)), !0)
    }
    GetCurPercent()
    {

        return this.yst
    }
    GetTargetPercent()
    {

        return this.Sst
    }
    IsDecreasing()
    {

        return this.Ist < 0
    }
}
exports.MotorcycleShieldPercentMachine = MotorcycleShieldPercentMachine;
//# sourceMappingURL=MotorcycleShieldPercentMachine.js.map
