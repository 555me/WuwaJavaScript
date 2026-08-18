"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseRankTimeModel = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
RankTimeItemModel_1 = require("../../InstanceDungeon/InstanceDungeonComponentModel/RankTimeItemModel");
LguiUtil_1 = require("../../Util/LguiUtil");
TowerDefenseRankViewModelV2_1 = require("./TowerDefenseRankViewModelV2");
class TowerDefenseRankTimeModel extends RankTimeItemModel_1.RankTimeItemModelBase
{
    OnButtonClick()
    {
        var e = new TowerDefenseRankViewModelV2_1.TowerDefenseRankViewModelV2;
        e.InstanceId = this.InstanceId, UiManager_1.UiManager.OpenView("TowerDefenseRankViewV2", e)
    }
    OnGetContent()
    {
        var e;
        return ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.IsPassedInstance(this.InstanceId) ? (e = ModelManager_1.ModelManager.TowerDefenseModel.RankData.GetBestRecordText(this.InstanceId), new LguiUtil_1.TableTextArgNew("ChallengeOL_Bestrecord", e)) : new LguiUtil_1.TableTextArgNew("ChallengeOL_Norecord")
    }
}
exports.TowerDefenseRankTimeModel = TowerDefenseRankTimeModel;
//# sourceMappingURL=TowerDefenseRankTimeModel.js.map
