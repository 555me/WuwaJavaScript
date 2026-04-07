"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballAvgUtils = void 0;
class PinballAvgUtils {
    static GetSpineAnimation(e, t) {
        switch (e) {
            case 0:
                switch (t) {
                    case "Idle":
                        return "Idle_Fight_B";
                    case "Victory":
                        return "victor_B";
                    case "TouchFeedback":
                        return "touch_B";
                    case "Skill":
                        return "Attack_B";
                    default:
                        return "Idle_Fight_B"
                }
                break;
            case 1:
                switch (t) {
                    case "Idle":
                        return "Idle_Fight";
                    case "Victory":
                        return "victor";
                    case "TouchFeedback":
                        return "touch";
                    case "Skill":
                        return "Attack";
                    case "HumanToBall":
                        return "revive";
                    case "BallToHuman":
                        return "dead";
                    default:
                        return "Idle_Fight"
                }
        }
        return "Idle_Fight_B"
    }
}
exports.PinballAvgUtils = PinballAvgUtils;
//# sourceMappingURL=PinballAvgUtils.js.map