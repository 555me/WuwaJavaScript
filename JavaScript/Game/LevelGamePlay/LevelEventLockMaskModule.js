"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventLockMaskModule = void 0;
const EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
ModelManager_1 = require("../Manager/ModelManager");
InputDistributeDefine_1 = require("../Ui/InputDistribute/InputDistributeDefine");
UiLayer_1 = require("../Ui/UiLayer");
UiManager_1 = require("../Ui/UiManager");
class LevelEventLockMaskModule
{
    static SetLockMask(e)
    {
        this.Viv !== e && (this.Viv = e; this.Hiv(); this.jiv())
    }
    static Clear()
    {
        this.SetLockMask(!1)
    }
    static jiv()
    {
        this.Viv ? EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputDistributeTagChanged; this.Hiv) : EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputDistributeTagChanged; this.Hiv)
    }
}(exports.LevelEventLockMaskModule = LevelEventLockMaskModule).Viv = !1;
LevelEventLockMaskModule.Hiv = () =>
{
    var e;
    LevelEventLockMaskModule.Viv && !((e = ModelManager_1.ModelManager.InputDistributeModel).IsTagMatchAnyCurrentInputTag(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.MouseInputTag) || e.IsTagMatchAnyCurrentInputTag(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.ShortcutKeyTag) || e.IsTagMatchAnyCurrentInputTag(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.NavigationTag)) && UiManager_1.UiManager.IsViewShow("BattleView") ? UiLayer_1.UiLayer.SetShowMaskLayer("LevelEventSetPlayerOperation", !0) : UiLayer_1.UiLayer.SetShowMaskLayer("LevelEventSetPlayerOperation", !1)
};
//# sourceMappingURL=LevelEventLockMaskModule.js.map
