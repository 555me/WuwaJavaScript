"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityFlagChallengeSubView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FlagChallengeActivityRewardEntranceItem_1 = require(
        "../../../FlagChallenge/View/FlagChallengeActivityRewardEntranceItem"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo"),
    RecommendQuestTipsSubPanel_1 = require("../DirectTrain/SubView/RecommendQuestTipsSubPanel");
class ActivityFlagChallengeSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.t4f = void 0, this.isC = void 0, this.rsC = void 0, this.i0C = "", this.osC =
            () => {
                ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityContentView(this
                    .ActivityBaseData)
            }, this.KSC = () => {
                this.asC(), this.GOl()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIArtText],
            [8, UE.UIItem],
            [9, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.ActivityBaseData.Id;
        this.t4f = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.t4f.SetData(this
                .ActivityBaseData), this.t4f.SetClickFunc(this.osC), await this.t4f.CreateThenShowByActorAsync(
                this.GetItem(0)
                .GetOwner()), this.t4f.SetBtnText("Morale_32_Activity_EnterButt"), this.isC =
            new FlagChallengeActivityRewardEntranceItem_1.FlagChallengeActivityRewardEntranceItem(e), await this
            .isC.CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner()), this.rsC = new RecommendQuestTipsSubPanel_1.RecommendQuestTipsSubPanel, await this
            .rsC.CreateByActorAsync(this.GetItem(5)
                .GetOwner()), this.rsC.SetTipsTxtByTextId("Morale_32_Activity_NewLevelv"), this.rsC
            .SetBtnActive(!1), this.GetItem(4)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!1), this.i0C = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "ActivityRemainingTime")
    }
    OnRefreshView() {
        this.GetText(2)
            .ShowTextNew("Morale_32_Activity_DifficultTip"), this.nsC(), this.ssC(), this.asC(), this.VG_(),
            this.GOl()
    }
    OnTimer(e) {
        this.VG_()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFlagChallengeLevelNewlyUnlock, this.KSC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFlagChallengeLevelNewlyUnlock, this.KSC)
    }
    ssC() {
        var e = this.ActivityBaseData.Id,
            t = ModelManager_1.ModelManager.FlagChallengeModel.GetFixedLevel(e),
            t = (this.GetArtText(7)
                .SetText(t.toString()), ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(e)),
            e = ModelManager_1.ModelManager.FlagChallengeModel.GetRecommendLevel(e),
            t = t.GetLevelData(e)
            .LevelConfig;
        this.GetText(6)
            .ShowTextNew(t.Name)
    }
    nsC() {
        var e, t = this.t4f.GetFunctional();
        this.ActivityBaseData.IsUnLock() ? (e = this.ActivityBaseData.GetPreGuideQuestFinishState(), t
            ?.SetPanelConditionVisible(!1), e ? this.t4f.SetBtnText("Morale_32_Activity_EnterButt") : (this
                .t4f.SetBtnText("Morale_title_36"), e = this.ActivityBaseData.GetPreShowGuideQuestName(), t
                ?.FunctionButton?.SetUiActive(!0), t?.SetPanelConditionVisible(!0), t?.SetLockSpriteVisible(
                    !1), t?.SetLockConditionButtonVisible(!1), t?.SetLockTextByTextId("Morale_title_35", e))
            ) : (t.FunctionButton?.SetUiActive(!1), t.SetPerformanceConditionLock(this.ActivityBaseData
            .ConditionGroupId, this.ActivityBaseData.Id))
    }
    asC() {
        var e = this.hsC();
        this.rsC.SetActive(e)
    }
    hsC() {
        var e = this.ActivityBaseData;
        return !!e.IsUnLock() && !!e.GetPreGuideQuestFinishState() && ModelManager_1.ModelManager
            .FlagChallengeModel.GetFlagChallengeData(e.Id)
            .HasLevelNewlyUnlocked()
    }
    VG_() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.ActivityBaseData.EndShowTime,
            this.i0C);
        this.GetText(9)
            ?.SetText(e)
    }
    GOl() {
        (this.t4f?.GetFunctional())
        ?.SetFunctionRedDotVisible(this.hsC())
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return "Chaqi_ConfirmBtn" === e[0] && (e = this.t4f.GetFunctionalButtonItem()) ? [e, e] : void 0
    }
}
exports.ActivityFlagChallengeSubView = ActivityFlagChallengeSubView;
//# sourceMappingURL=ActivityFlagChallengeSubView.js.map
