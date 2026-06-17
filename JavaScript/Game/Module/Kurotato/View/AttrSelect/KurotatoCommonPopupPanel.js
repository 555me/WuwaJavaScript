"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoCommonPopupPanel = void 0;
const UE = require("ue"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    KurotatoCurrencyItem_1 = require("../Components/KurotatoCurrencyItem"),
    KurotatoAttributePanel_1 = require("../Overview/KurotatoAttributePanel");
class KurotatoCommonPopupPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.F5C = new CostInfoItem,
            this.fqt = new KurotatoCurrencyItem_1.KurotatoCurrencyItem, this.DM0 = new KurotatoAttributePanel_1
            .KurotatoAttributePanel, this.CEf = void 0, this.fR0 = () => {
                this.DM0.RefreshAttributeList()
            }, this.I5t = () => {
                this.CEf?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.I5t]
        ]
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.e7a(), this.N5C(), this.xM0()])
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnItemUpdate, this.fR0), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.KurotatoOnWeaponUpdate, this.fR0), this.lqe
            .SetCloseBtnActive(!1), this.SetCloseBtnVisible(!0)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnItemUpdate, this.fR0), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnWeaponUpdate, this.fR0)
    }
    async e7a() {
        await this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner()), await this.i_0()
    }
    async N5C() {
        await this.F5C.CreateThenShowByActorAsync(this.GetItem(2)
            .GetOwner()), this.F5C.SetOnClickCb(() => {
            UiManager_1.UiManager.OpenView("KurotatoTabMainView")
        })
    }
    async xM0() {
        await this.DM0.CreateThenShowByActorAsync(this.GetItem(3)
            .GetOwner())
    }
    async i_0() {
        var t = this.lqe.GetCostContent(),
            e = ModelManager_1.ModelManager.KurotatoModel.GetRogueCurrencyItemId();
        await this.fqt.Init(t, IQuest_1.EKurotatoSystemVarType.Gold), this.fqt.ShowWithoutText(e)
    }
    SetCloseCb(t) {
        this.CEf = t
    }
    SetCloseBtnVisible(t) {
        this.GetButton(1)
            .RootUIComp.SetUIActive(t)
    }
    SetHelpButtonCallBack(t) {
        this.lqe.SetHelpCallBack(t)
    }
    SetTitleLocalText(t) {
        this.lqe.SetTitleLocalText(t)
    }
    SetCostInfoVisible(t) {
        this.F5C.SetUiActive(t)
    }
    ShowAttrPreview(t) {
        this.DM0.ShowPreview(t)
    }
    ClearAttrPreview() {
        this.DM0.ClearPreview()
    }
}
exports.KurotatoCommonPopupPanel = KurotatoCommonPopupPanel;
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
