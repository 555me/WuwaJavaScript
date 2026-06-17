"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordGymFirstBossSelectView = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    LordGymLordEntranceSelectView_1 = require("./LordGymLordEntranceSelectView");
class LordGymFirstBossSelectView extends LordGymLordEntranceSelectView_1.LordGymLordEntranceSelectView {
    OpenSelectView() {
        var e = {
            LordEntranceSetId: this.EntranceSetId,
            LordEntranceId: this.SelectedEntranceId,
            IsPlaySpecialSequence: !1
        };
        UiManager_1.UiManager.OpenView("LordGymFirstDifficultySelectView", e)
    }
    InitSelect() {
        let e = 0;
        var r = ModelManager_1.ModelManager.LordGymModel.EntranceEntityId,
            o = (0 < r && this.LordEntranceList && 0 <= (r = this.LordEntranceList.indexOf(r)) && (e = r), this
                .SelectLordEntranceByIndex(e), this.ScrollEntranceIntoView(e), this.RefreshLordGymCurrency(),
                ModelManager_1.ModelManager.LordGymModel);
        for (const t of this.LordEntranceList) o.RecordNewLordGymEntrance(t)
    }
    OnCloseBtnClick() {
        var e;
        ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() ? ((e =
                    new ConfirmBoxDefine_1.ConfirmBoxDataNew(534))
                .IsEscViewTriggerCallBack = !1, e.FunctionMap.set(2, () => {
                    ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                        .LeaveInstanceDungeon()
                        .finally(() => {
                            this.CloseMe()
                        })
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : this
            .CloseMe()
    }
}
exports.LordGymFirstBossSelectView = LordGymFirstBossSelectView;
//# sourceMappingURL=LordGymFirstBossSelectView.js.map
