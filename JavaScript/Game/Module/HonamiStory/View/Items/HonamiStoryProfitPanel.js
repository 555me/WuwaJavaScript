"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryProfitPanel = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class HonamiStoryProfitPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.$An = e => {
            "Change" === e && (e = ModelManager_1.ModelManager.HonamiStoryModel.TotalRevenue, this
                .GetArtText(0)
                ?.SetText(e.toString()), ModelManager_1.ModelManager.HonamiStoryModel
                .LastRecordRevenue = e)
        }, this.Nwn = () => {
            UiManager_1.UiManager.OpenView("HonamiStoryPermanentTaskView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.Nwn]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync()
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An), this
            .SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An)
    }
    Refresh(e = !0) {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.LastRecordRevenue;
        this.GetArtText(0)
            ?.SetText(t.toString()), this.Kwn(e)
    }
    RefreshNormal(e = !0) {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.TotalRevenue;
        this.GetArtText(0)
            ?.SetText(t.toString()), this.Kwn(e)
    }
    Kwn(e = !0) {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData()
            ?.IsPermanentTaskHasRedDot() ?? !1;
        this.GetButton(1)
            ?.RootUIComp.SetUIActive(t && e)
    }
    PlayChangeSequence() {
        this.SPe?.PlayLevelSequenceByName("Start")
    }
}
exports.HonamiStoryProfitPanel = HonamiStoryProfitPanel;
//# sourceMappingURL=HonamiStoryProfitPanel.js.map
