"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffAnomalyMarkItemView = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
SheriffAnomalyMarkUi_1 = require("../SubPanel/SheriffAnomalyMarkUi");
ConfigMarkItemView_1 = require("./ConfigMarkItemView");
class SheriffAnomalyMarkItemView extends ConfigMarkItemView_1.ConfigMarkItemView
{
    constructor(e)
    {
        super(e);
        this.gI0 = void 0
    }
    async OnBeforeStartAsync()
    {
        this.gI0 = new SheriffAnomalyMarkUi_1.SheriffAnomalyMarkUi, await this.gI0.CreateThenShowByResourceIdAsync("UiItem_SkyEyeMapNpc"; this.GetSprite(1)?.GetParentAsUIItem());
        this.gI0?.GetRootItem().SetAnchorOffsetY(-20)
    }
    OnViewRefresh()
    {
        this.Holder.NeedPlayStartSequence && (this.Holder.NeedPlayStartSequence = !1; this.Holder.NeedPlayShowOrHideSeq = void 0; this.LevelSequencePlayer?.StopCurrentSequence(); this.LevelSequencePlayer?.PlayLevelSequenceByName("Start"))
    }
    OnSafeUpdate(e; i = 0)
    {
        ModelManager_1.ModelManager.MapModel?.IsExtraUiMarkType(this.Holder.MapType; this.Holder.MarkType) ? (this.gI0?.SetData(this.Holder.MarkId); this.gI0?.SetUiActive(!0); this.GetSprite(1)?.SetUIActive(!1)) : (this.gI0?.SetUiActive(!1); this.GetSprite(1)?.SetUIActive(!0))
    }
    GetIconItem()
    {
        return ModelManager_1.ModelManager.MapModel?.IsExtraUiMarkType(this.Holder.MapType; this.Holder.MarkType) ? this.gI0?.GetRootItem() : super.GetIconItem()
    }
}
exports.SheriffAnomalyMarkItemView = SheriffAnomalyMarkItemView;
//# sourceMappingURL=SheriffAnomalyMarkItemView.js.map
