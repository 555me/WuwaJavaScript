"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InteractionLongPressButtonSwordRider = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
InteractionLongPressButton_1 = require("./InteractionLongPressButton");
class InteractionLongPressButtonSwordRider extends InteractionLongPressButton_1.InteractionLongPressButton
{
    constructor()
    {
        super(...arguments);
        this.FWv = void 0;
        this.$pt = void 0;
        this.Qtt = void 0;
        this.eUl = !1
    }
    OnRegisterComponent()
    {
        this.eUl = Info_1.Info.IsInTouch();
        this.eUl ? this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIText]] : this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        var e;
        this.eUl || (e = this.GetItem(3)) && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, await this.Qtt.CreateByActorAsync(e.GetOwner()))
    }
    ResolveComponents()
    {
        this.eUl;
        this.eUl;
        this.FWv = this.GetTexture(1);
        this.SetupPressButton(this.GetButton(0));
        this.$pt = this.RootItem ? new UiSequencePlayer_1.UiSequencePlayer(this.RootItem) : void 0
    }
    SetProgress(e)
    {
        this.FWv?.SetFillAmount(e)
    }
    RefreshKeyItem(e)
    {
        this.Qtt && (this.Qtt.RefreshByActionOrAxis(
        {
            ActionOrAxisName: e ?? InputMappingsDefine_1.actionMappings.通用交互
        }); this.Qtt.SetActive(!0))
    }
    HideKeyItem()
    {
        this.Qtt?.SetActive(!1)
    }
    PlayEnterSequence()
    {
        this.$pt?.PlaySequence("Start")
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.FWv = void 0;
        this.$pt?.Clear();
        this.$pt = void 0;
        this.Qtt = void 0
    }
}
exports.InteractionLongPressButtonSwordRider = InteractionLongPressButtonSwordRider;
//# sourceMappingURL=InteractionLongPressButtonSwordRider.js.map
