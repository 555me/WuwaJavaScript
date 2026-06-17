"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiNiagaraPanel = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class HonamiNiagaraPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UINiagara]
        ]
    }
    async SetNiagaraAndShow(e, a) {
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        await this.SetNiagaraSystemByPathAsync(e, this.GetUiNiagara(0)), this.GetUiNiagara(0)
            .ActivateSystem(!0), a && AudioSystem_1.AudioSystem.PostEvent(a)
    }
}
exports.HonamiNiagaraPanel = HonamiNiagaraPanel;
//# sourceMappingURL=HonamiNiagaraPanel.js.map
