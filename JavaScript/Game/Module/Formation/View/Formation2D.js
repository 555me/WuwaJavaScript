"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Formation2D = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GameSettingsDeviceRender_1 = require("../../../GameSettings/GameSettingsDeviceRender");
ModelManager_1 = require("../../../Manager/ModelManager");
FormationFlavorViewBase_1 = require("./FormationFlavorViewBase");
FormationSlotPresenter_1 = require("./Slot/FormationSlotPresenter");
class Formation2D extends FormationFlavorViewBase_1.FormationFlavorViewBase
{
    constructor()
    {
        super(...arguments);
        this.Presenter = new FormationSlotPresenter_1.SlotPresenter2D;
        this.FormationActionKeys = {
            PresetForm: 14,
            EditFormName: 15
        };
        this.Keys = {
            Close: 7,
            Tab: 0,
            Confirm: 5,
            QuickSelect: 8,
            Loading: 9,
            ConfirmText: 6,
            DescToggleItem: 16
        };
        this.GLg = (e, t, i, r) =>
        {
            var o = ModelManager_1.ModelManager.FormationModel;
            o.SetEditingRoleId(this.EditFormationId, e, i);
            o.SetEditingRoleId(this.EditFormationId, t, r);
            this.OnRefreshRoleView([e, t])
        };
        this.oZe = (e, t) =>
        {
            for (const i of this.Presenter.RoleSlots) i.GetPlayer() === e && i.RefreshPing(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIText], [7, UE.UIButtonComponent], [8, UE.UIButtonComponent], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIText], [14, UE.UIButtonComponent], [15, UE.UIButtonComponent], [16, UE.UIExtendToggle]];
        this.BtnBindInfo = [[5;
this.OnClickConfirm], [7;
this.OnClickClose], [8;
this.OnClickQuickSelect], [14;
this.OnClickPresetForm], [15;
this.OnClickEditFormName]]
    }
    async CreateAllSlotsAsync()
    {
        await this.Presenter.CreateAllAsync(
        {
            GetItem: e => this.GetItem(e),
            SlotKeys: [2, 3, 4],
            DragRoleItemKey: 12,
            OnAddRole: this.OnAddRoleButtonClicked,
            ExchangeCallback: this.GLg,
            Provider: this.Provider
        })
    }
    OnBeforeShow()
    {
        super.OnBeforeShow(), GameSettingsDeviceRender_1.GameSettingsDeviceRender.TemporaryDisableFrameGeneration("Formation2D")
    }
    OnAfterHide()
    {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelTemporaryDisableFrameGeneration("Formation2D"), super.OnAfterHide()
    }
    OnAddEventListener()
    {
        ModelManager_1.ModelManager.GameModeModel.IsMulti && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshPlayerPing; this.oZe)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnRefreshPlayerPing; this.oZe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshPlayerPing; this.oZe)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        var t = Number(e[0]);
        if (0 !== t)
        {
            t = this.Presenter.RoleSlots[t - 1]?.GetRootItem();
            if (t) return [t, t]
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 110, "[Formation2D] 聚焦引导 extraParam 项配置有误", ["configParams", e])
    }
}
exports.Formation2D = Formation2D;
//# sourceMappingURL=Formation2D.js.map
