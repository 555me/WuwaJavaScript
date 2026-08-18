"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLevelTipsView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
RoverlikeLevelTipsItem_1 = require("./Item/RoverlikeLevelTipsItem");
class RoverlikeLevelTipsView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.G2v = void 0;
        this.nJa = (e, i) =>
        {
            this.G2v?.PlayCurrentLevelSequence("Get")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.G2v = new RoverlikeLevelTipsItem_1.RoverlikeLevelTipsItem;
        this.G2v.ShowCurrentNode = !1, await this.G2v.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.GetRootItem().GetOwner().OnSequencePlayEvent.Bind(this.nJa)
    }
    OnBeforeShow()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.InstanceData;
        e && this.O2v(e)
    }
    OnFinishShow()
    {
        this.CloseMe()
    }
    O2v(e)
    {
        this.G2v?.Refresh(e, !1);
        e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoadByRoadType(e.RoadTypeId)[e.CurLayer - 1]?.LayerType;
        this.G2v?.SetEffectPanelVisible(2 === e || 3 === e)
    }
}
exports.RoverlikeLevelTipsView = RoverlikeLevelTipsView;
//# sourceMappingURL=RoverlikeLevelTipsView.js.map
