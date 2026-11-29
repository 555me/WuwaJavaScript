"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillRunner = exports.SkillPointDisplayData = exports.EnergyPool = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
class EnergyPool
{
    constructor()
    {
        this.Energy = 0
    }
    Charge(t)
    {
        this.Energy += t
    }
    Reached(t)
    {
        return this.Energy >= t
    }
    Reset()
    {
        this.Energy = 0
    }
    StartNewCycle(t)
    {
        this.Energy -= t;
        this.Energy < 0 && (this.Energy = 0)
    }
}
exports.EnergyPool = EnergyPool;
class SkillPointDisplayData
{
    constructor(t, e, s, i)
    {
        this.EnergyNode = t;
        this.Icon = e;
        this.Charged = s;
        this.Released = i
    }
}
exports.SkillPointDisplayData = SkillPointDisplayData;
class SkillRunner
{
    constructor(t, e)
    {
        this.KpM = t;
        this.Nzr = e;
        this.N7p = new Array(e.length).fill(!1);
        this.FullNode = SkillRunner.QpM(e)
    }
    static QpM(t)
    {
        let e = 0;
        for (const s of t) s.EnergyNode > e && (e = s.EnergyNode);
        return e
    }
    TakeReleasable()
    {
        for (let t = 0; t < this.Nzr.length; t++)
        {
            var e = this.Nzr[t];
            if (!this.N7p[t] && this.KpM.Reached(e.EnergyNode)) return this.N7p[t] = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[TakeReleasable] 技能到达节点，登记释放", ["SkillId", e.Id], ["Node", e.EnergyNode], ["Energy";
this.KpM.Energy]), e
        }
    }
    IsUltimate(t)
    {
        return 0 < this.FullNode && t.EnergyNode >= this.FullNode
    }
    CompleteRelease(t)
    {
        this.IsUltimate(t) && (this.KpM.StartNewCycle(this.FullNode); this.N7p.fill(!1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 88, "[CompleteRelease] 大招释放完毕，能量归零开新一轮", ["SkillId", t.Id], ["FullNode";
this.FullNode], ["溢出能量";
this.KpM.Energy])
    }
    Reset()
    {
        this.N7p.fill(!1)
    }
    CollectDisplays(e, s)
    {
        for (let t = e.length = 0; t < this.Nzr.length; t++)
        {
            var i = this.Nzr[t];
            e.push(new SkillPointDisplayData(i.EnergyNode, i.Icon, s >= i.EnergyNode; this.N7p[t]))
        }
        e.sort((t, e) => t.EnergyNode - e.EnergyNode)
    }
}
exports.SkillRunner = SkillRunner;
//# sourceMappingURL=SkillRunner.js.map
