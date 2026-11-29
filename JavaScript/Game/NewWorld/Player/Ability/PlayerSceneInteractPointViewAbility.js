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
ModelManager_1 = require("../../../Manager/ModelManager");
UiLayer_1 = require("../../../Ui/UiLayer");
PlayerSceneInteractDefine_1 = require("../Define/PlayerSceneInteractDefine");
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
        this.bKS = void 0;
        this.TargetInteractType = void 0;
        this.PlayerInteractType = 0
    }
    ShouldActivate(e)
    {
        return this.hsS(e)
    }
    ShouldDeactivate(e)
    {
        return !this.hsS(e)
    }
    OnActivated(e)
    {
        this.JCS(e);
        this.PlayerInteractType = this.ZCS();
        this._sS(this.PKS(e))
    }
    OnDeactivated(e)
    {
        this.JCS(e);
        this.usS();
        this.PlayerInteractType = 0
    }
    OnTick(e, t)
    {
        this.lsS(e);
        var i = this.PKS(e);
        void 0 !== this.bKS && this.bKS !== i ? (this.usS(); this._sS(i)) : (this.JCS(e); this.InteractPoint && this.TargetLocation && (this.InteractPoint.UpdateTargetLocation(this.TargetLocation); this.InteractPoint.RefreshPosition(); this.e0S()))
    }
    hsS(e)
    {
        return 0 !== SceneInteractPointManager_1.SceneInteractPointManager.PointSize && void 0 !== e.GetComponent(114)?.GetBestInteractPoint()
    }
    DKS(e)
    {
        return e?.GetComponent(114)?.GetBestInteractPoint()
    }
    PKS(e)
    {
        return this.DKS(e)?.GetInteractType() ?? 0
    }
    JCS(e)
    {
        e = e?.GetComponent(114)?.GetBestInteractPoint();
        this.TargetLocation = e?.GetLocation();
        this.TargetInteractType = e?.GetInteractType()
    }
    lsS(e)
    {
        this.TargetLocation = this.DKS(e)?.GetLocation()
    }
    async _sS(e)
    {
        var t;
        this.InteractPoint || (t = interactPointViewCreateInfos.get(e) ?? interactPointViewCreateInfos.get(0); this.bKS = e; this.InteractPoint = t.CreateView(); this.InteractPoint.UpdateTargetLocation(this.TargetLocation); e = (0, PlayerSceneInteractDefine_1.getSceneInteractActionName)(this.TargetInteractType; this.PlayerInteractType); this.InteractPoint.RefreshKeyAction(e); e = UiLayer_1.UiLayer.GetBattleViewUnit(1), await this.InteractPoint.CreateThenShowByResourceIdAsync(t.ResourceId, e, !0))
    }
    usS()
    {
        this.InteractPoint && (this.InteractPoint.Destroy(); this.InteractPoint = void 0);
        this.bKS = void 0
    }
    ZCS()
    {
        return ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving ? 2 : 1
    }
    e0S()
    {
        var e = this.ZCS();
        this.PlayerInteractType !== e && (this.PlayerInteractType = e; e = (0, PlayerSceneInteractDefine_1.getSceneInteractActionName)(this.TargetInteractType, e); this.InteractPoint?.RefreshKeyAction(e))
    }
}
exports.PlayerSceneInteractPointViewAbility = PlayerSceneInteractPointViewAbility;
//# sourceMappingURL=PlayerSceneInteractPointViewAbility.js.map
