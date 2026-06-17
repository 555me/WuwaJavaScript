"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionCheckFollowShooterActive = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
FollowUtils_1 = require("../../NewWorld/Character/Common/Component/Abilities/Follow/FollowUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckFollowShooterActive extends LevelGeneralBase_1.LevelConditionBase
{

    CheckNew(e, o, l)
    {

        if (!e) return !1;
        let r = !1;
        var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        if (11 === l?.Type)
        {

            if (!(i = l.GetContextByType(10))) return !e.Active;
            if (10 !== i?.Type) return !e.Active;
            var i = i.Params;
            r = i[0]
        }
        else 1 === l?.Type && (r = FollowUtils_1.FollowUtils.IsFollowShooterEnable(t));
        i = FollowUtils_1.FollowUtils.GetPlayerFollowShooter(t);
        l = void 0 !== i;
        return (l = l && (i.Entity?.GetComponent(0))?.SummonCfgId === e.Id) ? r === e.Active : l === e.Active
    }
}
exports.LevelConditionCheckFollowShooterActive = LevelConditionCheckFollowShooterActive;
//# sourceMappingURL=LevelConditionCheckFollowShooterActive.js.map
