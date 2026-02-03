"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonRewardView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiInteractLogReport_1 = require("../../../Ui/LogReport/UiInteractLogReport"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    ItemRewardController_1 = require("../ItemRewardController"),
    RewardItemList_1 = require("./RewardItemList"),
    RewardItemLoopList_1 = require("./RewardItemLoopList"),
    MAXROWCNT = 2;
class CommonRewardView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.$Tt = void 0, this.sOe = void 0, this.q9a = void 0, this.s$a = void 0, this.Awf = void 0, this.V0i = t => {
            var e = t.GetRewardInfo();
            1 === e.Type && "CommonRewardView" === e.ViewName && (this.UiViewSequence?.PlaySequencePurely("Start01", !0), this.$Tt = t, this.bYt()) && this.qYt()
        }, this.dSt = () => {
            var t = this.$Tt?.GetRewardInfo();
            t?.LeftBtnTextId && t?.RightBtnTextId || (UiInteractLogReport_1.UiInteractLogReport.ReportSpaceKeyInteract(10), UiManager_1.UiManager.CloseView("CommonRewardView"))
        }, this.BYt = t => {
            this.bYt() && this.qYt()
        }, this.tNe = () => {
            this.$Tt?.GetRewardInfo()?.LeftAction?.(), this.CloseMe()
        }, this.iNe = () => {
            this.$Tt?.GetRewardInfo()?.RightAction?.(), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIGridLayout]
        ], this.BtnBindInfo = [
            [0, this.dSt]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshRewardViewItemList, this.BYt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeChildView, this.dSt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshRewardView, this.V0i)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshRewardViewItemList, this.BYt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeChildView, this.dSt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshRewardView, this.V0i)
    }
    async OnBeforeStartAsync() {
        var t = this.GetItem(3),
            t = (this.sOe = new RewardItemList_1.RewardItemList, await this.sOe.CreateThenShowByActorAsync(t.GetOwner(), t), this.q9a = new ButtonItem_1.ButtonItem(this.GetItem(5)), this.s$a = new ButtonItem_1.ButtonItem(this.GetItem(6)), this.q9a?.SetFunction(this.tNe), this.s$a?.SetFunction(this.iNe), this.GetItem(7));
        this.Awf = new RewardItemLoopList_1.RewardItemLoopList, await this.Awf.CreateByActorAsync(t.GetOwner(), t)
    }
    OnStart() {
        var t = this.OpenParam,
            t = (this.bl(t), t.GetRewardInfo().AudioId);
        ItemRewardController_1.ItemRewardController.PlayAudio(t)
    }
    OnAfterPlayStartSequence() {
        this.UiViewSequence.PlaySequence("Switch")
    }
    OnAfterShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnShowRewardView)
    }
    OnBeforePlayCloseSequence() {
        this.UiViewSequence.StopSequenceByKey("Switch")
    }
    OnBeforeDestroy() {
        this.Awf = void 0, this.sOe = void 0;
        var t = this.$Tt.GetRewardInfo().OnCloseCallback;
        t && t(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCloseRewardView), ModelManager_1.ModelManager.ItemRewardModel.ClearCurrentRewardData()
    }
    bl(t) {
        this.$Tt = t, this.GYt() && this.mGe(), this.NYt() && this.OYt(), this.bYt() && this.qYt(), this.ZGe(t)
    }
    GYt() {
        var t = this.$Tt.GetRewardInfo().Title,
            t = !StringUtils_1.StringUtils.IsEmpty(t);
        return this.GetItem(2).SetUIActive(t), t
    }
    mGe() {
        var t, e = this.$Tt.GetRewardInfo().Title;
        StringUtils_1.StringUtils.IsEmpty(e) || (t = this.GetText(1), LguiUtil_1.LguiUtil.SetLocalTextNew(t, e))
    }
    NYt() {
        var t = this.$Tt.GetRewardInfo(),
            e = t.ContinueText,
            e = !StringUtils_1.StringUtils.IsEmpty(e) && void 0 === t.LeftBtnTextId && void 0 === t.RightBtnTextId;
        return this.GetItem(4).SetUIActive(e), e
    }
    OYt() {
        var t, e = this.$Tt.GetRewardInfo().ContinueText;
        StringUtils_1.StringUtils.IsEmpty(e) || (t = this.GetText(4), LguiUtil_1.LguiUtil.SetLocalTextNew(t, e))
    }
    bYt() {
        var t = this.$Tt.GetRewardInfo().IsItemVisible,
            e = this.$Tt.GetItemList(),
            t = t && void 0 !== e && 0 < e?.length;
        return this.sOe.GetActive() !== t && this.sOe.SetActive(t), t
    }
    Dwf() {
        var t = this.GetGridLayout(8).GetCellSize().X,
            e = this.GetGridLayout(8).RootUIComp;
        return Math.floor(e.GetWidth() / t) * MAXROWCNT
    }
    qYt() {
        this.$Tt && this.sOe && this.Awf && (this.$Tt.GetItemList().length < this.Dwf() ? (this.sOe.Show(), this.Awf.Hide(), this.sOe) : (this.sOe.Hide(), this.Awf.Show(), this.Awf)).Refresh(this.$Tt.GetItemList(), this.$Tt.GetRewardInfo().TipsCanSkip)
    }
    ZGe(t) {
        t = t.GetRewardInfo();
        t?.LeftBtnTextId ? (this.q9a?.SetShowText(t.LeftBtnTextId), this.q9a?.SetUiActive(!0)) : this.q9a?.SetUiActive(!1), t?.RightBtnTextId ? (this.s$a?.SetShowText(t.RightBtnTextId), this.s$a?.SetUiActive(!0)) : this.s$a?.SetUiActive(!1), this.GetText(4)?.SetUIActive(void 0 !== t.LeftBtnTextId || void 0 !== t.RightBtnTextId)
    }
}
exports.CommonRewardView = CommonRewardView;
//# sourceMappingURL=CommonRewardView.js.map