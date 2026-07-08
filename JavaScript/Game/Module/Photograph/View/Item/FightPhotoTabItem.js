"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoTabItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
checkedStates = [3, 4, 5];
uncheckedStates = [0, 1, 2];
class FightPhotoTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.RD0 = 1;
        this.OnToggleClick = e =>
        {};
        this.kqe = () =>
        {
            this.OnToggleClick(this.RD0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIExtendToggleSpriteTransition], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).bLockStateOnSelect = !0
    }
    async RefreshAsync(e, t, r)
    {
        this.RD0 = e;
        var s = ConfigManager_1.ConfigManager.PhotographConfig?.GetFightPhotoTabConfigById(e);
        i = this.GetUiExtendToggleSpriteTransition(1);
        s && (await this.SetExtendToggleSpriteTransitionByStateList(s.Icon, i, checkedStates), await this.SetExtendToggleSpriteTransitionByStateList(s.UnselectedIcon, i, uncheckedStates));
        this.GetItem(2)?.SetUIActive(this.kB_(e))
    }
    kB_(e)
    {
        var t = ModelManager_1.ModelManager.FightPhotoModel.GetCameraConditionRecommend();
        return 2 === e ? 0 < t.FilterIds.size : 4 === e && 0 < t.FrameIds.size
    }
    OnSelected(e)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(1)
    }
    OnDeselected(e)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(0)
    }
    GetKey(e, t)
    {
        return e
    }
}
exports.FightPhotoTabItem = FightPhotoTabItem;
//# sourceMappingURL=FightPhotoTabItem.js.map
