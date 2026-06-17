"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopLevelToggleItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    CoopDefines_1 = require("../CoopDefines");
class CoopLevelToggleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.P1f = void 0, this.x1_ = void 0, this.A1f = () => {
            this.P1f && this.P1f(this.Data)
        }, this.Lke = () => !!this.x1_ && this.x1_(this.Data.Level), this.gSC = e => {
            this.Data?.LevelId === e ? (this.fPi(), ControllerHolder_1.ControllerHolder
                    .UiNavigationNewController?.SetNavigationFocusForView(this.RootItem, !0, !0)) : this
                .JVd()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.A1f]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.Lke), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnCoopLevelToggleClick, this.gSC)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCoopLevelToggleClick, this.gSC)
    }
    SetClickCallBack(e) {
        this.P1f = e
    }
    SetCanExecuteChangeFunc(e) {
        this.x1_ = e
    }
    Refresh(e) {
        this.Data = e;
        var t = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopConfigById(e.LevelId);
        this.UpdateStatus(e.State), this.GetItem(6)
            .SetUIActive(2 === e.State), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(5), t?.EventTitle)
    }
    UpdateStatus(e) {
        switch (this.GetItem(10)
            .SetUIActive(!1), e) {
            case 0:
                this.GetItem(3)
                    .SetUIActive(!0), this.GetItem(4)
                    .SetUIActive(!1), this.GetItem(7)
                    .SetUIActive(!1), this.GetItem(8)
                    .SetUIActive(!0), this.GetItem(9)
                    .SetUIActive(!1), this.GetText(5)
                    .SetFontOutlineColor(UE.Color.FromHex(CoopDefines_1.COOPLV_UNFINISH_OUTLINE_COLOR));
                break;
            case 1:
                this.GetItem(3)
                    .SetUIActive(!0), this.GetItem(4)
                    .SetUIActive(!1), this.GetItem(7)
                    .SetUIActive(!0), this.GetItem(8)
                    .SetUIActive(!1), this.GetItem(9)
                    .SetUIActive(!1), this.GetItem(10)
                    .SetUIActive(this.Data.IsShowDoingNew), this.GetText(5)
                    .SetFontOutlineColor(UE.Color.FromHex(CoopDefines_1.COOPLV_UNFINISH_OUTLINE_COLOR));
                break;
            case 2:
            case 3:
                this.GetItem(3)
                    .SetUIActive(!1), this.GetItem(4)
                    .SetUIActive(!0), this.GetItem(7)
                    .SetUIActive(!1), this.GetItem(8)
                    .SetUIActive(!1), this.GetItem(9)
                    .SetUIActive(!0), this.GetText(5)
                    .SetFontOutlineColor(UE.Color.FromHex(CoopDefines_1.COOPLV_FINISH_OUTLINE_COLOR))
        }
    }
    UnSelected() {
        this.EUt(!1)
    }
    SetRightPanelShow(e) {
        this.GetItem(1)
            .SetUIActive(e), this.GetItem(2)
            .SetUIActive(e)
    }
    fPi() {
        var e;
        this.Data.IsShowDoingNew && (e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki
                .Protocol.Wjg.Proto_CoopRoleNewLevelRedDot), this.GetItem(10)
            .SetUIActive(!1), e.Add(this.Data.LevelId), e = ConfigManager_1.ConfigManager.CoopConfig
            ?.GetCoopConfigById(this.Data.LevelId)) && EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.RefreshCommonActivityRedDot, e.ActivityId), this.EUt(!0)
    }
    JVd() {
        this.EUt(!1)
    }
    EUt(e) {
        e = e ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(e)
    }
}
exports.CoopLevelToggleItem = CoopLevelToggleItem;
//# sourceMappingURL=CoopLevelToggleItem.js.map
