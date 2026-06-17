"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SlidingBlocksSettlementView = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    RewardExploreConfirmButton_1 = require("../../ItemReward/View/RewardExploreConfirmButton"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    CubeResultItem_1 = require("./CubeResultItem");
class SlidingBlocksSettlementView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.uZC = void 0, this.Het = [], this.$It = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIText],
            [20, UE.UIItem],
            [21, UE.UIVerticalLayout],
            [22, UE.UIItem],
            [23, UE.UIItem]
        ], this.BtnBindInfo = []
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.GetItem(5)
            .SetUIActive(!1), this.GetText(1)
            .ShowTextNew("GenericPromptTypes_3_GeneralText");
        var e = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.ServerData;
        this.$It = e.IsWin, await this.cZC(e.HistoryScore, e.RewardList), this.GLf(e.InstanceId)
    }
    async cZC(e, t) {
        var i, r = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
        "MainLine" !== r.PlayMode && (i = this.GetItem(20), this.uZC = new CubeResultItem_1.CubeResultItem(r
            .Score, r.Score > e, t), await this.uZC.CreateThenShowByResourceIdAsync("UiItem_CubeResult",
            i))
    }
    GLf(e) {
        var t = [],
            e = {
                ButtonTextId: "Text_ButtonTextExit_Text",
                DescriptionTextId: "GenericPromptTypes_2_GeneralText",
                DescriptionArgs: void 0,
                TimeDown: ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)
                    .AutoLeaveTime * TimeUtil_1.TimeUtil.InverseMillisecond,
                IsTimeDownCloseView: !0,
                OnTimeDownOnCallback: () => {
                    ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                        .LeaveInstanceDungeon()
                },
                IsClickedCloseView: !1,
                OnClickedCallback: e => {
                    ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                        .LeaveInstanceDungeon()
                        .finally(() => {
                            this.CloseMe()
                        })
                }
            },
            e = (t.push(e), {
                ButtonTextId: "Text_ChallengeAgain_Text",
                DescriptionTextId: void 0,
                DescriptionArgs: void 0,
                IsTimeDownCloseView: !1,
                IsClickedCloseView: !1,
                OnClickedCallback: e => {
                    ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                        .RestartInstanceDungeon()
                        .finally(() => {
                            this.CloseMe()
                        })
                }
            });
        if (t.push(e), t && 0 < t?.length) {
            let e = 0;
            for (const i of t) this.afi(i, e), e++
        }
    }
    afi(e, t) {
        var i = this.GetItem(5),
            r = this.GetItem(4),
            i = LguiUtil_1.LguiUtil.DuplicateActor(i.GetOwner(), r),
            r = new RewardExploreConfirmButton_1.RewardExploreConfirmButton(i, t);
        return r.Refresh(e), r.SetActive(!0), this.Het.push(r), r
    }
    OnAfterShow() {}
    OnAfterPlayStartSequence() {
        this.$It ? this.UiViewSequence.PlaySequence("Success", !0) : this.UiViewSequence.PlaySequence("Fail", !
            0)
    }
    OnBeforeDestroy() {}
}
exports.SlidingBlocksSettlementView = SlidingBlocksSettlementView;
//# sourceMappingURL=SlidingBlocksSettlementView.js.map
