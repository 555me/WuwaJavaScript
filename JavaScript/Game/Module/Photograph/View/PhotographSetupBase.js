"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhotographSetupBase = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class PhotographSetupBase extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SetupValueType = 0, this.SetupConfig = void 0
    }
    Initialize(e) {
        this.SetupValueType = e, this.Refresh()
    }
    SetEnable(e) {
        this.SetActive(e)
    }
    GetSetupId() {
        return this.SetupValueType
    }
    GetSetupConfig() {
        return this.SetupConfig
    }
    IsPhotoSetupRedDotVisible() {
        return !!this.SetupConfig?.IsShowRedDot && !ModelManager_1.ModelManager.ServerStorageModel.Get(
                Protocol_1.Aki.Protocol.Wjg.Proto_Photography)
            .Has(this.SetupConfig.Id)
    }
    MarkPhotoSetupRedDotAsRead(e) {
        var t;
        !this.SetupConfig?.IsShowRedDot || (t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1
                .Aki.Protocol.Wjg.Proto_Photography))
            .Has(this.SetupConfig.Id) || (t.Add(this.SetupConfig.Id), e(), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.RedDotPhotoSetup))
    }
}
exports.PhotographSetupBase = PhotographSetupBase;
//# sourceMappingURL=PhotographSetupBase.js.map
