"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TeachScrollMoveComponent = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    HotKeyComponent_1 = require("./HotKeyComponent"),
    THRESHOLD = .1;
class TeachScrollMoveComponent extends HotKeyComponent_1.HotKeyComponent {
    constructor(e) {
        super(e), this.BBo = 0, this.P0a = !1, this.Nxo = void 0, this.RZe = (e, t) => {
            this.P0a = 0 === t, this.RefreshActiveState()
        }, ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1
            .actionMappings.组合主键, this.RZe)
    }
    OnClear() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1
            .actionMappings.组合主键, this.RZe)
    }
    OnInputAxis(e, t) {
        0 !== t && this.Nxo && (Math.abs(t) <= THRESHOLD ? 0 !== this.BBo && (this.BBo = 0, ControllerHolder_1
                .ControllerHolder.UiNavigationNewController.ScrollBarChangeScheduleByListener(this.Nxo, 0)
                ) : (this.BBo = t, ControllerHolder_1.ControllerHolder.UiNavigationNewController
                .ScrollBarChangeScheduleByListener(this.Nxo, t)))
    }
    OnRefreshSelfHotKeyState(e) {
        var t = this.GetBindButtonTag();
        StringUtils_1.StringUtils.IsEmpty(t) || (this.Nxo = e.GetActiveListenerByTag(t), this
            .RefreshActiveState())
    }
    RefreshActiveState() {
        this.P0a && this.cOd() && this.Nxo && this.Nxo.IsListenerActive() ? this.SetVisibleMode(2, !0) : this
            .SetVisibleMode(2, !1)
    }
    cOd() {
        var e = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId;
        return 0 !== e && 7 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)
            .InstSubType
    }
}
exports.TeachScrollMoveComponent = TeachScrollMoveComponent;
//# sourceMappingURL=TeachScrollMoveComponent.js.map
