"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TipsMaterialComponent = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ItemTipsBaseSubComponent_1 = require("./ItemTipsBaseSubComponent"),
    ItemTipsGetWay_1 = require("./ItemTipsGetWay");
class TipsMaterialComponent extends ItemTipsBaseSubComponent_1.TipsBaseSubComponent {
    constructor(i) {
        super(i), this.Pe = void 0, this.Axt = void 0, this.CreateThenShowByResourceIdAsync("UiItem_TipsMaterial", i)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText]
        ]
    }
    OnStart() {
        var i = this.GetItem(6);
        this.Axt = new ItemTipsGetWay_1.TipsGetWayPanel(i)
    }
    OnBeforeDestroy() {
        this.Pe && (this.Pe = void 0, ModelManager_1.ModelManager.ItemTipsModel.SetCurrentItemTipsData(void 0))
    }
    Refresh(i) {
        var t = () => {
            var i = this.Pe,
                t = !StringUtils_1.StringUtils.IsEmpty(i.MaterialType),
                t = (t && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.MaterialType), this.GetText(0).SetUIActive(t), this.GetSprite(1).SetUIActive(void 0 !== i.FunctionSpritePath), i.FunctionSpritePath && this.SetSpriteByPath(i.FunctionSpritePath, this.GetSprite(1), !1), !StringUtils_1.StringUtils.IsEmpty(i.TxtEffect)),
                t = (t && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), i.TxtEffect, ...i.TxtEffectArgs), this.GetText(4).SetUIActive(t), !StringUtils_1.StringUtils.IsEmpty(i.TxtDescription)),
                t = (t && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), i.TxtDescription), this.GetText(5).SetUIActive(t), this.xxt(i.LimitTimeTxt), ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(i.ConfigId));
            let e = !1;
            void 0 !== t?.ItemType && !1 === ConfigManager_1.ConfigManager.InventoryConfig.GetItemTypeConfig(t.ItemType)?.ShowStock && (e = !0), this.SetPanelNumVisible(!e), this.Pxt(this.GetWayDataList(i, t?.ItemType)), e || (t = i.Num, this.GetText(3).SetText(t.toString()), this.GetText(3).useChangeColor = 0 === t)
        };
        this.Pe = i, ModelManager_1.ModelManager.ItemTipsModel.SetCurrentItemTipsData(i), this.InAsyncLoading() ? this.OperationMap.set("Refresh", t) : t()
    }
    GetWayDataList(i, t) {
        var e = 0 < i.Num;
        return 60005 === t && e ? [] : i.GetWayData ?? []
    }
    Pxt(i) {
        this.GetItem(6).SetUIActive(0 !== i.length), i && this.Axt.Refresh(i)
    }
    xxt(i) {
        this.GetItem(7).SetUIActive(void 0 !== i), i && this.GetText(8).SetText(i)
    }
    SetPanelNumVisible(i) {
        var t = () => {
            this.GetItem(2).SetUIActive(i)
        };
        this.InAsyncLoading() ? this.OperationMap.set("SetPanelNumVisible", t) : t()
    }
}
exports.TipsMaterialComponent = TipsMaterialComponent;
//# sourceMappingURL=ItemTipsMaterialComponent.js.map