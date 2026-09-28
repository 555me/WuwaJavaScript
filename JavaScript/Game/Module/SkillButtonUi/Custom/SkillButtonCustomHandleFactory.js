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
                var l = this.GetSkillButtonCustomHandleByType(t.Type);
                if (l)
                {
                    for (const o of t.TagIds) l.TagIds.push(o);
                    for (const u of t.BuffIds) l.BuffIds.push(u);
                    for (const n of t.Params) l.Params.push(n)
                }
                return l
            }
        }
    }
    static GetSkillButtonCustomHandleByType(t)
    {
        var l = SkillButtonCustomHandleFactory.Map.get(t);
        if (l) return (l = new l).HandleType = t, l
    }
}(exports.SkillButtonCustomHandleFactory = SkillButtonCustomHandleFactory).Map = new Map([[1, SkillButtonCustomHandle_1.SkillButtonCustomHandleKeLaiTaUltimate], [2, SkillButtonCustomHandle_1.SkillButtonCustomHandleHackFollowAttach], [3, SkillButtonCustomHandle_1.SkillButtonCustomHandleZanNiUltimate], [4, SkillButtonCustomHandle_1.SkillButtonCustomHandleAimisiMobileUpDown], [5, SkillButtonCustomHandle_1.SkillButtonCustomHandleDotIndicator], [6, SkillButtonCustomHandle_1.SkillButtonCustomHandleSharedHoldRingFx], [7, SkillButtonCustomHandle_1.SkillButtonCustomHandleHoldRingFxSimulateRestore], [8, SkillButtonCustomHandle_1.SkillButtonCustomHandleOverrideAttributeColorByTag], [9, SkillButtonCustomHandle_1.SkillButtonCustomHandleExploreAsFight], [10, SkillButtonCustomHandle_1.SkillButtonCustomHandleButtonDisappear]]);
//# sourceMappingURL=SkillButtonCustomHandleFactory.js.map
