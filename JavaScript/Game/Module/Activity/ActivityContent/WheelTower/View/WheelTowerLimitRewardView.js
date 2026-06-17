"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerLimitRewardView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    WheelTowerLimitRewardItem_1 = require("../Component/SeasonReward/WheelTowerLimitRewardItem"),
    WheelTowerLimitRewardTabItem_1 = require("../Component/SeasonReward/WheelTowerLimitRewardTabItem"),
    wheelTowerDiffList = [0, 1];
class WheelTowerLimitRewardView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.uzg = void 0, this.czg = void 0, this.T8e = void 0, this
            .Lhd = void 0, this.ouf = !1, this.pqe = (e, i) => {
                this.Lhd && this.Lhd.SetToggleStateForce(0), this.Lhd = i, this.Lhd.SetToggleStateForce(1), this
                    .ouf = 1 === e, this.nuf()
            }, this.rOe = () => {
                var e = new WheelTowerLimitRewardItem_1.WheelTowerLimitRewardItem;
                return e.SetOnClickReceiveCallback(this.suf), e
            }, this.suf = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController.RequestTaskReceive(this
                        .ouf)
                    .then(() => {
                        this.uzg.Refresh(wheelTowerDiffList[0]), this.czg.Refresh(wheelTowerDiffList[1]),
                            this.nuf()
                    })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIItem],
            [6, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, this.uzg = new WheelTowerLimitRewardTabItem_1
            .WheelTowerLimitRewardTabItem, this.czg = new WheelTowerLimitRewardTabItem_1
            .WheelTowerLimitRewardTabItem, await Promise.all([this.Qyi.CreateThenShowByActorAsync(this.GetItem(
                    0)
                .GetOwner()), this.uzg.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.czg.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner())]), this.uzg.SetToggleClickCallback(this.pqe), this.czg.SetToggleClickCallback(this
                .pqe), this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(4), this.rOe, void 0)
    }
    OnStart() {
        this.uzg.Refresh(wheelTowerDiffList[0]), this.czg.Refresh(wheelTowerDiffList[1]), this.uzg
            .SetToggleStateForce(!0, !0), this.Qyi.SetCloseCallBack(() => {
                this.CloseMe()
            })
    }
    OnTick(e) {
        var [i, t] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(ModelManager_1
            .ModelManager.WheelTowerModel.ActivityData, MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "WheelTower_LimitReward_RemainTime")), r = this.GetText(6);
        r?.SetUIActive(i), i && r?.SetText(t)
    }
    nuf() {
        const i = ModelManager_1.ModelManager.WheelTowerModel.ActivityData;
        var e = i.GetLevelRecord(this.ouf),
            e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetRewardConfigListByLevelId(e.gG_);
        const s = e => {
            switch (i.GetTaskState(e)) {
                case 0:
                    return 0;
                case 2:
                    return 2;
                default:
                    return 1
            }
        };
        e = [...e].sort((e, i) => {
            var t = s(e.Id),
                r = s(i.Id);
            return t !== r ? t - r : e.Index - i.Index
        });
        this.T8e?.RefreshByData(e.map(e => e.Id), void 0, !0)
    }
}
exports.WheelTowerLimitRewardView = WheelTowerLimitRewardView;
//# sourceMappingURL=WheelTowerLimitRewardView.js.map
