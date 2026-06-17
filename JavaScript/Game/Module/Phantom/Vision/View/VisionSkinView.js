"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionSkinView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiSceneManager_1 = require("../../../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../../../UiModel/UiModelUtil"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    VisionSkinItem_1 = require("./VisionSkinItem");
class VisionSkinView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Mwg = void 0, this.aji = -1, this.V1i = -1, this.Xji = 0,
            this.jJs = 0, this.$ji = void 0, this.Yji = void 0, this.Jji = !1, this.tHi = void 0, this.zji =
            void 0, this.Zji = 0, this.eWi = () => {
                this.Jji = !this.Jji, this.GetItem(2)
                    .SetUIActive(this.Jji)
            }, this.tWi = () => {
                var i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(this.Xji);
                ControllerHolder_1.ControllerHolder.PhantomBattleController.PhantomSkinChangeRequest(this.aji,
                    0 < i?.ParentMonsterId ? this.Xji : 0, this.Jji), this.EHi()
            }, this.Awe = () => {
                this.CloseMe()
            }, this.iWi = () => {
                ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.Xji)
            }, this.oWi = () => {
                var i = new VisionSkinItem_1.VisionSkinItem;
                return i.SetClickToggleEvent(this.g7i), i.BindCanToggleExecuteChange(this.Bpt), i
            }, this.g7i = (i, t) => {
                this.zji?.SetToggleStateForce(0), this.zji = t;
                var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(i),
                    e = t.MonsterName;
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e), this._7i(i), this.Ewg || (this.rWi(!!t
                    .ParentMonsterId && !ModelManager_1.ModelManager.PhantomBattleModel.GetSkinIsUnlock(
                        i)), this.Zji ? this.nWi(i !== this.Zji) : this.nWi(!!t.ParentMonsterId))
            }, this.Bpt = i => this.Xji !== i, this.sWi = () => {
                if (!this.Ewg) {
                    var t = ModelManager_1.ModelManager.PhantomBattleModel.GetMonsterSkinListByMonsterId(this
                        .V1i);
                    if (t) {
                        this.Zji = ControllerHolder_1.ControllerHolder.PhantomBattleController
                            .GetPhantomItemDataByUniqueId(this.aji)
                            .SkinId;
                        let i = 0; - 1 === (i = this.Zji ? t.indexOf(this.Zji) : 0) && (i = 0), this.Yji
                            ?.SetCurrentEquipmentVisible(!1), this.Yji = this.$ji?.UnsafeGetGridProxy(i), this
                            .Yji?.SetCurrentEquipmentVisible(!0), this.nWi(!1)
                    }
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIText],
            [6, UE.UILoopScrollViewComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.eWi],
            [4, this.tWi],
            [9, this.iWi]
        ]
    }
    OnStart() {
        this.Jji = !1, this.GetItem(2)
            .SetUIActive(!1), this.tHi = UiSceneManager_1.UiSceneManager.GetVisionSkeletalHandle(), this.lqe =
            new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.Awe), this
            .lqe.SetTitleByTextIdAndArgNew("VisionSkinTitleText"), this.lqe.SetHelpBtnActive(!1), this.$ji =
            new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(6), this.GetItem(7)
                .GetOwner(), this.oWi), this.Mwg = this.OpenParam, void 0 !== this.Mwg.UniqueId ? this.Iwg(this
                .Mwg.UniqueId) : void 0 !== this.Mwg.ShowItemIdList && this.Twg(this.Mwg.ShowItemIdList)
    }
    Iwg(i) {
        this.aji = i;
        var t, i = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetPhantomItemDataByUniqueId(this
            .aji);
        i && (this.V1i = i.GetConfig()
            ?.MonsterId, this.Zji = i.SkinId, t = i.GetSkinConfig()
            .MonsterName, i = i.GetConfig()
            .MonsterName, i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(3), "ChangeDefaultVisionSkinText", i), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(5), t))
    }
    Twg(i) {
        i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(i[0])
            .MonsterName;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), i), this.GetItem(8)
            ?.SetUIActive(!1), this.GetButton(1)
            ?.RootUIComp.SetUIActive(!1), this.GetButton(4)
            ?.RootUIComp.SetUIActive(!1)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVisionSkinEquip, this.sWi)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVisionSkinEquip, this.sWi)
    }
    OnBeforeShow() {
        0 < this.V1i ? this.bwg(this.V1i) : void 0 !== this.Mwg?.ShowItemIdList && this.Rwg(this.Mwg
            .ShowItemIdList)
    }
    bwg(i) {
        const t = ModelManager_1.ModelManager.PhantomBattleModel.GetMonsterSkinListByMonsterId(i);
        if (t) {
            let i = 0; - 1 === (i = this.Zji ? t.indexOf(this.Zji) : 0) && (i = 0), this.$ji?.RefreshByData(t, !
                1, () => {
                    this.$ji?.SelectGridProxy(i), this.Yji = this.$ji?.UnsafeGetGridProxy(i), this.zji =
                        this.Yji?.GetItemGridExtendToggle(), this.Yji?.SetCurrentEquipmentVisible(!0), this
                        .Xji = t[i], this.jJs = this.Xji
                }), this.rWi(!1), this.nWi(!1)
        }
    }
    Rwg(t) {
        let e = t.indexOf(this.Xji);
        e < 0 && (e = 0), this.$ji?.RefreshByData(t, !1, () => {
            this.$ji?.ScrollToGridIndex(e), this.$ji?.SelectGridProxy(e);
            var i = this.$ji?.UnsafeGetGridProxy(e)
                ?.GetItemGridExtendToggle();
            this.g7i(t[e], i)
        })
    }
    _7i(i) {
        var t;
        this.Xji === i ? this.EHi() : (this.SHi(), t = void 0 !== this.Mwg?.ShowItemIdList, ControllerHolder_1
            .ControllerHolder.PhantomBattleController.SetMeshShow(i, () => {
                this.EHi()
            }, this.tHi, t), this.Xji = i)
    }
    EHi() {
        var i;
        this.tHi && (i = this.tHi.Model, UiModelUtil_1.UiModelUtil.PlayEffectOnRoot(i, "VisionLevelUpEffect"),
            UiModelUtil_1.UiModelUtil.SetRenderingMaterial(i, "VisionStepupController"))
    }
    SHi() {
        UiSceneManager_1.UiSceneManager.HasVisionSkeletalHandle() || UiSceneManager_1.UiSceneManager
            .InitVisionSkeletalHandle(), this.tHi = UiSceneManager_1.UiSceneManager.GetVisionSkeletalHandle()
    }
    rWi(i) {
        this.GetItem(8)
            ?.SetUIActive(i), this.GetButton(9)
            ?.RootUIComp.SetUIActive(i), this.GetButton(4)
            ?.RootUIComp.SetUIActive(!i)
    }
    nWi(i) {
        this.GetButton(4)
            ?.SetSelfInteractive(i)
    }
    OnAfterDestroy() {
        this.Ewg ? UiSceneManager_1.UiSceneManager.DestroyVisionSkeletalHandle() : EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.VisionSkinViewClose, this.Xji !== this.jJs)
    }
    get Ewg() {
        return void 0 !== this.Mwg?.ShowItemIdList
    }
}
exports.VisionSkinView = VisionSkinView;
//# sourceMappingURL=VisionSkinView.js.map
