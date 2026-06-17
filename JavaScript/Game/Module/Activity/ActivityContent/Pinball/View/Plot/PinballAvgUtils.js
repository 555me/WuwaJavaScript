"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballAvgUtils = void 0;
const PinballPlotDefine_1 = require("./PinballPlotDefine");
class PinballAvgUtils
{

    static GetSpineAnimation(e, t)
    {

        switch (e)
        {

            case 0:
                switch (t)
                {

                    case "Idle":
                        return "Idle_Fight_B";
                    case "Victory":
                        return "victor_B";
                    case "TouchFeedback":
                        return "touch_B";
                    default:
                        return "Idle_Fight_B"
                }
                break;
            case 1:
                switch (t)
                {

                    case "Idle":
                        return "Idle_Fight";
                    case "Victory":
                        return "victor";
                    case "TouchFeedback":
                        return "touch";
                    case "Skill":
                        return "Burst01";
                    case "HumanToBall":
                        return "dead";
                    case "BallToHuman":
                        return "revive";
                    case "AvgPlaySkill":
                        return "Burst02";
                    default:
                        return "Idle_Fight"
                }
        }
        return "Idle_Fight_B"
    }
    static GetSpineAnimationAkEvent(e)
    {

        switch (e)
        {

            case "victor_B":
            case "victor":
                return "play_ui_catapultstory_avg_role_win";
            case "touch_B":
            case "touch":
                return "play_ui_catapultstory_avg_role_touch";
            case "dead":
                return "play_ui_catapultstory_avg_role_marble";
            case "revive":
                return "play_ui_catapultstory_avg_role_people";
            case "Burst01":
            case "Burst02":
                return "play_ui_catapultstory_avg_role_skill";
            default:
                return ""
        }
    }
    static GetMoveAkEvent(e)
    {

        return e < PinballPlotDefine_1.PINBALL_PLOT_AVG_CHARACTER_QUICK_MOVE_MIN_SPEED ? "play_ui_catapultstory_avg_role_move_slow" : "play_ui_catapultstory_avg_role_move_fast"
    }
}
exports.PinballAvgUtils = PinballAvgUtils;
//# sourceMappingURL=PinballAvgUtils.js.map
