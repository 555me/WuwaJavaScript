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
        this.gAS = void 0
    }
    ShouldActivate(e)
    {
        return this.lrS(e)
    }
    ShouldDeactivate(e)
    {
        return !this.lrS(e)
    }
    OnActivated(e)
    {
        this._rS(e);
        this.urS(this.fAS(e))
    }
    OnDeactivated(e)
    {
        this._rS(e);
        this.crS()
    }
    OnTick(e, t)
    {
        this._rS(e);
        e = this.fAS(e);
        void 0 !== this.gAS && this.gAS !== e ? (this.crS(); this.urS(e)) : this.InteractPoint && this.TargetLocation && (this.InteractPoint.UpdateTargetLocation(this.TargetLocation); this.InteractPoint.RefreshPosition())
    }
    lrS(e)
    {
        return 0 !== SceneInteractPointManager_1.SceneInteractPointManager.PointSize && void 0 !== e.GetComponent(114)?.GetBestInteractPoint()
    }
    CAS(e)
    {
        return e?.GetComponent(114)?.GetBestInteractPoint()
    }
    fAS(e)
    {
        return this.CAS(e)?.GetInteractType() ?? 0
    }
    _rS(e)
    {
        this.TargetLocation = this.CAS(e)?.GetLocation()
    }
    async urS(e)
    {
        var t;
        this.InteractPoint || (t = interactPointViewCreateInfos.get(e) ?? interactPointViewCreateInfos.get(0); this.gAS = e; this.InteractPoint = t.CreateView(); this.InteractPoint.UpdateTargetLocation(this.TargetLocation); e = UiLayer_1.UiLayer.GetBattleViewUnit(1), await this.InteractPoint.CreateThenShowByResourceIdAsync(t.ResourceId, e, !0))
    }
    crS()
    {
        this.InteractPoint && (this.InteractPoint.Destroy(); this.InteractPoint = void 0);
        this.gAS = void 0
    }
}
exports.PlayerSceneInteractPointViewAbility = PlayerSceneInteractPointViewAbility;
//# sourceMappingURL=PlayerSceneInteractPointViewAbility.js.map
