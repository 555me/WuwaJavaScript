"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorParkourMainView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    MotorParkourLevelItem_1 = require("./Item/MotorParkourLevelItem"),
    MotorParkourRankItem_1 = require("./Item/MotorParkourRankItem");
class MotorParkourMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.lbf = void 0, this._bf = void 0, this.sbf = void 0, this
            .lqe = void 0, this.Og = i => {
                this.lbf = i, this._bf.SelectGridProxy(this._bf.GetScrollItemByKey(i.Id)
                    ?.GridIndex);
                var e = this.GetTexture(8),
                    e = (this.SetTextureByPath(i.RaceTrackTexture, e), e?.SetUIRelativeRotation(new UE.Rotator(
                            0, i.RouteTextureRotation, 0)), this.sbf.RefreshByData(i.HistoryRankList, void 0, !
                            0), this.GetItem(14)
                        ?.SetUIActive(0 !== i.BestRecordTime), TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(i
                            .BestRecordTime * TimeUtil_1.TimeUtil.Millisecond));
                this.GetText(12)
                    ?.SetText(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), i.RouteName)
            }, this.GZt = i => {
                var e;
                if (!i.IsUnLock) return i.IsReachUnlockTime() ? void ScrollingTipsController_1
                    .ScrollingTipsController.ShowTipsByTextId("MotorParkour_GuideText_1") : (e =
                        MultiTextLang_1.configMultiTextLang.GetLocalTextNew("GuideTips_96101_Content"), e =
                        ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(i.UnlockTime, e),
                        void ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(e));
                this.Og(i), this.PlaySequence("Switch")
            }, this.c71 = () => {
                var i = new MotorParkourLevelItem_1.MotorParkourLevelItem;
                return i.OnToggleCallback = this.GZt, i
            }, this.Nn1 = () => {
                return new MotorParkourRankItem_1.MotorParkourRankItem
            }, this.g6e = () => {
                var i = this.CNe.GetSelectedLevelDataInRewardView(),
                    i = {
                        ActivityData: this.CNe,
                        SelectLevelData: i
                    };
                UiManager_1.UiManager.OpenView("MotorParkourRewardView", i)
            }, this.dxl = () => {
                ModelManager_1.ModelManager.GameModeModel.IsMulti ? ScrollingTipsController_1
                    .ScrollingTipsController.ShowTipsByTextId("ErrorCode_600064_Text") :
                    ActivityControllerHolder_1.ActivityControllerHolder.MotorParkourController
                    .EnterMotorParkourDungeonDirectly(this.lbf.Id)
            }, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UITexture],
            [10, UE.UIVerticalLayout],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UIButtonComponent],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UITexture]
        ], this.BtnBindInfo = [
            [4, this.g6e],
            [13, this.dxl]
        ]
    }
    async OnBeforeStartAsync() {
        ActivityControllerHolder_1.ActivityControllerHolder.MotorParkourController
            .IsNeedShowMotorParkourMainView = !1, this.CNe = this.OpenParam, this._bf =
            new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this.c71,
                void 0, !0), this.sbf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(10), this.Nn1);
        var i = [],
            e = this.GetItem(1),
            e = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe.SetCloseCallBack(this.AMo), i
                .push(this.lqe.CreateThenShowByActorAsync(e.GetOwner())), this.CNe.GetLevelDataList());
        i.push(this._bf.RefreshByDataAsync(e, !0)), await Promise.all(i), this.lbf = this.CNe
            .GetSelectedLevelData()
    }
    OnBeforeShow() {
        this._bf.RefreshByData(this.CNe.GetLevelDataList(), () => {
            this.Og(this.lbf), this._bf.LateScrollTo(this._bf.GetItemByKey(this.lbf.Id))
        }, !0);
        var i = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
            e = i ? "T_LevelSelectBgFemale" : "T_LevelSelectBgMale",
            e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e),
            e = (this.SetTextureByPath(e, this.GetTexture(0)), i ? "T_RoleFemale" : "T_RoleMale"),
            i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.SetTextureByPath(i, this.GetTexture(16)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
                "MotorParkour_RewardProgress_1", this.CNe.GetFinishedTaskNum(), this.CNe.GetAllTaskNum()), this
            .GetItem(15)
            ?.SetUIActive(this.CNe.RewardHasRedDot())
    }
    OnTick(i) {
        var e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime"),
            e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.CNe.EndShowTime, e);
        this.GetText(6)
            ?.SetText(e)
    }
}
exports.MotorParkourMainView = MotorParkourMainView;
//# sourceMappingURL=MotorParkourMainView.js.map
