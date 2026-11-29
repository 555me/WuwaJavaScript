"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ThrowFollowShooterInteractPoint = void 0;
const Vector_1 = require("../../../Core/Utils/Math/Vector");
ModelManager_1 = require("../../Manager/ModelManager");
FollowUtils_1 = require("../../NewWorld/Character/Common/Component/Abilities/Follow/FollowUtils");
ExploreInteractPoint_1 = require("../SceneInteractExplore/ExploreInteractPoint");
class ThrowFollowShooterInteractPoint extends ExploreInteractPoint_1.ExploreInteractPoint
{
    constructor(t)
    {
        super(t);
        this.Context = t;
        this.Hx0 = Vector_1.Vector.Create();
        this.nJo = 0;
        this.zCS = []
    }
    OnInit()
    {
        var t = this.Context.Config.Option;
        this.nJo = t.ThrowInteractConfig?.Radius ?? 0;
        this.zCS = t.ThrowInteractConfig?.MatchIds ?? []
    }
    OnCheckPointCondition(t)
    {
        var e;
        return !(this.nJo <= 0 || (e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), !(e = FollowUtils_1.FollowUtils.GetPlayerFollowShooter(e)?.Entity)) || !(e = e.GetComponent(0)) || !this.zCS.includes(e.SummonCfgId) || !(e = this.GetLocation()) || (t = t.PlayerLocation, Vector_1.Vector.DistSquared(t, e) > this.nJo * this.nJo))
    }
    GetOffsetLocation()
    {
        var t = this.Context.Config.Option.ThrowInteractConfig?.Offset;
        if (t) return this.Hx0.FromConfigVector(t);
        this.Hx0
    }
    ShouldCheckInRange()
    {
        return !1
    }
}
exports.ThrowFollowShooterInteractPoint = ThrowFollowShooterInteractPoint;
//# sourceMappingURL=ThrowFollowShooterInteractPoint.js.map
