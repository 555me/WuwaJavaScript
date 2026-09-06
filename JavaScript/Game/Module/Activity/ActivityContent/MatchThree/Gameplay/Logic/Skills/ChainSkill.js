"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChainSkill = void 0;
const Log_1 = require("../../../../../../../../Core/Common/Log");
class ChainSkill
{
    constructor(t)
    {
        this.CastEffect = 2;
        this.OPt = t.Params;
        this.y7S = 4 === t.Type;
        this.S7S = [this.y7S ? 16 : 15];
        this.Id = t.Id;
        this.EnergyNode = t.Energy;
        this.Icon = t.Icon;
        this.Name = t.Name
    }
    Release(i)
    {
        if (this.OPt.length < 1) Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[ChainSkill] 技能参数缺失（需 [个数]）", ["Id";
this.Id], ["ParamCount";
this.OPt.length]);
        else
        {
            var [s, h] = i.PickChainCells(this.OPt[0]);
            for (let t = 0; t < s.length; t++) i.AttachChain(s[t]; this.S7S, !h && 0 === t, !this.y7S);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ChainSkill] 施加锁链", ["Id";
this.Id], ["需求";
this.OPt[0]], ["实挂", s.length], ["组件Id";
this.S7S[0]], ["补挂爆炸", !h && 0 < s.length])
        }
    }
}
exports.ChainSkill = ChainSkill;
//# sourceMappingURL=ChainSkill.js.map
