"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRoleSkinRewardSubView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityDescriptionTypeB_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeB"),
    ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList"),
    ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    ActivityRoleSkinRewardController_1 = require("./ActivityRoleSkinRewardController");
class ActivityRoleSkinRewardSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.R1g = !1, this.vef = !1, this.LNe = void 0, this.DNe = void 0, this.UNe =
            void 0, this.ANe = void 0, this._Vf = void 0, this.InitGridItem = () => {
                var i = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return i.ShowReceivedCallBack = () => this.vef, i
            }, this.L1g = () => {
                var i = this.GetRoleSkinConfig(),
                    t = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(i.MaleSkinId);
                t && (i = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(i.FemaleSkinId)) &&
                    ControllerHolder_1.ControllerHolder.SkinController
                    .OpenBuyRoleSkinPreviewDetailViewByActivityRoleSkinData([t, i], this.R1g)
            }, this.w1g = () => {
                var i = this.GetRoleSkinConfig(),
                    t = ActivityRoleSkinRewardController_1.ActivityRoleSkinRewardController.GetSkinRewardData()
                    .CheckTransitionCondition(i.Id);
                if (t)
                    if (0 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i.TargetQuestID))
                        ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(i
                            .DirectTrainActivityId);
                    else
                        for (const e of i.PathQuestArray) 2 === ModelManager_1.ModelManager.QuestNewModel
                            .GetQuestState(e) && UiManager_1.UiManager.OpenView("QuestView", e)
            }, this.P1g = () => {
                var i = this.GetRoleSkinConfig(),
                    t = Protocol_1.Aki.Protocol.jag.create();
                t.N6n = i.Id, Net_1.Net.Call(16770, t, i => {
                    i && i.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1
                        .ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(i.Q4n, 21250)
                })
            }, this.A1g = i => {
                1 === i && (this._Vf?.StopCurrentSequence(!1, !0), this._Vf.PlayLevelSequenceByName("Switch"),
                    this.R1g = !1, this.OnRefreshView())
            }, this.D1g = i => {
                1 === i && (this._Vf?.StopCurrentSequence(!1, !0), this._Vf.PlayLevelSequenceByName("Switch"),
                    this.R1g = !0, this.OnRefreshView())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIExtendToggle],
            [5, UE.UIExtendToggle],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIButtonComponent],
            [10, UE.UIText],
            [11, UE.UIText],
            [12, UE.UIText],
            [13, UE.UIText],
            [14, UE.UIText],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.L1g],
            [8, this.w1g],
            [9, this.P1g],
            [4, this.A1g],
            [5, this.D1g]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(15),
            i = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, await this.LNe
                .CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(16)),
            i = (this.DNe = new ActivityDescriptionTypeB_1.ActivityDescriptionTypeB, await this.DNe
                .CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(17)),
            i = (this.UNe = new ActivityRewardList_1.ActivityRewardList, await this.UNe
                .CreateThenShowByActorAsync(i.GetOwner()), this.UNe.InitGridLayout(this.InitGridItem), this
                .GetItem(18));
        this.ANe = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(this.ActivityBaseData), await this.ANe
            .CreateThenShowByActorAsync(i.GetOwner())
    }
    OnRefreshView() {
        var i = this.GetRoleSkinConfig();
        this.vef = ActivityRoleSkinRewardController_1.ActivityRoleSkinRewardController.GetSkinRewardData()
            .CheckRewarded(i.Id), this.jqe(), this.U1g(), this.Pqe(), this.zao(), this.BNe()
    }
    OnStart() {
        var i = this.ActivityBaseData.LocalConfig,
            [t, e] = (this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(this
                .ActivityBaseData.GetTitle()), this.LNe.SetSubTitleVisible(!StringUtils_1.StringUtils
                .IsEmpty(i?.DescTheme)), this.GetTimeVisibleAndRemainTime()),
            t = (this.LNe.SetTimeTextVisible(t), t && this.LNe.SetTimeTextByText(e), i?.DescTheme && this.LNe
                .SetSubTitleByTextId(i.DescTheme), this.DNe.SetContentByText(this.ActivityBaseData.GetTitle()),
                this.DNe.SetContentVisible(!StringUtils_1.StringUtils.IsEmpty(i?.Desc)), i?.Desc && this.DNe
                .SetContentByTextId(i.Desc), this.ANe.FunctionButton.SetFunction(this.P1g), ModelManager_1
                .ModelManager.PlayerInfoModel.GetPlayerGender());
        this.R1g = 0 === t, this._Vf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this
            .OnRefreshView()
    }
    OnBeforeDestroy() {
        this._Vf?.Clear(), this._Vf = void 0
    }
    jqe() {
        var i = this.ActivityBaseData.GetPreviewReward();
        i && 0 < i.length && this.UNe.RefreshItemLayout(i)
    }
    Pqe() {
        var i = this.GetRoleSkinConfig(),
            i = this.R1g ? i.FemaleSkinId : i.MaleSkinId,
            i = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(i),
            t = i.GetTitleName(),
            i = i.GetSubTitle();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), t), LguiUtil_1.LguiUtil.SetLocalTextNew(this
            .GetText(11), i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), t)
    }
    U1g() {
        this.GetItem(0)
            .SetUIActive(!this.R1g), this.GetItem(1)
            .SetUIActive(this.R1g), this.GetItem(2)
            ?.SetUIActive(!this.R1g), this.GetItem(3)
            ?.SetUIActive(this.R1g), this.GetExtendToggle(4)
            ?.SetToggleState(this.R1g ? 0 : 1), this.GetExtendToggle(5)
            ?.SetToggleState(this.R1g ? 1 : 0)
    }
    BNe() {
        var i = this.GetRoleSkinConfig(),
            i = ActivityRoleSkinRewardController_1.ActivityRoleSkinRewardController.GetSkinRewardData()
            .GetSkinRewardState(i.Id) === Protocol_1.Aki.Protocol.Xag.Proto_TaskComplete;
        this.ANe.FunctionButton.SetRedDotVisible(i)
    }
    zao() {
        var i = this.GetRoleSkinConfig(),
            i = ActivityRoleSkinRewardController_1.ActivityRoleSkinRewardController.GetSkinRewardData()
            .CheckTransitionCondition(i.Id),
            i = (this.GetButton(8)
                .RootUIComp.SetUIActive(i), this.GetButton(9)
                .RootUIComp.SetUIActive(!i), this.GetButton(9)
                .SetSelfInteractive(!this.vef), this.vef ? "RoverSkinEvent_Received" : "RoverSkinEvent_Receive"
                );
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), i), LguiUtil_1.LguiUtil.SetLocalTextNew(this
            .GetText(14), "RoverSkinEvent_Go")
    }
    GetRoleSkinConfig() {
        var i = ActivityRoleSkinRewardController_1.ActivityRoleSkinRewardController.ActivityId;
        return ConfigManager_1.ConfigManager.ActivityRoleSkinRewardConfig.GetActivityConfig(i)
    }
}
exports.ActivityRoleSkinRewardSubView = ActivityRoleSkinRewardSubView;
//# sourceMappingURL=ActivityRoleSkinRewardSubView.js.map
