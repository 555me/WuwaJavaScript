"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MonsterNpcAttackMachine = void 0;
class MonsterNpcAttackMachine
{

    constructor()
    {

        this.TargetPercent = 0;
        this.CurrentPercent = 0;
        this.Duration = 0;
        this.State = 0
    }
    UpdatePercent(t)
    {

        var s;
        return this.CurrentPercent === this.TargetPercent ? this.State = 0 : (this.Duration <= 0 ? this.CurrentPercent = this.TargetPercent : (s = (this.TargetPercent - this.CurrentPercent) / this.Duration; this.CurrentPercent += s * t; this.Duration -= t); this.State = 1);
        this.CurrentPercent
    }
    SetTargetPercent(t, s)
    {

        this.TargetPercent = t;
        this.Duration = s
    }
    HasUpdate()
    {

        return 1 === this.State
    }
}
exports.MonsterNpcAttackMachine = MonsterNpcAttackMachine;
//# sourceMappingURL=MonsterNpcAttackMachine.js.map
