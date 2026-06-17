"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EncircleRecordItem = exports.EncircleResultView = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    RewardItemList_1 = require("../../../../ItemReward/View/RewardItemList"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityCorniceMeetingSettleView_1 = require("../../CorniceMeeting/ActivityCorniceMeetingSettleView"),
    EncirclePlayLevelController_1 = require("../EncirclePlayLevelController"),
    SUCCESS_OUTLINE_COLOR = "C48B29FF",
    FAIL_OUTLINE_COLOR = "B33100FF",
    FAIL_TEXT_COLOR = "F08086FF",
    SUCCESS_TEXT_COLOR = "f2efd5";
class EncircleResultView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ButtonMap = void 0, this.sOe = void 0, this.Wbg = void 0, this.$Tt = void 0,
            this.cbf = () => {
                UiManager_1.UiManager.CloseView("EncircleResultView"), EncirclePlayLevelController_1
                    .EncirclePlayLevelController.GetInstance()
                    .ResetEncircle()
            }, this.dbf = () => {
                UiManager_1.UiManager.CloseView("EncircleResultView"), UiManager_1.UiManager.CloseView(
                    "EncirclePlayView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.$Tt = this.OpenParam, this.ButtonMap = new Map;
        var e = [],
            i = (e.push(this.ZFe()), this.GetItem(3));
        this.sOe = new RewardItemList_1.RewardItemList, this.Wbg = new EncircleRecordItem, e.push(this.Wbg
            .CreateThenShowByResourceIdAsync("UiItem_ResultRecordEncircle", i)), e.push(this.sOe
            .CreateThenShowByResourceIdAsync("Uiitem_TipsItem", i)), await Promise.all(e)
    }
    OnBeforeShow() {
        this.RefreshTitle(), this.KGt(), this.Dyn()
    }
    Dyn() {
        this.$Tt && this.Wbg?.Refresh(this.$Tt.GetRewardInfo())
    }
    KGt() {
        this.$Tt && this.sOe && (this.$Tt.GetRewardInfo()
            .IsSuccess && this.$Tt.GetRewardInfo()
            .CommonItems ? (this.sOe.SetUiActive(!0), this.sOe.Refresh(this.$Tt.GetRewardInfo()
                .CommonItems)) : this.sOe.SetUiActive(!1))
    }
    RefreshTitle() {
        var e, i, t;
        void 0 !== this.$Tt && (e = this.GetText(1), i = this.GetTexture(2), t = e.GetOwner()
            .GetComponentByClass(UE.UIEffectOutline.StaticClass()), this.$It() ? (LguiUtil_1.LguiUtil
                .SetLocalTextNew(e, "CorniceMeetingSettleSuccess"), e.outlineColor = UE.Color.FromHex(
                    SUCCESS_OUTLINE_COLOR), i.SetColor(UE.Color.FromHex("8C754D7F")), t.SetOutlineColor(UE
                    .Color.FromHex(SUCCESS_OUTLINE_COLOR)), e.SetColor(UE.Color.FromHex(
                SUCCESS_TEXT_COLOR)), this.PlaySequence("Success")) : (LguiUtil_1.LguiUtil.SetLocalTextNew(
                    e, "GenericPromptTypes_4_GeneralText"), i.SetColor(UE.Color.FromHex("6e363f")), e
                .SetColor(UE.Color.FromHex(FAIL_TEXT_COLOR)), e.outlineColor = UE.Color.FromHex(
                    FAIL_OUTLINE_COLOR), t.SetOutlineColor(UE.Color.FromHex(FAIL_OUTLINE_COLOR)), this
                .PlaySequence("Fail")))
    }
    $It() {
        return !!this.$Tt && this.$Tt.GetRewardInfo()
            .IsSuccess
    }
    async ZFe() {
        this.GetItem(5)
            ?.SetUIActive(!1);
        var e = [],
            i = this.i3e(this.GetItem(5), 0, this.dbf),
            i = (e.push(i), this.$It() || (i = this.i3e(this.GetItem(5), 1, this.cbf), e.push(i)), await Promise
                .all(e), this.ButtonMap?.get(0)),
            e = this.ButtonMap?.get(1);
        i?.SetBtnText("Leave"), e?.SetBtnText("ChallengeAgain")
    }
    async i3e(e, i, t) {
        var s = this.GetItem(5),
            r = this.GetItem(4),
            s = LguiUtil_1.LguiUtil.DuplicateActor(s.GetOwner(), r),
            r = new ActivityCorniceMeetingSettleView_1.ActivityCorniceMeetingButton;
        this.ButtonMap.set(i, r), await r.InitializeAsync(s, t), r.SetActive(!0)
    }
}
exports.EncircleResultView = EncircleResultView;
const RECORD_TEXT_ID = "Encircle_FewestSteps",
    CURRENT_TEXT_ID = "Encircle_CurrentSteps";
class EncircleRecordItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    OnStart() {}
    Refresh(e) {
        this.GetItem(0)
            ?.SetUIActive(!1);
        let i = CURRENT_TEXT_ID;
        e.IsSuccess && e.Score && (!e.RecordScore || e.Score < e.RecordScore) && (this.GetItem(0)
            ?.SetUIActive(!0), i = RECORD_TEXT_ID), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2),
            i, e.Score)
    }
}
exports.EncircleRecordItem = EncircleRecordItem;
//# sourceMappingURL=EncircleResultView.js.map
