"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoCommonPopupPanel = void 0;
const UE = require("ue"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    KurotatoUtil_1 = require("../../KurotatoUtil"),
    KurotatoCurrencyItem_1 = require("../Components/KurotatoCurrencyItem");
class KurotatoCommonPopupPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.R0m = void 0, this.F5C = new CostInfoItem, this.fqt = new KurotatoCurrencyItem_1.KurotatoCurrencyItem, this.CEf = void 0, this.I5t = () => {
            this.CEf?.()
        }, this.ndC = () => {
            UiManager_1.UiManager.OpenView("KurotatoPopupDetailView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UITexture],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.I5t],
            [5, this.ndC]
        ]
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.e7a(), this.N5C(), this.Nnp()])
    }
    async e7a() {
        this.sdC(), await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    sdC() {
        this.R0m = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), () => new AttrInfoItem)
    }
    async N5C() {
        await this.F5C.CreateThenShowByActorAsync(this.GetItem(6).GetOwner()), this.F5C.SetOnClickCb(() => {
            UiManager_1.UiManager.OpenView("KurotatoTabMainView")
        })
    }
    async Nnp() {
        var t = this.lqe.GetCostContent(),
            e = ModelManager_1.ModelManager.KurotatoModel.GetRogueCurrencyItemId();
        await this.fqt.Init(t, IQuest_1.EKurotatoSystemVarType.Gold), this.fqt.ShowWithoutText(e)
    }
    OnStart() {
        this.RefreshAttrLayout()
    }
    RefreshAttrLayout() {
        var t = ModelManager_1.ModelManager.KurotatoModel.GetRoleId(),
            t = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(t).MainProperty.map(t => ({
                AttrId: t,
                Value: ModelManager_1.ModelManager.KurotatoModel.BattleData.GetPlayerPropertyValue(t),
                IsRecommend: !1
            }));
        this.R0m.RefreshByData(t)
    }
    SetCloseCb(t) {
        this.CEf = t
    }
    SetCloseBtnVisible(t) {
        this.GetButton(1).RootUIComp.SetUIActive(t)
    }
    SetHelpButtonCallBack(t) {
        this.lqe.SetHelpCallBack(t)
    }
    SetCostInfoVisible(t) {
        this.F5C.SetUiActive(t)
    }
}
exports.KurotatoCommonPopupPanel = KurotatoCommonPopupPanel;
class AttrInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    Refresh(t, e, i) {
        var r = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t.AttrId);
        this.SetTextureByPath(r.Icon, this.GetTexture(0)), this.GetText(1).SetText(KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(t.AttrId, t.Value))
    }
}
class CostInfoItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.YSd = void 0, this.azg = () => {
            this.YSd?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.azg]
        ]
    }
    SetOnClickCb(t) {
        this.YSd = t
    }
}
//# sourceMappingURL=KurotatoCommonPopupPanel.js.map