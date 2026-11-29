"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.JellyfishSenseDistanceBackAbility = void 0;
const Log_1 = require("../../../../../../../../Core/Common/Log");
Vector_1 = require("../../../../../../../../Core/Utils/Math/Vector");
LevelEntityAbilityBase_1 = require("../../../../../../../LevelEntityAbility/LevelEntityAbilityBase");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
JellyfishFollowShooterProcessor_1 = require("../Processor/JellyfishFollowShooterProcessor");
class JellyfishSenseDistanceBackAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.LHo = Vector_1.Vector.Create()
    }
    ShouldActivate(e)
    {
        return this.kaS(e)
    }
    ShouldDeactivate(e)
    {
        return !this.kaS(e)
    }
    OnActivated(e)
    {}
    OnDeactivated(e)
    {}
    OnTick(e, t)
    {
        this.GaS(e)
    }
    kaS(e)
    {
        return !ControllerHolder_1.ControllerHolder.JellyfishFollowShooterController.CheckIsInFollow(e)
    }
    GaS(e)
    {
        var t, r;
        o = e.GetComponent(1)?.ActorLocationProxy;
        o && (t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity) && (t = t.GetComponent(1)?.ActorLocationProxy) && (r = e.GetComponent(247)?.GetFollowProcessor()) && r instanceof JellyfishFollowShooterProcessor_1.JellyfishFollowShooterProcessor && ((r = r.GetResetRange()) <= 0 || (o.Subtraction(t; this.LHo); o = this.LHo.SizeSquared(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 10, "测试距离", ["distance", o]), o < r * r) || ControllerHolder_1.ControllerHolder.JellyfishFollowShooterController.StartBackToPlayer(e))
    }
}
exports.JellyfishSenseDistanceBackAbility = JellyfishSenseDistanceBackAbility;
//# sourceMappingURL=JellyfishSenseDistanceBackAbility.js.map
