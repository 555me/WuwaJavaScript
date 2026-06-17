"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsWeaponAttributeView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class SurvivorsWeaponAttributeView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.XJd = void 0, this.mvt = () =>
            new SurvivorsWeaponAttributeItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        var i = this.OpenParam;
        i && (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(
        () => {
                this.CloseMe()
            }), this.lqe.SetHelpBtnActive(!1), this.XJd = new GenericLayout_1.GenericLayout(this
            .GetVerticalLayout(2), this.mvt), this.XJd.RefreshByData(i.GetWeaponSpecialAttributeList()))
    }
}
exports.SurvivorsWeaponAttributeView = SurvivorsWeaponAttributeView;
class SurvivorsWeaponAttributeItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    Refresh(i, e, t) {
        var r = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeaponLv(i.WeaponLvId),
            i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetPropertyConfig(i.AttrId);
        i && r && (this.SetTextureShowUntilLoaded(i.Icon, this.GetTexture(0)), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(1), r.Describe), this.GetItem(2)
            .SetUIActive(t % 2 == 0))
    }
}
//# sourceMappingURL=SurvivorsWeaponAttributeView.js.map
