"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventLockMaskModule = void 0;
const EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    ModelManager_1 = require("../Manager/ModelManager"),
    InputDistributeDefine_1 = require("../Ui/InputDistribute/InputDistributeDefine"),
    UiLayer_1 = require("../Ui/UiLayer"),
    UiManager_1 = require("../Ui/UiManager");
class LevelEventLockMaskModule {
    static SetLockMask(e) {
        this.iiv !== e && (this.iiv = e, this.riv(), this.oiv())
    }
    static Clear() {
        this.SetLockMask(!1)
    }
    static oiv() {
        this.iiv ? EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputDistributeTagChanged, this.riv) :
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputDistributeTagChanged, this.riv)
    }
}(exports.LevelEventLockMaskModule = LevelEventLockMaskModule)
.iiv = !1, LevelEventLockMaskModule.riv = () => {
    var e;
    LevelEventLockMaskModule.iiv && !((e = ModelManager_1.ModelManager.InputDistributeModel)
            .IsTagMatchAnyCurrentInputTag(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot
                .MouseInputTag) || e.IsTagMatchAnyCurrentInputTag(InputDistributeDefine_1.inputDistributeTagDefine
                .UiInputRoot.ShortcutKeyTag) || e.IsTagMatchAnyCurrentInputTag(InputDistributeDefine_1
                .inputDistributeTagDefine.UiInputRoot.NavigationTag)) && UiManager_1.UiManager.IsViewShow(
            "BattleView") ? UiLayer_1.UiLayer.SetShowMaskLayer("LevelEventSetPlayerOperation", !0) : UiLayer_1
        .UiLayer.SetShowMaskLayer("LevelEventSetPlayerOperation", !1)
};
//# sourceMappingURL=LevelEventLockMaskModule.js.map
