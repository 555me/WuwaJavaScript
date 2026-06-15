"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoPopupUnlockRoleView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    KurotatoUtil_1 = require("../../KurotatoUtil");
class KurotatoPopupUnlockRoleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.qOp = void 0, this.dFe = 0, this.I5t = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIVerticalLayout]
        ], this.BtnBindInfo = [
            [0, this.I5t]
        ]
    }
    OnStart() {
        this.dFe = this.OpenParam, this.qOp = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), () => new SkillInfoItem), this.U5t(), this.Jlo()
    }
    U5t() {
        var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(this.dFe),
            r = ModelManager_1.ModelManager.KurotatoModel.GetRoleDataByKurotatoRoleId(this.dFe),
            r = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(r.GetRoleSkinId());
        this.SetTextureByPath(r.RolePortrait, this.GetTexture(1)), this.GetText(2).ShowTextNew(e.Name)
    }
    Jlo() {
        const r = ConfigManager_1.ConfigManager.KurotatoConfig;
        var e = r.GetCharacterById(this.dFe),
            t = KurotatoUtil_1.KurotatoUtil.GetItemAttrDisplayList(e.InitItemIds.flatMap(e => r.GetItemConfigByItemId(e)?.Effect ?? [])),
            e = e.InitItemIds.flatMap(e => {
                e = r.GetItemConfigByItemId(e);
                return e ? [KurotatoUtil_1.KurotatoUtil.GetCardDesc(e.Desc, e.DescParams)] : []
            }),
            t = [...t.map(e => e.Text), ...e];
        this.qOp.RefreshByData(t)
    }
}
exports.KurotatoPopupUnlockRoleView = KurotatoPopupUnlockRoleView;
class SkillInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        var e = {
            UiText: this.GetText(0),
            ViewType: 0,
            ReportType: 12
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    Refresh(e, r, t) {
        this.GetText(0).SetText(e)
    }
}
//# sourceMappingURL=KurotatoPopupUnlockRoleView.js.map