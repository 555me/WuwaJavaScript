"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HomeBtnItem = void 0;
const UE = require("ue");
HomeBtnStyleById_1 = require("../../../../Core/Define/ConfigQuery/HomeBtnStyleById");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class HomeBtnItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Gvr = () =>
        {};
        this.kgm = void 0;
        this.Fr = () =>
        {

            this.Gvr && this.Gvr()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UISpriteTransition]];
        this.BtnBindInfo = [[0;
this.Fr]]
    }
    async OnBeforeStartAsync()
    {

        var t, i;
        void 0 !== this.kgm && void 0 !== (i = HomeBtnStyleById_1.configHomeBtnStyleById.GetConfig(this.kgm)) && (t = this.GetUiSpriteTransition(1)) && (StringUtils_1.StringUtils.IsEmpty(i.SPNormal) || await this.SetSpriteTransitionByPath(i.SPNormal, t, 0), StringUtils_1.StringUtils.IsEmpty(i.SPHighLighted) || await this.SetSpriteTransitionByPath(i.SPHighLighted, t, 1), StringUtils_1.StringUtils.IsEmpty(i.SPPressed) || await this.SetSpriteTransitionByPath(i.SPPressed, t, 2); i = StringUtils_1.StringUtils.IsEmpty(i.SPDisable) ? i.SPNormal : i.SPDisable, StringUtils_1.StringUtils.IsEmpty(i) || await this.SetSpriteTransitionByPath(i, t, 3))
    }
    SetFunction(t)
    {

        this.Gvr = t
    }
    SetHomeBtnStyle(t)
    {

        this.kgm = t
    }
}
exports.HomeBtnItem = HomeBtnItem;
//# sourceMappingURL=HomeBtnItem.js.map
