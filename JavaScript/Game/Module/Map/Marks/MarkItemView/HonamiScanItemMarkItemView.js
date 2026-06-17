"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiScanItemMarkItemView = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    HonamiNiagaraPanel_1 = require("../SubPanel/HonamiNiagaraPanel"),
    ServerMarkItemView_1 = require("./ServerMarkItemView");
class HonamiScanItemMarkItemView extends ServerMarkItemView_1.ServerMarkItemView {
    constructor(e) {
        super(e), this.Xvm = new HonamiNiagaraPanel_1.HonamiNiagaraPanel, this.fRi = () => {
            2 === this.Holder?.MapType && (ModelManager_1.ModelManager.HonamiStoryModel.ScanMarkItemIds.has(
                this.Holder.MarkId) ? (this.Xvm.SetUiActive(!0), ModelManager_1.ModelManager
                .HonamiStoryModel.ScanMarkItemIds.delete(this.Holder.MarkId), this.Xvm
                .SetNiagaraAndShow("NS_Fx_LGUI_HonamiStory_Map_Burst")) : this.Xvm.SetUiActive(!1))
        }, this.OnSubMapChanged = () => {
            this.Holder?.RefreshSubMapState()
        }
    }
    RegisterEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldMapViewOpened, this.fRi), 2 === this.Holder
            ?.MapType && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldMapSubMapChangedFromUpdate,
                this.OnSubMapChanged)
    }
    UnRegisterEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldMapViewOpened, this.fRi), 2 === this
            .Holder?.MapType && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .WorldMapSubMapChangedFromUpdate, this.OnSubMapChanged)
    }
    async OnBeforeStartAsync() {
        await this.Xvm.CreateByResourceIdAsync("UiItem_MapMarkActiveScan", this.RootItem)
    }
    OnIconPathChanged(e) {
        super.OnIconPathChanged(e), this.MarkItemChildIconHandle.Update(), this.MarkItemChildIconHandle
            .ApplyModified()
    }
}
exports.HonamiScanItemMarkItemView = HonamiScanItemMarkItemView;
//# sourceMappingURL=HonamiScanItemMarkItemView.js.map
