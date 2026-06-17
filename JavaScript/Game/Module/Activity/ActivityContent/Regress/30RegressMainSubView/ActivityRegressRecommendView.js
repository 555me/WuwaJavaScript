"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRegressRecommendView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivityRegressController_1 = require("../ActivityRegressController"),
    ActivityRegressDefine_1 = require("../ActivityRegressDefine"),
    ActivityRegressMainSubViewBase_1 = require("../Base/ActivityRegressMainSubViewBase"),
    ActivityRegressHelper_1 = require("../Misc/ActivityRegressHelper"),
    MAIN_QUEST_ITEM_ID = 1;
class ActivityRegressRecommendView extends ActivityRegressMainSubViewBase_1.ActivityRegressMainSubViewBase {
    constructor() {
        super(...arguments), this.Wjf = void 0, this.Qjf = void 0, this.sGe = () => {
            return new ActivityRegressRecommendItem
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout]
        ]
    }
    async OnBeforeStartAsync() {
        this.Wjf = new ActivityRegressRecommendItem, await this.Wjf?.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner()), this.Wjf.Refresh(MAIN_QUEST_ITEM_ID, !1, 0)
    }
    OnStart() {
        super.OnStart(), this.Qjf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.sGe)
    }
    OnBeforeShow() {
        super.OnBeforeShow();
        var e = ModelManager_1.ModelManager.ActivityRegressModel.GetRecommendDataList();
        this.Qjf.RefreshByData(e, void 0, !0)
    }
}
exports.ActivityRegressRecommendView = ActivityRegressRecommendView;
class ActivityRegressRecommendItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.H3e = void 0, this.Kjf = 0, this.aNe = 0, this.Xjf = 0, this.Yjf = 4, this
            .Ftl = "", this.jWt = () => {
                return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
            }, this.Wpa = () => {
                switch (this.Yjf) {
                    case 1:
                        ActivityRegressHelper_1.ActivityRegressHelper.ReportRecallLog1024New(6, this.Xjf),
                            UiManager_1.UiManager.OpenView("QuestView", this.Xjf);
                        break;
                    case 4:
                        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController
                            ?.GetFirstUnlockArea();
                        ActivityRegressHelper_1.ActivityRegressHelper.ReportRecallLog1024New(6, e?.AreaId),
                            ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController
                            ?.ExploreJump();
                        break;
                    case 2:
                    case 3:
                        ActivityRegressHelper_1.ActivityRegressHelper.ReportRecallLog1024New(6, this.aNe), this
                            .d7t()
                }
            }, this.zjf = () => {
                this.d7t()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UISprite],
            [8, UE.UIText],
            [9, UE.UIHorizontalLayout],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UIItem]
        ], this.BtnBindInfo = [
            [11, this.Wpa],
            [12, this.zjf]
        ]
    }
    OnStart() {
        this.Ftl = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime"), this.H3e =
            new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(9), this.jWt)
    }
    Refresh(e, i, t) {
        var s = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommend(e);
        if (s) switch (this.Kjf = e, this.Yjf = s.Type, this.aNe = s.JumpParam, this.Yjf) {
            case 1:
                this.Jjf();
                break;
            case 4:
                this.Zjf();
                break;
            case 2:
                this.e$f();
                break;
            case 3:
                this.t$f()
        }
    }
    Jjf() {
        var e, i, t = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommend(this.Kjf);
        t && (this.GetTexture(2)
            .SetUIActive(!1), this.GetItem(5)
            .SetUIActive(!1), i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                "SP_Regress_MainQuest"), this.SetSpriteByPath(i, this.GetSprite(1), !1, void 0, () => {
                this.GetSprite(1)
                    .SetUIActive(!0)
            }), i = ModelManager_1.ModelManager.ActivityRegressModel.GetCurrentMainLineQuest(), 0 === (this
                .Xjf = i) ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3),
                "Recall_Main_Task_Finish"), this.GetText(4)
                .SetUIActive(!1), this.H3e?.GetRootUiItem()
                ?.SetUIActive(!1), this.GetButton(11)
                .RootUIComp.SetUIActive(!1), this.GetButton(12)
                .RootUIComp.SetUIActive(!1), this.GetItem(13)
                .SetUIActive(!1), this.GetItem(14)
                .SetUIActive(!1)) : (this.GetItem(14)
                .SetUIActive(!0), i = ModelManager_1.ModelManager.QuestNewModel.GetQuest(i), e =
                ModelManager_1.ModelManager.ActivityRegressModel.GetDropPreviewRewardItemListForPreview(i
                    .RewardId), this.H3e?.RefreshByData(e), e = ConfigManager_1.ConfigManager.QuestNewConfig
                .GetChapterConfig(i.ChapterId), i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e
                    .ChapterName) ?? "", this.GetText(3)
                .SetText(i), i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.ChapterNum), e =
                MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.SectionNum), this.GetText(4)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalText(this.GetText(4), "QuestChapterText", i,
                    e), i = !(1 !== this.Yjf || !t.JumpParam) && ModelManager_1.ModelManager.ActivityModel
                .IsActivityOpen(t.JumpParam), ModelManager_1.ModelManager.ActivityRegressModel
                .GetCurrentMainLineBranch() < ModelManager_1.ModelManager.ActivityRegressModel
                .LatestBranch && i ? (this.GetButton(11)
                    .RootUIComp.SetUIActive(!1), this.GetButton(12)
                    .RootUIComp.SetUIActive(!0)) : (this.GetButton(11)
                    .RootUIComp.SetUIActive(!0), this.GetButton(12)
                    .RootUIComp.SetUIActive(!1))))
    }
    e$f() {
        var e, i, t = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommend(this.Kjf);
        t && (e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.aNe), this.GetSprite(1)
            .SetUIActive(!1), this.i$f(e), this.GetItem(5)
            .SetUIActive(!0), i = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(e.EndShowTime,
                this.Ftl), this.GetText(8)
            .SetColor(ActivityRegressDefine_1.regressYellowColor), this.GetText(8)
            .SetText(i), this.r$f(e), i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                "SP_OverViewBgA"), this.SetSpriteByPath(i, this.GetSprite(6), !1), this.GetItem(13)
            .SetUIActive(!1), this.GetButton(12)
            .RootUIComp.SetUIActive(!1), this.GetButton(11)
            .RootUIComp.SetUIActive(!0), this.o$f(e), this.GetText(4)
            .SetUIActive(!1), i = ModelManager_1.ModelManager.ActivityRegressModel
            .GetDropPreviewRewardItemListForPreview(t.ShowReward), this.H3e?.RefreshByData(i))
    }
    i$f(i) {
        var t, i = i.LocalConfig.TabTexture;
        const s = this.GetTexture(2);
        if (s.SetUIActive(!1), i && 0 !== i.length) {
            let e = 0;
            2 <= i.length && (t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(), e = 0 === t ?
                0 : 1), this.SetTextureByPath(i[e], s, void 0, () => {
                s.SetUIActive(!0)
            })
        }
    }
    r$f(e) {
        var i, e = e.LocalConfig;
        e && (i = this.GetSprite(7), 1 <= e.ShowActTypeIds.length ? (i.SetUIActive(!0), (e = ConfigManager_1
            .ConfigManager.ActivityConfig.GetActivityTitleTags(e.ShowActTypeIds[0])) && (e = e
            .TogIcon, this.SetSpriteByPath(e, i, !1), i.SetColor(ActivityRegressDefine_1
                .regressYellowColor))) : i.SetUIActive(!1))
    }
    o$f(e) {
        e = e.LocalConfig;
        e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.Title)
    }
    t$f() {
        var e, i, t = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommend(this.Kjf);
        t && (e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.aNe), this.GetSprite(1)
            .SetUIActive(!1), this.i$f(e), this.GetItem(5)
            .SetUIActive(!0), this.r$f(e), i = ConfigManager_1.ConfigManager.UiResourceConfig
            .GetResourcePath("SP_OverViewBgA"), this.SetSpriteByPath(i, this.GetSprite(6), !1), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(8), "Regress_Recommend_Tag_NormalActivity"), this
            .GetButton(12)
            .RootUIComp.SetUIActive(!1), i = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this
                .aNe)
            ?.FinishShowState, this.GetItem(13)
            .SetUIActive(i), this.GetButton(11)
            .RootUIComp.SetUIActive(!i), this.o$f(e), this.GetText(4)
            .SetUIActive(!1), i = ModelManager_1.ModelManager.ActivityRegressModel
            .GetDropPreviewRewardItemListForPreview(t.ShowReward), this.H3e?.RefreshByData(i))
    }
    Zjf() {
        var e, i, t, s = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommend(this.Kjf);
        s && (e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController
            ?.GetFirstUnlockArea()) && (this.GetTexture(2)
            .SetUIActive(!1), this.GetItem(5)
            .SetUIActive(!1), t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                "SP_Regress_Area"), this.SetSpriteByPath(t, this.GetSprite(1), !1, void 0, () => {
                this.GetSprite(1)
                    .SetUIActive(!0)
            }), this.GetItem(5)
            .SetUIActive(!0), t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                "SP_Regress_Tag_Area"), i = this.GetSprite(7), this.SetSpriteByPath(t, i, !1), i.SetColor(
                ActivityRegressDefine_1.regressBlueColor), t = ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath("SP_OverViewBgB"), this.SetSpriteByPath(t, this.GetSprite(6),
                !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "Regress_Recommend_Tag_Area", (e
                .GetProgress() ?? 0) + "%"), this.GetText(8)
            .SetColor(ActivityRegressDefine_1.regressBlueColor), this.GetButton(12)
            .RootUIComp.SetUIActive(!1), i = e.IsReachMaxProgress, this.GetItem(13)
            .SetUIActive(i), this.GetButton(11)
            .RootUIComp.SetUIActive(!i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e
        .GetNameId()), this.GetText(4)
            .SetUIActive(!1), t = ModelManager_1.ModelManager.ActivityRegressModel
            .GetDropPreviewRewardItemListForPreview(s.ShowReward), this.H3e?.RefreshByData(t, () => {
                for (const e of this.H3e.GetLayoutItemList()) e.SetBottomTextVisible(!1)
            }))
    }
    d7t() {
        ActivityRegressController_1.ActivityRegressController.RegressStartJumpToActivity(() => {
            ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(this.aNe)
        })
    }
}
//# sourceMappingURL=ActivityRegressRecommendView.js.map
