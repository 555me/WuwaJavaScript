"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotographSetupBase = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class PhotographSetupBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.SetupValueType = 0;
        this.SetupConfig = void 0;
        this.IsInCurrentMode = !0
    }
    Initialize(e)
    {
        this.SetupValueType = e;
        this.SetupConfig = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfig(this.SetupValueType);
        this.Refresh()
    }
    InitializeById(e)
    {
        e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfigById(e);
        e && (this.SetupValueType = e.ValueType; this.SetupConfig = e; this.Refresh())
    }
    SetInCurrentMode(e)
    {
        this.IsInCurrentMode = e
    }
    SetEnable(e)
    {
        this.SetUiActive(e)
    }
    SetLock(e)
    {}
    SetSubItem(e)
    {}
    IsPhotoSetupRedDotVisible()
    {
        return !!this.SetupConfig?.IsShowRedDot && !ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_Photography).Has(this.SetupConfig.Id)
    }
    MarkPhotoSetupRedDotAsRead(e)
    {
        var t;
        !this.SetupConfig?.IsShowRedDot || (t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_Photography)).Has(this.SetupConfig.Id) || (t.Add(this.SetupConfig.Id), e(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotPhotoSetup))
    }
}
exports.PhotographSetupBase = PhotographSetupBase;
//# sourceMappingURL=PhotographSetupBase.js.map
