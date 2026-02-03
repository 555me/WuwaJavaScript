"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurniturePresetItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    CommonCurrencyItemListComponent_1 = require("../../../Common/CommonCurrencyItemListComponent"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    FurniturePresetGridItem_1 = require("./FurniturePresetGridItem");
class FurniturePresetItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.xOl = void 0, this.kA1 = 0, this.TTg = 0, this.bTg = 0, this.ZLg = new Set, this.LTg = !1, this.h1g = [], this.PresetScrollView = void 0, this.jvg = void 0, this.wTg = void 0, this.PTg = void 0, this.OnApplyDelegate = void 0, this.zxl = () => {
            UiManager_1.UiManager.CloseView("FurniturePresetView", () => {
                ControllerHolder_1.ControllerHolder.FurnitureController.OpenFurnitureShopViewAsync()
            })
        }, this.Weg = () => {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(441);
            t.IsEscViewTriggerCallBack = !1, t.FunctionMap.set(2, () => {
                this.fMa()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        }, this.ATg = () => {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(442);
            t.IsEscViewTriggerCallBack = !1, t.FunctionMap.set(2, () => {
                this.DTg()
            }), t.TextArgs = [this.TTg.toString()], ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        }, this.Keg = () => new FurniturePresetGridItem_1.FurniturePresetGridItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UIText],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.zxl]
        ]
    }
    async OnBeforeStartAsync() {
        this.PresetScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), this.Keg);
        var t = ConfigManager_1.ConfigManager.FurnitureConfig.GetGameplayConfigById(ModelManager_1.ModelManager.FurnitureModel.cVn);
        t && (t = ConfigManager_1.ConfigManager.PayShopConfig.GetPayShopConfig(t.ShopId), this.kA1 = t.Money[0], this.jvg = new CommonCurrencyItemListComponent_1.CommonCurrencyItemListComponent(this.GetItem(10)), this.wTg = new ButtonItem_1.ButtonItem, this.PTg = new ButtonItem_1.ButtonItem, await Promise.all([this.wTg.CreateThenShowByActorAsync(this.GetItem(6).GetOwner()), this.PTg.CreateThenShowByActorAsync(this.GetItem(7).GetOwner()), this.jvg.SetCurrencyItemList([this.kA1])]), this.wTg.SetFunction(this.Weg), this.PTg.SetFunction(this.ATg))
    }
    Refresh(t) {
        var t = (this.xOl = t).GetAreaId(),
            t = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurniturePresetConfig(t),
            t = (this.l1g(t), this.$vg(), this.PresetScrollView.RefreshByData(this.h1g), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Name), this.SetTextureByPath(t.Icon, this.GetTexture(1)), 0 < this.bTg),
            i = this.bTg === this.h1g.length,
            e = 0 === this.bTg;
        this.wTg?.SetEnableClick(!i), this.wTg?.SetLocalTextNew(e ? "DIY_FoolproofWindow_SetAll_Button" : "DIY_FoolproofWindow_SetExist_Button"), this.PTg?.SetUiActive(t), t && (i = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.kA1), this.SetItemIcon(this.GetTexture(8), this.kA1), (e = this.GetText(9)).SetText(this.TTg.toString()), e.SetChangeColor(i < this.TTg, e.changeColor), this.PTg?.SetEnableClick(i >= this.TTg)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "DIY_FoolproofWindow_FurList_Title", this.h1g.length - this.bTg, this.h1g.length)
    }
    l1g(t) {
        this.h1g.length = 0, this.bTg = 0;
        var i, e, r = new Set;
        for (const s of t.FurniturePlaceInfo.values())
            for (const o of s.ArrayInt) r.has(o) || (r.add(o), i = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureConfig(o), e = !ModelManager_1.ModelManager.FurnitureModel.GetIsFurnitureUnlockById(o), this.h1g.push({
                FurnitureConfig: i,
                IsLock: e,
                IsFinished: !e
            }), e && this.bTg++);
        this.gBg()
    }
    gBg() {
        this.h1g.sort((t, i) => t.IsLock === i.IsLock ? t.FurnitureConfig.Id - i.FurnitureConfig.Id : t.IsLock ? -1 : 1)
    }
    $vg() {
        this.TTg = 0, this.ZLg.clear();
        for (const e of this.h1g) {
            var t, i;
            e.IsLock && (1 !== (t = e.FurnitureConfig).SourceType || (t = t.GetWayId, this.ZLg.has(t)) || (i = ModelManager_1.ModelManager.PayShopModel.GetPayShopGoods(t)) && i.IfCanBuy() && (i = i?.GetPriceData(), this.TTg += i?.NowPrice ?? 0, this.ZLg.add(t)))
        }
    }
    fMa() {
        this.xOl && this.OnApplyDelegate?.(this.xOl)
    }
    async UTg() {
        const i = new CustomPromise_1.CustomPromise;
        var t = [];
        for (const r of this.ZLg) {
            var e = {
                s5n: r,
                m9n: 1
            };
            t.push(e)
        }
        ControllerHolder_1.ControllerHolder.PayShopController.ActivityPayShopBuyRequest(t, t => {
            i.SetResult(t)
        }), await i.Promise
    }
    async DTg() {
        this.LTg || (this.LTg = !0, await this.UTg(), this.fMa(), this.LTg = !1)
    }
}
exports.FurniturePresetItem = FurniturePresetItem;
//# sourceMappingURL=FurniturePresetItem.js.map