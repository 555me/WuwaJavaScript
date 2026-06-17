"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoFocusView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
class FightPhotoFocusView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.mOd = e => {
            this.GetItem(0)
                ?.SetUIActive(e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnNeedShowFightPhotoFocus, this.mOd)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnNeedShowFightPhotoFocus, this.mOd)
    }
    OnBeforeShow() {
        this.GetItem(0)
            ?.SetUIActive(!1)
    }
}
exports.FightPhotoFocusView = FightPhotoFocusView;
//# sourceMappingURL=FightPhotoFocusView.js.map
