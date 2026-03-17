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
        this.Wjf = new ActivityRegressRecommendItem, await this.Wjf?.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.Wjf.Refresh(MAIN_QUEST_ITEM_ID, !1, 0)
    }
    OnStart() {
        super.OnStart(), this.Qjf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.sGe)
    }
    OnBeforeShow() {
        super.OnBeforeShow();
        var i = ModelManager_1.ModelManager.ActivityRegressModel.GetRecommendDataList();
        this.Qjf.RefreshByData(i, void 0, !0)
    }
}
exports.ActivityRegressRecommendView = ActivityRegressRecommendView;
class ActivityRegressRecommendItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.H3e = void 0, this.Kjf = 0, this.aNe = 0, this.Xjf = 0, this.Yjf = 4, this.Ftl = "", this.jWt = () => {
            return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
        }, this.Wpa = () => {
            switch (this.Yjf) {
                case 1:
                    UiManager_1.UiManager.OpenView("QuestView", this.Xjf);
                    break;
                case 4:
                    ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController?.ExploreJump();
                    break;
                case 2:
                case 3:
                    this.d7t()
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
        this.Ftl = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime"), this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(9), this.jWt)
    }
    Refresh(i, e, t) {
        var s = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommend(i);
        if (s) switch (this.Kjf = i, this.Yjf = s.Type, this.aNe = s.JumpParam, this.Yjf) {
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
        var i, e, t = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommend(this.Kjf);
        t && (this.GetTexture(2).SetUIActive(!1), this.GetItem(5).SetUIActive(!1), e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_Regress_MainQuest"), this.SetSpriteByPath(e, this.GetSprite(1), !1, void 0, () => {
            this.GetSprite(1).SetUIActive(!0)
        }), e = ModelManager_1.ModelManager.ActivityRegressModel.GetCurrentMainLineQuest(), 0 === (this.Xjf = e) ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "Recall_Main_Task_Finish"), this.GetText(4).SetUIActive(!1), this.H3e?.GetRootUiItem()?.SetUIActive(!1), this.GetButton(11).RootUIComp.SetUIActive(!1), this.GetButton(12).RootUIComp.SetUIActive(!1), this.GetItem(13).SetUIActive(!1), this.GetItem(14).SetUIActive(!1)) : (this.GetItem(14).SetUIActive(!0), e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e), i = ModelManager_1.ModelManager.ActivityRegressModel.GetDropPreviewRewardItemListForPreview(e.RewardId), this.H3e?.RefreshByData(i), i = ConfigManager_1.ConfigManager.QuestNewConfig.GetChapterConfig(e.ChapterId), e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.ChapterName) ?? "", this.GetText(3).SetText(e), e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.ChapterNum), i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.SectionNum), this.GetText(4).SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalText(this.GetText(4), "QuestChapterText", e, i), e = !(1 !== this.Yjf || !t.JumpParam) && ModelManager_1.ModelManager.ActivityModel.IsActivityOpen(t.JumpParam), ModelManager_1.ModelManager.ActivityRegressModel.GetCurrentMainLineBranch() < ModelManager_1.ModelManager.ActivityRegressModel.LatestBranch && e ? (this.GetButton(11).RootUIComp.SetUIActive(!1), this.GetButton(12).RootUIComp.SetUIActive(!0)) : (this.GetButton(11).RootUIComp.SetUIActive(!0), this.GetButton(12).RootUIComp.SetUIActive(!1))))
    }
    e$f() {
        var i, e, t = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommend(this.Kjf);
        t && (i = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.aNe), this.GetSprite(1).SetUIActive(!1), this.i$f(i), this.GetItem(5).SetUIActive(!0), e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(i.EndShowTime, this.Ftl), this.GetText(8).SetColor(ActivityRegressDefine_1.regressYellowColor), this.GetText(8).SetText(e), this.r$f(i), e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgA"), this.SetSpriteByPath(e, this.GetSprite(6), !1), this.GetItem(13).SetUIActive(!1), this.GetButton(12).RootUIComp.SetUIActive(!1), this.GetButton(11).RootUIComp.SetUIActive(!0), this.o$f(i), this.GetText(4).SetUIActive(!1), e = ModelManager_1.ModelManager.ActivityRegressModel.GetDropPreviewRewardItemListForPreview(t.ShowReward), this.H3e?.RefreshByData(e))
    }
    i$f(e) {
        var t, e = e.LocalConfig.TabTexture;
        const s = this.GetTexture(2);
        if (s.SetUIActive(!1), e && 0 !== e.length) {
            let i = 0;
            2 <= e.length && (t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(), i = 0 === t ? 0 : 1), this.SetTextureByPath(e[i], s, void 0, () => {
                s.SetUIActive(!0)
            })
        }
    }
    r$f(i) {
        var e, i = i.LocalConfig;
        i && (e = this.GetSprite(7), 1 <= i.ShowActTypeIds.length ? (e.SetUIActive(!0), (i = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityTitleTags(i.ShowActTypeIds[0])) && (i = i.TogIcon, this.SetSpriteByPath(i, e, !1), e.SetColor(ActivityRegressDefine_1.regressYellowColor))) : e.SetUIActive(!1))
    }
    o$f(i) {
        i = i.LocalConfig;
        i && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i.Title)
    }
    t$f() {
        var i, e, t = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommend(this.Kjf);
        t && (i = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.aNe), this.GetSprite(1).SetUIActive(!1), this.i$f(i), this.GetItem(5).SetUIActive(!0), this.r$f(i), e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgA"), this.SetSpriteByPath(e, this.GetSprite(6), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "Regress_Recommend_Tag_NormalActivity"), this.GetButton(12).RootUIComp.SetUIActive(!1), e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.aNe)?.FinishShowState, this.GetItem(13).SetUIActive(e), this.GetButton(11).RootUIComp.SetUIActive(!e), this.o$f(i), this.GetText(4).SetUIActive(!1), e = ModelManager_1.ModelManager.ActivityRegressModel.GetDropPreviewRewardItemListForPreview(t.ShowReward), this.H3e?.RefreshByData(e))
    }
    Zjf() {
        var i, e, t, s = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommend(this.Kjf);
        s && (i = ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController?.GetFirstUnlockArea()) && (this.GetTexture(2).SetUIActive(!1), this.GetItem(5).SetUIActive(!1), t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_Regress_Area"), this.SetSpriteByPath(t, this.GetSprite(1), !1, void 0, () => {
            this.GetSprite(1).SetUIActive(!0)
        }), this.GetItem(5).SetUIActive(!0), t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_Regress_Tag_Area"), e = this.GetSprite(7), this.SetSpriteByPath(t, e, !1), e.SetColor(ActivityRegressDefine_1.regressBlueColor), t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgB"), this.SetSpriteByPath(t, this.GetSprite(6), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "Regress_Recommend_Tag_Area", (i.GetProgress() ?? 0) + "%"), this.GetText(8).SetColor(ActivityRegressDefine_1.regressBlueColor), this.GetButton(12).RootUIComp.SetUIActive(!1), e = i.IsReachMaxProgress, this.GetItem(13).SetUIActive(e), this.GetButton(11).RootUIComp.SetUIActive(!e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i.GetNameId()), this.GetText(4).SetUIActive(!1), t = ModelManager_1.ModelManager.ActivityRegressModel.GetDropPreviewRewardItemListForPreview(s.ShowReward), this.H3e?.RefreshByData(t, () => {
            for (const i of this.H3e.GetLayoutItemList()) i.SetBottomTextVisible(!1)
        }))
    }
    d7t() {
        ActivityRegressController_1.ActivityRegressController.RegressStartJumpToActivity(() => {
            ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(this.aNe)
        })
    }
}
//# sourceMappingURL=ActivityRegressRecommendView.js.map