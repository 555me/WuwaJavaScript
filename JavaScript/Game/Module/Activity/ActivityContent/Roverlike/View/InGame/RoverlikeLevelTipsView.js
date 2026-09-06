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
        this.W9v = void 0;
        this.nJa = (e, i) =>
        {
            this.W9v?.PlayCurrentLevelSequence("Get")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.W9v = new RoverlikeLevelTipsItem_1.RoverlikeLevelTipsItem;
        this.W9v.ShowCurrentNode = !1, await this.W9v.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.GetRootItem().GetOwner().OnSequencePlayEvent.Bind(this.nJa)
    }
    OnBeforeShow()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.InstanceData;
        e && this.Q9v(e)
    }
    OnFinishShow()
    {
        this.CloseMe()
    }
    Q9v(e)
    {
        this.W9v?.Refresh(e, !1);
        e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoadByRoadType(e.RoadTypeId)[e.CurLayer - 1]?.LayerType;
        this.W9v?.SetEffectPanelVisible(2 === e || 3 === e)
    }
}
exports.RoverlikeLevelTipsView = RoverlikeLevelTipsView;
//# sourceMappingURL=RoverlikeLevelTipsView.js.map
