"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerSceneInteractPointViewAbility = void 0;
const LevelEntityAbilityBase_1 = require("../../../LevelEntityAbility/LevelEntityAbilityBase");
SceneInteractPointManager_1 = require("../../../LevelGamePlay/SceneInteract/SceneInteractPointManager");
SceneInteractPointView_1 = require("../../../LevelGamePlay/SceneInteract/View/SceneInteractPointView");
SceneInteractTrackedMarkJumpView_1 = require("../../../LevelGamePlay/SceneInteract/View/SceneInteractTrackedMarkJumpView");
UiLayer_1 = require("../../../Ui/UiLayer");
interactPointViewCreateInfos = new Map([[0,
{
    ResourceId: "UiItem_Gousuo",
    CreateView: () => new SceneInteractPointView_1.SceneInteractPointView
}], [1,
{
    ResourceId: "UiItem_TrackedMarkJump",
    CreateView: () => new SceneInteractTrackedMarkJumpView_1.SceneInteractTrackedMarkJumpView
}]]);
class PlayerSceneInteractPointViewAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.InteractPoint = void 0;
        this.TargetLocation = void 0;
        this.pvS = void 0
    }
    ShouldActivate(e)
    {
        return this.kWy(e)
    }
    ShouldDeactivate(e)
    {
        return !this.kWy(e)
    }
    OnActivated(e)
    {
        this.GWy(e);
        this.qWy(this.vvS(e))
    }
    OnDeactivated(e)
    {
        this.GWy(e);
        this.OWy()
    }
    OnTick(e, t)
    {
        this.GWy(e);
        e = this.vvS(e);
        void 0 !== this.pvS && this.pvS !== e ? (this.OWy(); this.qWy(e)) : this.InteractPoint && this.TargetLocation && (this.InteractPoint.UpdateTargetLocation(this.TargetLocation); this.InteractPoint.RefreshPosition())
    }
    kWy(e)
    {
        return 0 !== SceneInteractPointManager_1.SceneInteractPointManager.PointSize && void 0 !== e.GetComponent(113)?.GetBestInteractPoint()
    }
    yvS(e)
    {
        return e?.GetComponent(113)?.GetBestInteractPoint()
    }
    vvS(e)
    {
        return this.yvS(e)?.GetInteractType() ?? 0
    }
    GWy(e)
    {
        this.TargetLocation = this.yvS(e)?.GetLocation()
    }
    async qWy(e)
    {
        var t;
        this.InteractPoint || (t = interactPointViewCreateInfos.get(e) ?? interactPointViewCreateInfos.get(0); this.pvS = e; this.InteractPoint = t.CreateView(); this.InteractPoint.UpdateTargetLocation(this.TargetLocation); e = UiLayer_1.UiLayer.GetBattleViewUnit(1), await this.InteractPoint.CreateThenShowByResourceIdAsync(t.ResourceId, e, !0))
    }
    OWy()
    {
        this.InteractPoint && (this.InteractPoint.Destroy(); this.InteractPoint = void 0);
        this.pvS = void 0
    }
}
exports.PlayerSceneInteractPointViewAbility = PlayerSceneInteractPointViewAbility;
//# sourceMappingURL=PlayerSceneInteractPointViewAbility.js.map
