"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InteractionLongPressButtonCoreFix = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
InteractionLongPressButton_1 = require("./InteractionLongPressButton");
class InteractionLongPressButtonCoreFix extends InteractionLongPressButton_1.InteractionLongPressButton
{
    constructor()
    {
        super(...arguments);
        this.qSS = void 0;
        this.Qtt = void 0;
        this.eUl = !1
    }
    OnRegisterComponent()
    {
        this.eUl = Info_1.Info.IsInTouch();
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UIItem]];
        this.eUl || this.ComponentRegisterInfos.push([3, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        var t;
        this.eUl || (t = this.GetItem(3)) && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, await this.Qtt.CreateByActorAsync(t.GetOwner()))
    }
    ResolveComponents()
    {
        this.qSS = this.GetTexture(1);
        this.SetupPressButton(this.GetButton(0))
    }
    SetProgress(t)
    {
        this.qSS?.SetFillAmount(t)
    }
    RefreshKeyItem(t)
    {
        this.Qtt && (this.Qtt.RefreshByActionOrAxis(
        {
            ActionOrAxisName: t ?? InputMappingsDefine_1.actionMappings.通用交互
        }); this.Qtt.SetActive(!0))
    }
    HideKeyItem()
    {
        this.Qtt?.SetActive(!1)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.qSS = void 0;
        this.Qtt = void 0
    }
}
exports.InteractionLongPressButtonCoreFix = InteractionLongPressButtonCoreFix;
//# sourceMappingURL=InteractionLongPressButtonCoreFix.js.map
