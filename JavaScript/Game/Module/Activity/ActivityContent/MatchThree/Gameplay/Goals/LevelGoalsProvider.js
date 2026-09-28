"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelGoalsProvider = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
MatchThreeConfig_1 = require("../MatchThreeConfig");
LevelGoal_1 = require("./LevelGoal");
class LevelGoalsProvider
{
    static GetLevelGoals(e)
    {
        var o = [];
        a = MatchThreeConfig_1.MatchThreeConfig.GetGameplayConfig(e);
        if (a)
            for (const s of a.Goal)
            {
                var r = MatchThreeConfig_1.MatchThreeConfig.GetGoalConfig(s);
                if (r)
                {
                    var l = r.Params;
                    t = r.CondType;
                    switch (t)
                    {
                        case 1:
                            o.push(new LevelGoal_1.ReachScoreGoal(l));
                            break;
                        case 2:
                            o.push(new LevelGoal_1.ClearTypeCountGoal(t, 3, l));
                            break;
                        case 3:
                            o.push(new LevelGoal_1.ClearTypeCountGoal(t, 2, l));
                            break;
                        default:
                            Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "未知关卡目标类型 CondType", ["Id", s], ["CondType", r.CondType])
                    }
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "关卡目标缺失: MatchThreeGoal", ["Id", s])
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "关卡目标缺失: MatchThreeGameplay", ["Id", e]);
        return o
    }
}
exports.LevelGoalsProvider = LevelGoalsProvider;
//# sourceMappingURL=LevelGoalsProvider.js.map
