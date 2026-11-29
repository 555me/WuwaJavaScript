"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.JellyfishChangeVisionBtnViewAbility = void 0;
const LevelEntityAbilityBase_1 = require("../../../../../../../LevelEntityAbility/LevelEntityAbilityBase");
SceneInteractPointManager_1 = require("../../../../../../../LevelGamePlay/SceneInteract/SceneInteractPointManager");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
JellyfishFollowDefine_1 = require("./JellyfishFollowDefine");
class JellyfishChangeVisionBtnViewAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    ShouldActivate(e)
    {
        return this.BaS(e)
    }
    ShouldDeactivate(e)
    {
        return !this.BaS(e)
    }
    OnActivated(e)
    {
        e = e.GetComponent(229);
        e && (e.AddTag(JellyfishFollowDefine_1.MOVE_TAG_ID), e.RemoveTag(JellyfishFollowDefine_1.FOLLOW_TAG_ID))
    }
    OnDeactivated(e)
    {
        e = e.GetComponent(229);
        e && (e.RemoveTag(JellyfishFollowDefine_1.MOVE_TAG_ID), e.AddTag(JellyfishFollowDefine_1.FOLLOW_TAG_ID))
    }
    BaS(e)
    {
        return 0 !== SceneInteractPointManager_1.SceneInteractPointManager.PointSize && ControllerHolder_1.ControllerHolder.JellyfishFollowShooterController.HasBestInteractPoint()
    }
}
exports.JellyfishChangeVisionBtnViewAbility = JellyfishChangeVisionBtnViewAbility;
//# sourceMappingURL=JellyfishChangeVisionBtnViewAbility.js.map
