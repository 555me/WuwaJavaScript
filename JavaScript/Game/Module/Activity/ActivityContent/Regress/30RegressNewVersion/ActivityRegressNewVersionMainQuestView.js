"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRegressNewVersionMainQuestView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityRegressController_1 = require("../ActivityRegressController"),
    ActivityRegressMainSubViewBase_1 = require("../Base/ActivityRegressMainSubViewBase");
class ActivityRegressNewVersionMainQuestView extends ActivityRegressMainSubViewBase_1.ActivityRegressMainSubViewBase {
    constructor() {
        super(...arguments), this.bOe = void 0, this.n$f = !1, this.s$f = 0, this.a$f = 0, this.wqo = () => {
            return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
        }, this.h$f = () => {
            this.s$f && UiManager_1.UiManager.OpenView("QuestView", this.s$f)
        }, this.l$f = () => {
            this.a$f && ActivityRegressController_1.ActivityRegressController.RegressStartJumpToActivity(
            () => {
                    ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(this.a$f)
                })
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIText],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UITexture]
        ], this.BtnBindInfo = [
            [5, this.h$f],
            [6, this.l$f]
        ]
    }
    OnStart() {
        super.OnStart();
        var e, i, t = ModelManager_1.ModelManager.ActivityRegressModel.GetLatestRegressBase();
        t && (e = ModelManager_1.ModelManager.ActivityRegressModel.GetCurrentMainLineQuest(), this.n$f = 0 ===
            e, this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(
                3), this.wqo), i = ModelManager_1.ModelManager.ActivityRegressModel
            .GetDropPreviewRewardItemListForPreview(t.RewardPreview), this.bOe.RefreshByData(i), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(0), t.Title), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(1), t.SubTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t
                .Description), i = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(), this
            .SetTextureByPath(1 === i ? t.BgPath : t.BgPathF, this.GetTexture(9)), this.n$f ? (LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(4), "Recall_Main_Task_Finish"), this.GetButton(5)
                .RootUIComp.SetUIActive(!1), this.GetButton(6)
                .RootUIComp.SetUIActive(!1), this.GetItem(8)
                .SetUIActive(!0)) : (this.a$f = t.TargetActivityId, i = !!this.a$f && ModelManager_1
                .ModelManager.ActivityModel.IsActivityOpen(t.TargetActivityId), ModelManager_1.ModelManager
                .ActivityRegressModel.GetCurrentMainLineBranch() < ModelManager_1.ModelManager
                .ActivityRegressModel.LatestBranch && i ? (this.GetButton(5)
                    .RootUIComp.SetUIActive(!1), this.GetButton(6)
                    .RootUIComp.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t
                        .JumpBtnDes)) : (this.GetButton(5)
                    .RootUIComp.SetUIActive(!0), this.GetButton(6)
                    .RootUIComp.SetUIActive(!1)), this.s$f = e, this.GetItem(8)
                .SetUIActive(!1), i = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e), t =
                ConfigManager_1.ConfigManager.QuestNewConfig.GetChapterConfig(i.ChapterId), e =
                MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.ChapterNum), i = MultiTextLang_1
                .configMultiTextLang.GetLocalTextNew(t.SectionNum), LguiUtil_1.LguiUtil.SetLocalText(this
                    .GetText(4), "QuestChapterText", e, i)))
    }
}
exports.ActivityRegressNewVersionMainQuestView = ActivityRegressNewVersionMainQuestView;
//# sourceMappingURL=ActivityRegressNewVersionMainQuestView.js.map
