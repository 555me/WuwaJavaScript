"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiScanMarkItemView = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    HonamiNiagaraPanel_1 = require("../SubPanel/HonamiNiagaraPanel"),
    ConfigMarkItemView_1 = require("./ConfigMarkItemView");
class HonamiScanMarkItemView extends ConfigMarkItemView_1.ConfigMarkItemView {
    constructor(e) {
        super(e), this.Xvm = new HonamiNiagaraPanel_1.HonamiNiagaraPanel, this.Yvm = e => {
            this.MarkConfig.MarkId === e && ((e = this.Holder)
                .UpdateIcon(), this.OnIconPathChanged(e.IconPath))
        }, this.fRi = () => {
            2 === this.Holder?.MapType && (ModelManager_1.ModelManager.HonamiStoryModel.ScanMarkId !== this
                .Holder.MarkId ? this.Xvm.SetUiActive(!1) : (this.Xvm.SetUiActive(!0), ModelManager_1
                    .ModelManager.HonamiStoryModel.ScanMarkId = void 0, this.Xvm.SetNiagaraAndShow(
                        "NS_Fx_LGUI_HonamiStory_Map_Kuosan", "play_ui_honamistory_scan_mark_start")))
        }
    }
    RegisterEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHonamiScanMarkInfoUpdate, this.Yvm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldMapViewOpened, this.fRi)
    }
    UnRegisterEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiScanMarkInfoUpdate, this.Yvm),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldMapViewOpened, this.fRi)
    }
    async OnBeforeStartAsync() {
        await this.Xvm.CreateByResourceIdAsync("UiItem_MapMarkActiveScan", this.RootItem)
    }
    OnBeforeDestroy() {
        this.Xvm.SetUiActive(!1)
    }
}
exports.HonamiScanMarkItemView = HonamiScanMarkItemView;
//# sourceMappingURL=HonamiScanMarkItemView.js.map
