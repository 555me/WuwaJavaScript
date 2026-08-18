"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillButtonCustomHandleFactory = void 0;
const SkillButtonCustomById_1 = require("../../../../Core/Define/ConfigQuery/SkillButtonCustomById");
SkillButtonCustomHandle_1 = require("./SkillButtonCustomHandle");
class SkillButtonCustomHandleFactory
{
    static GetSkillButtonCustomHandleById(t)
    {
        if (0 !== t)
        {
            t = SkillButtonCustomById_1.configSkillButtonCustomById.GetConfig(t);
            if (t)
            {
                var o = this.GetSkillButtonCustomHandleByType(t.Type);
                if (o)
                {
                    for (const l of t.TagIds) o.TagIds.push(l);
                    for (const u of t.BuffIds) o.BuffIds.push(u);
                    for (const n of t.Params) o.Params.push(n)
                }
                return o
            }
        }
    }
    static GetSkillButtonCustomHandleByType(t)
    {
        var o = SkillButtonCustomHandleFactory.Map.get(t);
        if (o) return (o = new o).HandleType = t, o
    }
}(exports.SkillButtonCustomHandleFactory = SkillButtonCustomHandleFactory).Map = new Map([[1, SkillButtonCustomHandle_1.SkillButtonCustomHandleKeLaiTaUltimate], [2, SkillButtonCustomHandle_1.SkillButtonCustomHandleHackFollowAttach], [3, SkillButtonCustomHandle_1.SkillButtonCustomHandleZanNiUltimate], [4, SkillButtonCustomHandle_1.SkillButtonCustomHandleAimisiMobileUpDown], [5, SkillButtonCustomHandle_1.SkillButtonCustomHandleDotIndicator], [6, SkillButtonCustomHandle_1.SkillButtonCustomHandleSharedHoldRingFx], [7, SkillButtonCustomHandle_1.SkillButtonCustomHandleHoldRingFxSimulateRestore], [8, SkillButtonCustomHandle_1.SkillButtonCustomHandleOverrideAttributeColorByTag]]);
//# sourceMappingURL=SkillButtonCustomHandleFactory.js.map
