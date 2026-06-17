"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MascotCollectBookStagePanel = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence"),
    ActivitySmallItemGrid_1 = require("../../../Activity/ActivityContent/UniversalComponents/ActivitySmallItemGrid"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    HonamiStoryController_1 = require("../../HonamiStoryController"),
    HonamiStoryDefine_1 = require("../../HonamiStoryDefine"),
    MascotCollectBookStageToggle_1 = require("./MascotCollectBookStageToggle");
class MascotCollectBookStagePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.k5d = void 0, this.gJd = void 0, this.zOl = [], this.MKi =
            void 0, this.Svm = [], this.bOe = void 0, this.p9t = void 0, this.yvm = void 0, this.pvm = void 0,
            this.$An = t => {
                "Stadtage_Switch_2" === t && this._$c()
            }, this.qxt = () => {
                var t = new MascotCollectBookStageToggle_1.MascotCollectBookStageToggle;
                return t.BindStageToggleClick(this.O5d), this.Svm.push(t), t
            }, this.JGe = () => new ActivitySmallItemGrid_1.ActivitySmallItemGrid, this.O5d = t => {
                this.gJd !== t && (this.gJd?.OnDeselected(), this.gJd = t, this.k5d = t.Data, this.pvm && this
                    .pvm(), this.yvm.PlaySequence("Switch_2"))
            }, this.p5t = () => {
                this.k5d && HonamiStoryController_1.HonamiStoryController
                    .SendHonamiStoryAreaSecretRewardRequest(this.k5d.Id, () => {
                        this.gJd.Refresh(this.gJd.Data, !0, 0), this._$c()
                    })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIScrollViewWithScrollbarComponent],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ]
    }
    OnBeforeCreateImplement() {
        this.yvm = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this.yvm)
    }
    OnStart() {
        this.MKi = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0), this.qxt), this.bOe =
            new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(6), this.JGe), this
            .p9t = new ButtonItem_1.ButtonItem(this.GetItem(8)), this.p9t.SetFunction(this.p5t), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An)
    }
    async InitPanel() {
        this.CNe || (this.CNe = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData()), 0 === this.zOl
            .length && this.q5d(), this.gJd && this.gJd.OnDeselected(), this.gJd = void 0, await this.mJd(),
            this._$c(), this.yvm.PlaySequence("Start")
    }
    q5d() {
        this.zOl = this.CNe.GetHonamiStoryMascotAreaDataList()
    }
    async mJd() {
        await this.MKi.RefreshByDataAsync(this.zOl), this.gJd = this.Svm[0], this.k5d = this.gJd.Data, this.gJd
            .OnSelected()
    }
    _$c() {
        if (this.k5d) {
            this.GetText(2)
                .ShowTextNew(this.k5d.Name);
            var t = this.k5d.CollectMascotState,
                e = (this.GetItem(5)
                    .SetUIActive(0 === t), this.GetText(4)
                    .SetUIActive(0 !== t), this.GetText(4)
                    .ShowTextNew(this.k5d.Desc), ConfigManager_1.ConfigManager.RewardConfig
                    .GetDropPackagePreviewItemList(this.k5d.DropId)),
                i = [];
            for (const o of e) {
                var s = {
                    Item: o,
                    HasClaimed: 2 === t
                };
                i.push(s)
            }
            this.bOe.RefreshByData(i), this.p9t.SetUiActive(2 !== t), this.p9t.SetEnableClick(1 === t), this.p9t
                .SetRedDotVisible(1 === t), this.p9t.SetShowText(HonamiStoryDefine_1.honamiCollectStateMap.get(
                    t))
        }
    }
    BindSwitchCallback(t) {
        this.pvm = t
    }
    CloseWithSequence() {
        this.yvm.PlaySequence("Close")
    }
}
exports.MascotCollectBookStagePanel = MascotCollectBookStagePanel;
//# sourceMappingURL=MascotCollectBookStagePanel.js.map
