"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationEditSortController = void 0;
const Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../../Ui/UiManager");
UiNavigationGlobalData_1 = require("../../UiNavigation/New/UiNavigationGlobalData");
BLOCK_FOCUS_TAG = "FormationEditSort";
class FormationEditSortController extends UiControllerBase_1.UiControllerBase
{
    static get IsSortMode()
    {
        return this.ya0()?.IsGamePadSort ?? !1
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.XBo)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.XBo)
    }
    static AddCustomShieldHotKeyComponentSetData(t)
    {
        this.pdS.add(t)
    }
    static ReleaseInputBlock()
    {
        this.vdS(!1)
    }
    static CanEnterSortMode()
    {
        var t = this.ya0();
        return void 0 !== t && !t.IsGamePadSort && t.CanBeginGamePadSort()
    }
    static EnterSortMode()
    {
        var t;
        this.CanEnterSortMode() && (t = this.ya0(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "FormationEditSort-Enter"), t.BeginGamePadSort(); this.vdS(t.IsGamePadSort))
    }
    static Confirm()
    {
        var t = this.ya0();
        t?.IsGamePadSort && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "FormationEditSort-Confirm"); this.vdS(!1), t.EndGamePadSort(!1))
    }
    static Cancel()
    {
        var t = this.ya0();
        t?.IsGamePadSort && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "FormationEditSort-Cancel"); this.vdS(!1), t.EndGamePadSort(!0))
    }
    static MoveSort(t)
    {
        this.ya0()?.MoveGamePadSort(t)
    }
    static ya0()
    {
        return UiManager_1.UiManager.GetViewByName("FormationEditView")
    }
    static vdS(t)
    {
        this.ydS !== t && (this.ydS = t, ModelManager_1.ModelManager.UiNavigationModel.CustomShieldHotKeyComponent(this.pdS, !t), t ? UiNavigationGlobalData_1.UiNavigationGlobalData.AddBlockListenerFocusTag(BLOCK_FOCUS_TAG) : UiNavigationGlobalData_1.UiNavigationGlobalData.DeleteBlockListenerFocusTag(BLOCK_FOCUS_TAG))
    }
}
exports.FormationEditSortController = FormationEditSortController, (_a = FormationEditSortController).pdS = new Set;
FormationEditSortController.ydS = !1;
FormationEditSortController.XBo = () =>
{
    Info_1.Info.IsInGamepad() || _a.Cancel()
};
//# sourceMappingURL=FormationEditSortController.js.map
