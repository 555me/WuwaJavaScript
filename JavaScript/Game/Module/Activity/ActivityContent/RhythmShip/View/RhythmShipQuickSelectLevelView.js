"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipQuickSelectLevelView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    MultiTemplateScrollView_1 = require("../../../../Util/ScrollView/MultiTemplateScrollView"),
    RhythmShipDefine_1 = require("../RhythmShipDefine"),
    RhythmShipQuickSelectLevelGirdItem_1 = require("./RhythmShipQuickSelectLevelGirdItem");
class RhythmShipQuickSelectLevelView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.niC = void 0, this.Scg = [], this.BO_ = 1, this.siC =
        e => {
            var i;
            ModelManager_1.ModelManager.RhythmShipModel.GetLevelIsUnlock(e) ? (i = ConfigManager_1
                    .ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(e)) && (i = ConfigManager_1
                    .ConfigManager.RhythmShipConfig.GetRhythmShipPlanetById(i.Planet)) && (EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnRhythmShipJumpLevel, i.Type, i.Id, e), this
                    .CloseMe()) : ControllerHolder_1.ControllerHolder.ScrollingTipsController
                .ShowTipsByTextId(ModelManager_1.ModelManager.RhythmShipModel.GetLevelLockTips(e) ??
                    "RhythmShipLevelLockTips")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIMultiTemplateScrollViewComponent]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(0),
            e = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(e
                    .GetOwner()), this.lqe.SetCloseCallBack(() => {
                    this.CloseMe()
                }), this.niC = new MultiTemplateScrollView_1.MultiTemplateScrollView(this
                    .GetMultiTemplateScrollViewComponent(1)), this.Ecg(), new MultiTemplateScrollView_1
                .MultiTemplateScrollViewRefreshContext(this.Scg));
        e.ScrollToGridIndex = 0, this.niC.RefreshByData(e)
    }
    OnStart() {
        this.BO_ = this.OpenParam?.OpenShowType ?? 1
    }
    Ecg() {
        for (const r of ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetIdListByType(this.BO_,
                ModelManager_1.ModelManager.RhythmShipModel.ActivityId)) {
            var e = new RhythmShipDefine_1.RhythmShipQuickSelectLevelData,
                i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetById(r)
                ?.Name ?? "",
                i = (e.TitleText = i, new RhythmShipQuickSelectLevelGirdItem_1
                    .RhythmShipQuickSelectLevelGirdItemTitleData(e)),
                e = (this.Scg.push(i), ConfigManager_1.ConfigManager.RhythmShipConfig
                    .GetRhythmShipLevelIdListByPlanet(r));
            if (e)
                for (const n of e) {
                    var t = new RhythmShipDefine_1.RhythmShipQuickSelectLevelData,
                        t = (t.LevelConfig = n, new RhythmShipQuickSelectLevelGirdItem_1
                            .RhythmShipQuickSelectLevelGirdItemLevelData(t));
                    t.OnClickButtonCallBack = this.siC, this.Scg.push(t)
                }
        }
    }
}
exports.RhythmShipQuickSelectLevelView = RhythmShipQuickSelectLevelView;
//# sourceMappingURL=RhythmShipQuickSelectLevelView.js.map
