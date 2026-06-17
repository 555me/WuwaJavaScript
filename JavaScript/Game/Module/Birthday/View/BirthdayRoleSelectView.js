"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BirthdayRoleSelectView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    RoleInfoById_1 = require("../../../../Core/Define/ConfigQuery/RoleInfoById"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    BirthdayDefine_1 = require("../BirthdayDefine"),
    BirthdayRoleHeadItem_1 = require("./BirthdayRoleHeadItem");
class BirthdayRoleSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.jI1 = void 0, this.HI1 = void 0, this.DI1 = 0, this.fL1 = 0, this.Bqe =
    () => {
            var e = new BirthdayRoleHeadItem_1.BirthdayRoleHeadItem;
            return e.OnToggleClickCallBack = this.$I1, e
        }, this.$I1 = (e, i) => {
            this.HI1 === i ? (this.HI1 = void 0, this.Sfi(), this.jI1.DeselectCurrentGridProxy()) : (this
                .HI1 = i, this.Sfi(), this.jI1.SelectGridProxy(e))
        }, this.WI1 = () => {
            this.HI1 ? 2 === this.fL1 ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnBirthRoleChange, this.HI1), this.CloseMe()) : UiManager_1.UiManager.OpenView(
                "BirthdaySelectConfirmView", new BirthdayDefine_1.BirthdayInfo(this.fL1, this.DI1, this
                    .HI1)) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                "BirthdayUnSelectedRole")
        }, this.lyt = () => {
            this.CloseMe()
        }
    }
    GetExtraResourceId(e) {
        return e ? ModelManager_1.ModelManager.BirthdayModel.GetRoleSelectViewResource(e.Year) : ""
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIText],
            [6, UE.UIButtonComponent],
            [5, UE.UIText]
        ], this.BtnBindInfo = [
            [3, this.WI1],
            [6, this.lyt]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            e = (this.fL1 = e.TriggerType, this.DI1 = e.Year, this.HI1 = e.RoleId, this.jI1 =
                new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this.GetItem(2)
                    .GetOwner(), this.Bqe), ModelManager_1.ModelManager.BirthdayModel.GetRoleIdList()),
            e = (await this.jI1.RefreshByDataAsync(e, !1, !0), this.HI1 && (e = e.indexOf(this.HI1), this.jI1
                    .SelectGridProxy(e), this.jI1.ScrollToGridIndex(e)), ModelManager_1.ModelManager
                .BirthdayModel.GetBirthdayDate(this.DI1));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "BirthdaySelectedTip", this.DI1, e.getMonth() + 1,
                e.getDate()), this.Sfi(), 2 === this.fL1 ? this.GetButton(6)
            .RootUIComp.SetUIActive(!0) : this.GetButton(6)
            .RootUIComp.SetUIActive(!1)
    }
    OnStart() {
        2 === this.fL1 && (this.UiViewSequence.StartSequenceName = "ShowView")
    }
    Sfi() {
        let e = "";
        this.HI1 && (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(RoleInfoById_1.configRoleInfoById
            .GetConfig(this.HI1)
            .Name)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "BirthdaySelected_Invite", e)
    }
}
exports.BirthdayRoleSelectView = BirthdayRoleSelectView;
//# sourceMappingURL=BirthdayRoleSelectView.js.map
