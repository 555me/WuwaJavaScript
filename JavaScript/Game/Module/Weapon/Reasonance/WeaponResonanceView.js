"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeaponResonanceView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    MediumItemGrid_1 = require("../../Common/MediumItemGrid/MediumItemGrid"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ItemDefines_1 = require("../../Item/Data/ItemDefines"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../../UiModel/UiModelUtil"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    WeaponController_1 = require("../WeaponController"),
    SingleItemSelect_1 = require("./SingleItemSelect");
class WeaponResonanceView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.B1o = !1, this.p9t = void 0, this.zOo = void 0, this.DOo = 0, this.N2i =
            void 0, this.O2i = void 0, this.RHd = !1, this.wHd = void 0, this.ZOo = (e, t) => {
                var i;
                e === this.DOo && (this.N2i = UiSceneManager_1.UiSceneManager.GetWeaponObserver(), this.O2i =
                    UiSceneManager_1.UiSceneManager.GetWeaponScabbardObserver(), WeaponController_1
                    .WeaponController.PlayWeaponRenderingMaterial("WeaponResonanceUpMaterialController",
                        this.N2i, this.O2i), i = this.N2i.Model, UiModelUtil_1.UiModelUtil
                    .PlayEffectAtRootComponent(i, "WeaponResonanceUpEffect"), this.RHd ? this.LHd() : this
                    .zOo.ClearSelectData(), this.pmt(), i = {
                        WeaponIncId: e,
                        LastLevel: t
                    }, UiManager_1.UiManager.OpenView("WeaponResonanceSuccessView", i))
            }, this.LNt = () => ModelManager_1.ModelManager.WeaponModel.GetResonanceMaterialList(this.DOo), this
            .jOo = () => {
                this.pmt()
            }, this.eko = () => {
                const i = this.PHd();
                if (i)
                    if (this.B1o) {
                        var t = i.IncId;
                        if (t <= 0 && 0 === ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(i
                                .ItemId)) ControllerHolder_1.ControllerHolder.ScrollingTipsController
                            .ShowTipsById("ResonanceItemNotEnough");
                        else {
                            var n = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(this.DOo);
                            let e = 21;
                            0 < t && (r = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(t), o =
                                ModelManager_1.ModelManager.WeaponModel.IsWeaponHighLevel(r), r =
                                ModelManager_1.ModelManager.WeaponModel.HasWeaponResonance(r), o && r ? e =
                                27 : r ? e = 25 : o && (e = 26));
                            var r = ConfigManager_1.ConfigManager.WeaponConfig,
                                o = 0 < t ? r.GetWeaponName(r.GetWeaponConfigByItemId(i.ItemId)
                                    .WeaponName) : MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                                    ConfigManager_1.ConfigManager.ItemConfig.GetConfig(i.ItemId)
                                    .Name),
                                t = r.GetWeaponName(n.GetWeaponConfig()
                                    .WeaponName),
                                r = this.tko();
                            const a = n.GetIncId();
                            n = new ConfirmBoxDefine_1.ConfirmBoxDataNew(e);
                            n.SetTextArgs(o, t, r.toString()), n.FunctionMap.set(2, () => {
                                var e = [],
                                    t = {
                                        w5n: i.IncId,
                                        m9n: 1,
                                        L8n: i.ItemId
                                    };
                                e.push(t), WeaponController_1.WeaponController.SendPbResonUpRequest(a,
                                    e)
                            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(
                                n)
                        }
                    } else ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById(
                        "WeaponResonanceNoEnoughMoneyText");
                else ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById(
                    "WeaponSelectMaterialTipsText")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UITexture],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UIText]
        ]
    }
    OnStart() {
        this.DOo = this.ExtraParams, 1 === this.AHd()
            .MaterialPlaceType && (this.RHd = !0), this.RHd ? (this.wHd = new MediumItemGrid_1.MediumItemGrid,
                this.wHd.Initialize(this.GetItem(5)
                    .GetOwner()), this.LHd()) : this.iko(), this.p9t = new ButtonItem_1.ButtonItem(this.GetItem(
                6)), this.p9t.SetFunction(this.eko), this.oko()
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeaponResonanceSuccess, this.ZOo)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeaponResonanceSuccess, this.ZOo)
    }
    iko() {
        this.zOo = new SingleItemSelect_1.SingleItemSelect, this.zOo.Init(this.GetItem(5)), this.zOo
            .SetUseWayId(28), this.zOo.SetInitSortToggleState(!0), this.zOo.SetGetItemListFunction(this.LNt),
            this.zOo.SetItemSelectChangeCallBack(this.jOo)
    }
    oko() {
        this.SetItemIcon(this.GetTexture(7), ItemDefines_1.EItemId.Gold)
    }
    rko(e, t) {
        let i = 0;
        (this.RHd || this.zOo.GetCurrentSelectedData()) && (n = ModelManager_1.ModelManager.WeaponModel
            .GetWeaponDataByIncId(this.DOo)
            .GetWeaponConfig(), i = ModelManager_1.ModelManager.WeaponModel.GetResonanceNeedMoney(n.ResonId, e,
                t));
        var n = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(ItemDefines_1.EItemId.Gold);
        this.GetText(8)
            .SetText(i.toString()), this.B1o = n >= i, this.GetText(8)
            .useChangeColor = !this.B1o
    }
    pmt() {
        var e = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(this.DOo),
            t = e.GetWeaponConfig(),
            e = e.GetResonanceLevel(),
            i = e === t.ResonLevelLimit,
            n = (this.GetItem(3)
                .SetUIActive(!i), this.GetText(1)
                .SetUIActive(!i), this.GetItem(10)
                .SetUIActive(!i), this.GetItem(4)
                .SetUIActive(!i), this.p9t.GetRootItem()
                .SetUIActive(!i), this.GetItem(9)
                .SetUIActive(i), LguiUtil_1.LguiUtil.SetLocalText(this.GetText(0), "WeaponResonanceLevelText",
                    e), ModelManager_1.ModelManager.WeaponModel.GetWeaponConfigDescParams(t, e));
        let r = void 0;
        if (!i) {
            var i = this.tko(),
                o = (LguiUtil_1.LguiUtil.SetLocalText(this.GetText(1), "WeaponResonanceLevelText", i), this.rko(
                    e, i), ModelManager_1.ModelManager.WeaponModel.GetWeaponConfigDescParams(t, i)),
                a = (r = [], CommonParamById_1.configCommonParamById.GetStringConfig("HighlightColor"));
            for (let t = 0; t < n.length; t++) {
                var s = n[t],
                    h = o[t];
                let e = void 0;
                e = s === h ? s.toString() : StringUtils_1.StringUtils.Format("{0}-><color=#{1}>{2}</color>", s,
                    a, h), r.push(e)
            }
        }
        r = r ?? n, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Desc, ...r)
    }
    OnBeforeShow() {
        ModelManager_1.ModelManager.WeaponModel.SetCurSelectViewName(3), this.p_0(), this.Refresh()
    }
    p_0() {
        var e;
        !this.RHd && this.zOo && (e = this.zOo.GetCurrentSelectedData()) && (0 < e.IncId ? ModelManager_1
            .ModelManager.WeaponModel.GetWeaponDataByIncId(e.IncId) || this.zOo.ClearSelectData() :
            ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(e.ItemId) <= 0 && this.zOo
            .ClearSelectData())
    }
    Refresh() {
        this.RefreshName(), this.pmt()
    }
    RefreshName() {
        var e = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(this.DOo),
            t = e.GetWeaponConfig(),
            i = t.WeaponName,
            n = ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(t.QualityId),
            n = UE.Color.FromHex(n.DropColor),
            n = (this.GetText(12)
                .SetColor(n), this.GetText(12)
                .ShowTextNew(i), e.GetResonanceLevel()),
            i = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponResonanceConfig(t.ResonId, n);
        i && this.GetText(13)
            .SetText(ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponResonanceDesc(i.Name))
    }
    tko() {
        var e = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(this.DOo),
            t = e.GetResonanceLevel(),
            i = this.PHd();
        return this.RHd || !i || 0 === i.IncId ? t + 1 : (t = ModelManager_1.ModelManager.WeaponModel
            .GetWeaponDataByIncId(i.IncId)
            .GetResonanceLevel() + e.GetResonanceLevel(), (i = e.GetWeaponConfig()
                .ResonLevelLimit) < t ? i : t)
    }
    PHd() {
        var e;
        return this.RHd ? {
            ItemId: e = this.AHd()
                .AlternativeConsume[0],
            IncId: 0,
            Count: ModelManager_1.ModelManager.InventoryModel?.GetCommonItemCount(e) ?? 0,
            SelectedCount: 1
        } : this.zOo.GetCurrentSelectedData()
    }
    AHd() {
        var e = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(this.DOo),
            t = e.GetWeaponConfig();
        return ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponResonanceConfig(t.ResonId, e
            .GetResonanceLevel())
    }
    LHd() {
        const e = this.PHd()
            .ItemId;
        var t = {
                Type: 4,
                ItemConfigId: e
            },
            i = ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(e);
        t.BottomTextId = "Text_ItemEnoughText_Text", i < 1 && (t.BottomTextId = "Text_ItemNotEnoughText_Text"),
            t.BottomTextParameter = [i, 1], this.wHd.Apply(t), this.wHd.BindOnCanExecuteChange(() => !1), this
            .wHd.BindOnExtendToggleClicked(() => {
                ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e)
            })
    }
}
exports.WeaponResonanceView = WeaponResonanceView;
//# sourceMappingURL=WeaponResonanceView.js.map
