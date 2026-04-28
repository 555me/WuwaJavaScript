"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrTreeMarkItemView = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigMarkItemView_1 = require("./ConfigMarkItemView");
class VillageInfrTreeMarkItemView extends ConfigMarkItemView_1.ConfigMarkItemView {
    constructor(e) {
        super(e), this.x5C = () => {
            this.Holder.UpdateGamePlayState(), this.MarkItemTopRightIconHandle.Update(), this.MarkItemTopRightIconHandle.ApplyModified()
        }
    }
    RegisterEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VillageInfrTreeDataUpdate, this.x5C)
    }
    UnRegisterEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VillageInfrTreeDataUpdate, this.x5C)
    }
}
exports.VillageInfrTreeMarkItemView = VillageInfrTreeMarkItemView;
//# sourceMappingURL=VillageInfrTreeMarkItemView.js.map