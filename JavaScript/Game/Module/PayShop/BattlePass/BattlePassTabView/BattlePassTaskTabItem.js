"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattlePassTaskTabItem = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class BattlePassTaskTabItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ScrollViewDelegate = void 0, this.GridIndex = 0, this.DisplayIndex = 0, this
            .l4e = "", this.SelectedCallBack = void 0, this.OnCanExecuteChange = void 0, this.Lke = () => this
            .OnCanExecuteChange?.(this.GridIndex) ?? !0, this.Bke = e => {
                1 === e && this.SelectedCallBack?.(this.GridIndex)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIText],
            [0, UE.UIText],
            [2, UE.UIExtendToggle],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.Bke]
        ]
    }
    OnStart() {
        this.GetExtendToggle(2)
            .CanExecuteChange.Bind(this.Lke)
    }
    SetForceSwitch(e, t = !1) {
        this.GetExtendToggle(2)
            .SetToggleState(e, t)
    }
    SetSelectedCallBack(e) {
        this.SelectedCallBack = e
    }
    SetCanExecuteChange(e) {
        this.OnCanExecuteChange = e
    }
    Refresh(e, t, s) {
        this.UpdateView(e)
    }
    GetKey(e, t) {
        return e
    }
    Clear() {
        this.UnBindRedDot()
    }
    OnSelected() {}
    OnDeselected() {}
    UpdateView(e) {
        var t = this.GetText(0),
            s = ModelManager_1.ModelManager.BattlePassModel;
        let i = s.GetBattlePassEndTime();
        switch (e) {
            case 0:
                this.l4e = "BattlePassAlwaysTaskTab", LguiUtil_1.LguiUtil.SetLocalTextNew(t,
                    "Text_BattlePassAwalsTask_Text");
                break;
            case 1:
                i = Math.min(i, s.GetDayEndTime()), LguiUtil_1.LguiUtil.SetLocalText(t, "BattlePassDayTask"),
                    this.l4e = "BattlePassDayTaskTab";
                break;
            case 2:
                i = Math.min(i, s.GetWeekEndTime()), LguiUtil_1.LguiUtil.SetLocalText(t, "BattlePassWeekTask"),
                    this.l4e = "BattlePassWeekTaskTab"
        }
        var e = this.GetText(1),
            a = TimeUtil_1.TimeUtil.CalculateHourGapBetweenNow(i, !0),
            l = Math.floor(a / TimeUtil_1.TimeUtil.OneDayHourCount),
            a = Math.floor(a - l * TimeUtil_1.TimeUtil.OneDayHourCount);
        0 < l ? LguiUtil_1.LguiUtil.SetLocalTextNew(e, "Text_BattlePassRefreshTime1_Text", l, a) : 0 < a ?
            LguiUtil_1.LguiUtil.SetLocalTextNew(e, "Text_BattlePassRefreshTime2_Text", a) : LguiUtil_1.LguiUtil
            .SetLocalTextNew(e, "Text_BattlePassRefreshTime3_Text"), this.K8e()
    }
    K8e() {
        this.l4e && RedDotController_1.RedDotController.BindRedDot(this.l4e, this.GetItem(3), void 0, 0)
    }
    UnBindRedDot() {
        this.l4e && (RedDotController_1.RedDotController.UnBindRedDot(this.l4e), this.l4e = void 0)
    }
}
exports.BattlePassTaskTabItem = BattlePassTaskTabItem;
//# sourceMappingURL=BattlePassTaskTabItem.js.map
