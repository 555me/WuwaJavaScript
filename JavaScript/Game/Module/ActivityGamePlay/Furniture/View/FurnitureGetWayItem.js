"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureGetWayItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FurnitureGetWayButtonItem_1 = require("./FurnitureGetWayButtonItem");
class FurnitureGetWayItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.YKf = void 0, this.Iyc = void 0, this.zKf = void 0, this
            .sOt = () => {
                this.Pe?.ConfirmFunction?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIText]
        ], this.BtnBindInfo = [
            [7, this.sOt]
        ]
    }
    async OnBeforeStartAsync() {
        this.YKf = new FurnitureGetWayButtonItem_1.FurnitureGetWayButtonItem, this.Iyc =
            new FurnitureGetWayButtonItem_1.FurnitureGetWayButtonItem, this.zKf =
            new FurnitureGetWayButtonItem_1.FurnitureGetWayButtonItem, await Promise.all([this.YKf
                .CreateByActorAsync(this.GetItem(4)
                    .GetOwner()), this.Iyc.CreateByActorAsync(this.GetItem(5)
                    .GetOwner()), this.zKf.CreateByActorAsync(this.GetItem(6)
                    .GetOwner())
            ])
    }
    Refresh(t) {
        this.Pe = t, this.UpdateItemsVisible(), this.RefreshFurnitureInfo(), this.RefreshOccupiedItem(), this
            .RefreshShopItem(), this.RefreshGiftItem(), this.RefreshAtmosphereItem()
    }
    UpdateItemsVisible() {
        var t = 1 === this.Pe?.LockReason,
            i = 2 === this.Pe?.LockReason,
            s = 3 === this.Pe?.LockReason,
            e = void 0 !== this.Pe?.ConfirmFunction,
            h = void 0 !== this.Pe?.JumpFunction,
            r = this.Pe?.LockReasonTextId,
            r = void 0 !== r && !StringUtils_1.StringUtils.IsEmpty(r);
        this.YKf?.SetUiActive(t), this.Iyc?.SetUiActive(i && h && !r), this.zKf?.SetUiActive(s && h && !r), this
            .GetButton(7)
            ?.RootUIComp?.SetUIActive(t && e), this.GetItem(8)
            ?.SetUIActive(!t && r)
    }
    RefreshFurnitureInfo() {
        var t = this.Pe?.FurnitureConfig.IconBig ?? "";
        this.SetTextureShowUntilLoaded(t, this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
            2), this.Pe?.FurnitureConfig.Name ?? ""), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3),
            this.Pe?.FurnitureConfig.AttributesDescription ?? "")
    }
    RefreshOccupiedItem() {
        1 === this.Pe?.LockReason && this.YKf?.Refresh({
            NameTextId: this.Pe.LockReasonTextId,
            NameTextParams: this.Pe.LockReasonTextParams,
            JumpFunction: this.Pe.JumpFunction
        })
    }
    RefreshShopItem() {
        2 === this.Pe?.LockReason && (this.Pe.JumpFunction ? this.Iyc?.Refresh({
            JumpFunction: this.Pe.JumpFunction
        }) : this.lvg())
    }
    RefreshGiftItem() {
        3 === this.Pe?.LockReason && (this.Pe.JumpFunction ? this.zKf?.Refresh({
            JumpFunction: this.Pe.JumpFunction
        }) : this.lvg())
    }
    RefreshAtmosphereItem() {
        4 === this.Pe?.LockReason && this.lvg()
    }
    lvg() {
        this.Pe?.LockReasonTextId && (this.Pe.LockReasonTextParams ? LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(9), this.Pe.LockReasonTextId, ...this.Pe.LockReasonTextParams) : LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(9), this.Pe.LockReasonTextId))
    }
}
exports.FurnitureGetWayItem = FurnitureGetWayItem;
//# sourceMappingURL=FurnitureGetWayItem.js.map
