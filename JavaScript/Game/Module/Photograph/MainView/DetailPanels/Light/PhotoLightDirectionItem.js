"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoLightDirectionItem = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class PhotoLightDirectionItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.gJS = 0;
        this.OnDirectionChanged = t =>
        {};
        this.pQi = t =>
        {
            this.Jkl(t);
            this.OnDirectionChanged(t)
        };
        this.jtu = () =>
        {
            this.GetSlider(1)?.SetValue(this.gJS, !0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UISliderComponent], [2, UE.UISprite], [3, UE.UISprite], [4, UE.UISprite], [5, UE.UIItem], [6, UE.UIExtendToggle], [7, UE.UIText], [8, UE.UIButtonComponent], [9, UE.UIItem]];
        this.BtnBindInfo = [[8;
this.jtu]]
    }
    OnStart()
    {
        var t = this.GetSlider(1);
        t?.SetMinValue(0, !1, !1), t?.SetMaxValue(359, !1, !1), t?.OnValueChangeCb.Bind(this.pQi)
    }
    OnBeforeDestroy()
    {
        this.GetSlider(1)?.OnValueChangeCb.Unbind()
    }
    SetDirection(t, e)
    {
        this.gJS = e;
        this.GetSlider(1)?.SetValue(t, !1);
        this.Jkl(t)
    }
    Jkl(t)
    {
        var e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("LightDirection_UnitText") ?? "";
        this.GetText(0)?.SetText("" + Math.trunc(t) + e)
    }
}
exports.PhotoLightDirectionItem = PhotoLightDirectionItem;
//# sourceMappingURL=PhotoLightDirectionItem.js.map
