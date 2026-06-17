"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionRecommendView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    VisionFetterDescItem_1 = require("../../PhantomBattle/View/VisionFetterDescItem"),
    VisionFetterSuitItem_1 = require("./VisionFetterSuitItem");
class VisionRecommendView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.kEd = void 0, this.erg = void 0, this.b9i = 0, this.zo_ = 0, this.Jo_ =
            void 0, this.eGe = void 0, this.OEd = !1, this.eRm = void 0, this.tRm = void 0, this.sGe = () => {
                return new VisionFetterDescItem_1.VisionFetterDescItem
            }, this.W2e = () => {
                return new FetterItemContent
            }, this.OnClickConfirmBoxBtn = () => {
                this.jCo()
            }, this.jCo = () => {
                var e = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(this.zo_)[
                        this.b9i],
                    t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.zo_);
                ModelManager_1.ModelManager.PhantomBattleModel.GetRoleIfEquipVision(t.GetRoleId()) ? this
                .Qji() : (e = ModelManager_1.ModelManager.VisionRecommendModel.GetRecommendEquipUniqueIdList(t
                            .GetRoleId(), e), ControllerHolder_1.ControllerHolder.PhantomBattleController
                        .SendPhantomAutoPutRequest(t.GetRoleId(), e), UiManager_1.UiManager.CloseView(
                            "VisionRecommendView"))
            }, this.OnClickGoFetterGroupDetailViewBtn = () => {
                this.CloseMe(() => {
                    var e, t = ModelManager_1.ModelManager.VisionRecommendModel
                        .GetRoleFetterRecommendInfo(this.zo_);
                    t && 0 !== t.length && (e = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this
                            .zo_), t = t[this.b9i].GetRecommendFetterGroupId(), ControllerHolder_1
                        .ControllerHolder.PhantomBattleController.OpenPhantomBattleFetterView(t,
                            this.zo_, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .HideVisionTabRole))
                })
            }, this.Zo_ = e => {
                this.b9i = e.Index, this.en_(), this.tn_(this.b9i), this.in_(), this.qEd()
            }, this.GEd = () => {
                var e;
                this.OEd && (e = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(
                    this.zo_)) && 0 !== e.length && (e = e[this.b9i], this.eRm?.(this.zo_, e
                    .GetRecommendFetterGroupId()), this.CloseMe())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UIVerticalLayout],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.OnClickGoFetterGroupDetailViewBtn]
        ]
    }
    OnStart() {
        var e = this.OpenParam;
        this.zo_ = e.RoleId, this.OEd = e.IsFromRoleDev, this.eRm = e.SuccessCallBack, this.tRm = e
            .GetSelectedFetterGroupIdCallBack, this.Jo_ = new GenericLayout_1.GenericLayout(this
                .GetVerticalLayout(0), this.W2e), this.eGe = new GenericLayout_1.GenericLayout(this
                .GetVerticalLayout(4), this.sGe), this.FEd(), this.trg(), this.NEd()
    }
    FEd() {
        this.kEd = new ButtonItem_1.ButtonItem(this.GetItem(7)), this.kEd.SetLocalTextNew(
            "RoleProject_PhantomRecommend_Tips01"), this.kEd.SetFunction(this.GEd)
    }
    trg() {
        this.erg = new ButtonItem_1.ButtonItem(this.GetItem(6)), this.erg.SetLocalTextNew(
            "PrefabTextItem_PhantomQuickEquip_Text"), this.erg.SetFunction(this.OnClickConfirmBoxBtn)
    }
    NEd() {
        var e = this.GetItem(6),
            t = this.GetItem(7);
        this.OEd ? (e?.SetUIActive(!1), t?.SetUIActive(!0)) : (e?.SetUIActive(!0), t?.SetUIActive(!1))
    }
    Qji() {
        const t = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(this.zo_)[this
                .b9i],
            i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.zo_);
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(96);
        e.FunctionMap.set(1, () => {
            ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
        }), e.FunctionMap.set(2, () => {
            var e = ModelManager_1.ModelManager.VisionRecommendModel.GetRecommendEquipUniqueIdList(i
                .GetRoleId(), t);
            ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView(),
                ControllerHolder_1.ControllerHolder.PhantomBattleController.SendPhantomAutoPutRequest(i
                    .GetRoleId(), e), UiManager_1.UiManager.CloseView("VisionRecommendView")
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
    OnBeforeShow() {
        this.b9i = 0, this.en_(), this.tn_(this.b9i), this.in_(), this.qEd(), this.NEd()
    }
    en_() {
        var t = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(this.zo_),
            i = (t?.sort((e, t) => t.GetUsage() - e.GetUsage()), new Array),
            s = t ? t.length : 0;
        for (let e = 0; e < s; e++) {
            var r = new FetterGroupContentData;
            r.Index = e, r.CurrentSelectIndex = this.b9i, r.VisionFetterRecommendInfo = t[e], r.ClickCallBack =
                this.Zo_, i.push(r)
        }
        this.Jo_?.RefreshByData(i)
    }
    rn_(e) {
        e = ModelManager_1.ModelManager.VisionRecommendModel.GetFetterDescByRecommendInfo(e);
        this.eGe.RefreshByData(e)
    }
    tn_(e) {
        var t = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(this.zo_);
        t && 0 !== t.length && (t = t[e], this.rn_(t))
    }
    in_() {
        var e = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(this.zo_);
        e && 0 !== e.length && (e = e[this.b9i], e = ConfigManager_1.ConfigManager.PhantomBattleConfig
            .GetFetterGroupById(e.GetRecommendFetterGroupId()), this.GetText(2)
            .ShowTextNew(e.FetterGroupName))
    }
    qEd() {
        var e;
        this.OEd && this.tRm && (e = ModelManager_1.ModelManager.VisionRecommendModel
            .GetRoleFetterRecommendInfo(this.zo_)) && 0 !== e.length && (e = e[this.b9i], this.tRm(this
            .zo_) === e.GetRecommendFetterGroupId() ? (this.kEd.SetLocalTextNew(
                "RoleProject_PhantomRecommend_Tips01"), this.kEd.SetEnableClick(!1)) : (this.kEd
                .SetLocalTextNew("RoleProject_PhantomRecommend_Button01"), this.kEd.SetEnableClick(!0)))
    }
}
exports.VisionRecommendView = VisionRecommendView;
class FetterGroupContentData {
    constructor() {
        this.Index = 0, this.CurrentSelectIndex = 0, this.VisionFetterRecommendInfo = void 0, this.ClickCallBack =
            void 0
    }
}
class FetterItemContent extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.$8i = void 0, this.VHa = void 0, this.nqe = () => {
            this.$8i?.ClickCallBack?.(this.$8i)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.nqe]
        ]
    }
    async OnBeforeStartAsync() {
        this.VHa = new VisionFetterSuitItem_1.VisionFetterSuitItem(this.GetItem(1)), await this.VHa.Init()
    }
    Refresh(e, t, i) {
        this.$8i = e, this.on_(e), this.P5e(e), this.dbl(e);
        e = e.Index === e.CurrentSelectIndex;
        this.GetExtendToggle(0)
            .SetToggleState(e ? 1 : 0)
    }
    on_(e) {
        e = e.VisionFetterRecommendInfo.GetRecommendFetterGroupId(), e = ConfigManager_1.ConfigManager
            .PhantomBattleConfig.GetFetterGroupById(e);
        this.VHa?.Update(e), this.VHa?.SetActive(!0)
    }
    P5e(e) {
        e = e.VisionFetterRecommendInfo.GetRecommendFetterGroupId(), e = ConfigManager_1.ConfigManager
            .PhantomBattleConfig.GetFetterGroupById(e)
            .FetterGroupName;
        this.GetText(2)
            .ShowTextNew(e)
    }
    dbl(e) {
        e = e.VisionFetterRecommendInfo.GetUsageText();
        this.GetText(3)
            .SetText(e)
    }
}
//# sourceMappingURL=VisionRecommendView.js.map
