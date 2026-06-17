"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackMonsterOnScreenTargetSelector = void 0;
const CampUtils_1 = require("../../../NewWorld/Character/Common/Blueprint/Utils/CampUtils"),
    QuickHackBaseOnScreenTargetSelector_1 = require("./QuickHackBaseOnScreenTargetSelector");
class QuickHackMonsterOnScreenTargetSelector extends QuickHackBaseOnScreenTargetSelector_1
    .QuickHackBaseOnScreenTargetSelector {
        OnInit() {
            this.EntityTypeQuery = 192, this.TargetHackType = 0
        }
        CheckEntityValid(e) {
            var t;
            return !!e.IsInit && !(t = (e = e.Entity)
                    .GetComponent(0))
                .GetRemoveState() && !(!e.Active || e.GetComponent(221)
                    ?.HasTag(1659230325) || 2 !== CampUtils_1.CampUtils.GetCampRelationship(t.GetEntityCamp(), 0) ||
                    e.GetComponent(17)
                    ?.IsDead() || !e.GetComponent(1))
        }
        CheckEntityRendered(e) {
            return e.Entity.GetComponent(1)
                .Owner?.WasRecentlyRenderedOnScreen() ?? !1
        }
        GetEntityLocation(e) {
            return e.Entity.GetComponent(1)
                .ActorLocation
        }
    }
exports.QuickHackMonsterOnScreenTargetSelector = QuickHackMonsterOnScreenTargetSelector;
//# sourceMappingURL=QuickHackMonsterOnScreenTargetSelector.js.map
